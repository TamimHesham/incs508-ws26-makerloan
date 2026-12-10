'use strict';
const accounts = [
  ['ahmed','Ahmed Hassan · Student','borrower'],
  ['maya','Maya Chen · Student','borrower'],
  ['lea','Lea Hoffmann · Lecturer','borrower'],
  ['desk','Sam Weber · Loan desk','desk'],
  ['officer','Grace Okafor · Safety officer','officer']
];
const inventory = [
  ['CAM-00125','Canon Camera','Cameras',0,true],
  ['PWR-00231','Cordless Drill','Power tools',1,true],
  ['VR-00048','VR Headset','VR headsets',2,false],
  ['MSR-00108','Digital Multimeter','Measuring instruments',3,true],
  ['ELC-00072','Arduino Starter Kit','Electronics kits',4,true],
  ['LAP-00317','Workshop Laptop','Laptops',5,true]
];
const DAY = 86400000;
const name = id => accounts.find(account => account[0] === id)?.[1].split(' · ')[0] ?? 'Unknown';
function dateValue(time = Date.now(), withTime = false) {
  const date = new Date(time);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, withTime ? 16 : 10);
}
function endOfDay(date) { return +new Date(date + 'T23:59:59.999'); }
function startOfDay(date) { return +new Date(date + 'T00:00:00'); }
function expiry(done) {
  const [year,month,day] = done.split('-').map(Number);
  const lastDay = new Date(year + 1,month,0).getDate();
  return dateValue(new Date(year + 1,month - 1,Math.min(day,lastDay)));
}
function seed() {
  const now = Date.now();
  return {
    items: inventory.map(([id,title,category,image,portable]) => ({id,title,category,image,portable,condition:'Good'})),
    reservations: [{id:'demo-reservation',item:'ELC-00072',borrower:'lea',start:startOfDay(dateValue(now)),end:endOfDay(dateValue(now + 2 * DAY))}],
    loans: [
      {id:'demo-overdue',item:'LAP-00317',borrower:'maya',start:now - 3 * DAY,end:now - DAY},
      {id:'demo-active',item:'MSR-00108',borrower:'lea',start:now - DAY,end:now + 2 * DAY},
      {id:'demo-history',item:'CAM-00125',borrower:'lea',start:now - 12 * DAY,end:now - 8 * DAY,returned:now - 9 * DAY,condition:'Good'}
    ],
    briefings:[{borrower:'ahmed',done:dateValue(now - 30 * DAY)},{borrower:'maya',done:dateValue(now - 400 * DAY)}]
  };
}

const findItem = (db, id) => db.items.find(record => record.id === id);
const borrowerAccounts = () => accounts.filter(account => account[2] === 'borrower').map(([id,label]) => [id,label]);
const overlap = (a,b,c,d) => a <= d && c <= b;
const currentLoans = db => db.loans.filter(loan => !loan.returned);
const loanStatus = loan => loan.returned ? 'Returned' : Date.now() > loan.end ? 'Overdue' : 'Active';
const hasOverdue = (db, id) => currentLoans(db).some(l => l.borrower === id && loanStatus(l) === 'Overdue');
const bookings = db => db.reservations.filter(r => !r.fulfilled && !r.cancelled && r.end >= Date.now());
function equipmentStatus(db, record) {
  if (record.condition === 'Damaged') return 'Unavailable';
  const loan = currentLoans(db).find(l => l.item === record.id);
  if (loan) return loanStatus(loan) === 'Overdue' ? 'Overdue' : 'Borrowed';
  if (bookings(db).some(r => r.item === record.id && r.start <= Date.now())) return 'Reserved';
  return 'Available';
}
function briefingStatus(record, at = Date.now()) {
  if (!record || startOfDay(record.done) > at) return 'Missing';
  return at < startOfDay(expiry(record.done)) ? 'Valid' : 'Expired';
}
const actionRoles = {reserve:'borrower',cancel:'borrower',extend:'borrower',rebook:'borrower',checkout:'desk',checkIn:'desk',condition:'desk',brief:'officer'};
function updateState(db, account, action, id, fields) {
  const now = Date.now();
  const role = accounts.find(a => a[0] === account)?.[2];
  if (!role || (action !== 'reset' && (!Object.hasOwn(actionRoles,action) || actionRoles[action] !== role))) {
    return {status:403,error:'This demo account cannot perform that action.'};
  }
  if (action === 'reset') return {db:seed(),message:'Demo data restored.'};
  const f = fields;
  const fail = error => ({status:422,error});
  const done = message => ({db,message});
  const borrower = f.borrower;
  const record = findItem(db, action === 'checkout' ? f.item : id);
  const validBorrower = borrowerAccounts().some(([valid]) => valid === borrower);
  const validCondition = ['Good','Damaged'].includes(f.condition);
  switch (action) {
    case 'rebook': {
      const previous = db.loans.find(l=>l.id===id && l.borrower===account && l.returned);
      if (!previous) return fail('Choose a returned loan from your own history.');
      return updateState(db,account,'reserve',previous.item,f);
    }
    case 'cancel': {
      const r=db.reservations.find(r=>r.id===id && r.borrower===account);
      if (!r || r.fulfilled || r.cancelled || r.end<now || r.start<startOfDay(dateValue(now))) return fail('Only your upcoming uncollected reservations can be cancelled.');
      r.cancelled=now;
      return done('Reservation cancelled. Time slot released.');
    }
    case 'extend': {
      const loan=db.loans.find(l=>l.id===id && l.borrower===account);
      if (!loan) return fail('Choose your own loan.');
      const end=f.end;
      let reason='';
      if (loanStatus(loan)!=='Active') reason='Only active, non-overdue loans can be extended.';
      else if (!Number.isSafeInteger(end)||end<=loan.end||end-loan.start>7*DAY) reason='Choose a later due date within seven days of checkout.';
      else if (bookings(db).some(r=>r.item===loan.item && overlap(loan.end,end,r.start,r.end))) reason='The extension conflicts with an existing reservation.';
      else if (findItem(db,loan.item).condition==='Damaged') reason='Equipment is unavailable.';
      const request={id:crypto.randomUUID(),loan:id,borrower:account,requestedEnd:Number.isSafeInteger(end)?end:null,at:now,status:reason?'Rejected':'Approved',reason};
      (db.extensionRequests??=[]).push(request);
      if (!reason) {loan.originalEnd??=loan.end;loan.end=end;}
      return done(reason?'Extension rejected: '+reason:'Extension approved. Due date updated.');
    }
    case 'reserve': {
      if (!record?.portable) return fail('This equipment is for use inside the makerspace.');
      const {start,end} = f;
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || end < now ||
          end < start || start < now - 25 * 3600000) return fail('Choose a valid pickup and end date.');
      if (hasOverdue(db,account)) return fail('Return overdue equipment before creating a reservation.');
      const conflict = bookings(db).some(r => r.item === id && overlap(start,end,r.start,r.end));
      const loan = currentLoans(db).find(l => l.item === id);
      if (record.condition === 'Damaged' || conflict || (loan && (loanStatus(loan) === 'Overdue' || loan.end >= start))) {
        return fail(record.title+' is unavailable during the selected period.');
      }
      db.reservations.push({id:crypto.randomUUID(),item:id,borrower:account,start,end});
      return done('Reservation confirmed for '+record.title+'.');
    }
    case 'checkout': {
      const {start,end} = f;
      if (!validBorrower) return fail('Choose a valid university borrower.');
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start > now || end <= now ||
          end <= start || end-start > 7*DAY) return fail('Choose a checkout time up to now and a future due time within 7 days of checkout.');
      if (hasOverdue(db,borrower)) return fail('This borrower has an overdue loan.');
      if (currentLoans(db).filter(l => l.borrower === borrower).length >= 3) return fail('This borrower already has 3 open loans.');
      if (!record || record.condition === 'Damaged' || currentLoans(db).some(l => l.item === record.id)) {
        return fail('This equipment is unavailable for checkout.');
      }
      const pickup = bookings(db).find(r => r.item === record.id && r.borrower === borrower &&
        r.start <= now && r.end >= now && r.start <= start);
      if (bookings(db).some(r => r.item === record.id && r !== pickup && overlap(start,end,r.start,r.end))) {
        return fail('These dates overlap an existing reservation.');
      }
      const briefing = db.briefings.find(b => b.borrower === borrower);
      if (record.category === 'Power tools' && (briefingStatus(briefing, start) !== 'Valid' || briefingStatus(briefing, now) !== 'Valid')) {
        return fail('A valid power-tool safety briefing is required.');
      }
      if (pickup) pickup.fulfilled = true;
      db.loans.push({id:crypto.randomUUID(),item:record.id,borrower,start,end,originalEnd:end});
      return done('Checkout recorded for '+record.title+'.');
    }
    case 'checkIn': {
      const loan = currentLoans(db).find(l => l.id === id);
      if (!loan) return fail('This loan is no longer open.');
      if (!Number.isSafeInteger(f.returned) || f.returned < loan.start || f.returned > now || !validCondition) {
        return fail('Enter a return time between checkout and now and choose a condition.');
      }
      loan.returned = f.returned;
      loan.condition = findItem(db,loan.item).condition = f.condition;
      return done(f.condition === 'Damaged' ? 'Return recorded. Equipment marked unavailable.' : 'Return recorded.');
    }
    case 'condition':
      if (!record || !validCondition) return fail('Choose equipment and a valid condition.');
      record.condition = f.condition;
      return done('Equipment condition updated.');
    case 'brief': {
      const completed = typeof f.done === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(f.done) ? startOfDay(f.done) : NaN;
      if (!validBorrower || !Number.isFinite(completed) || dateValue(completed) !== f.done || completed > now) {
        return fail('Choose a valid borrower and a completion date on or before today.');
      }
      db.briefings = db.briefings.filter(b => b.borrower !== borrower);
      db.briefings.push({borrower,done:f.done});
      return done('Briefing recorded for '+name(borrower)+'.');
    }
  }
}
