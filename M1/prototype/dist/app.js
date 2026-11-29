'use strict';
const key = 'makerloan-prototype-v1';
const $ = id => document.getElementById(id);
const item = id => findItem(db,id);
const role = () => accounts.find(account => account[0] === $('account').value)[2];
const user = () => $('account').value;
const offline = location.protocol === 'file:' || (['localhost','127.0.0.1'].includes(location.hostname) && !document.querySelector('meta[name=makerloan-backend]'));
let initialLocalState;
let db, revision;
function loadLocal() {
  try { return JSON.parse(localStorage.getItem(key) || 'null') || (initialLocalState ??= seed()); }
  catch { return initialLocalState ??= seed(); }
}
async function requestState(account, operation) {
  const response = await fetch('/api/state?account='+encodeURIComponent(account), operation && {
    method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(operation)
  });
  const result = await response.json();
  if (!response.ok && !result.error) throw new Error('State request failed');
  return result;
}
let loadSequence = 0;
async function refresh({ preserveOnError = false } = {}) {
  const account = user();
  const sequence = ++loadSequence;
  try {
    const result = offline ? {db:loadLocal()} : await requestState(account);
    if (sequence !== loadSequence) return;
    if (result.error) throw new Error(result.error);
    db=result.db;
    revision=result.revision;
    render();
    return true;
  } catch (error) {
    if (sequence !== loadSequence) return;
    if (preserveOnError) throw error;
    db=null;
    $('main').innerHTML='<p class="note" role="alert">Could not load demo records. Reload this page to retry.</p>';
  }
}
async function mutate(action,id,fields) {
  const account = user();
  let result;
  if (offline) {
    const commit = () => {
      const next = updateState(loadLocal(),account,action,id,fields);
      if (next.db) localStorage.setItem(key,JSON.stringify(next.db));
      return next;
    };
    result = navigator.locks ? await navigator.locks.request(key,commit) : commit();
  } else {
    result = await requestState(account,{action,id,fields,revision});
  }
  if (result.db && user() === account) {
    ++loadSequence;
    db=result.db;
    revision=result.revision;
  }
  if (result.error) return result.error;
  if (action === 'reserve') location.hash='reservations';
  if (action === 'reset') Object.keys(reportFilters).forEach(key=>delete reportFilters[key]);
  toast(result.message);
}
const availableRoles = {
  equipment:['borrower','desk','officer','manager'],
  reservations:['borrower','desk'],
  desk:['desk'],
  safety:['desk','officer','manager'],
  reports:['manager'],
  guide:['borrower','desk','officer','manager']
};
const titles = {equipment:'Equipment catalog',reservations:'Reservations',desk:'Loan desk',safety:'Safety & overdue',reports:'Manager reports',guide:'Demo guide'};
const descriptions = {
  equipment:'Browse makerspace equipment and check what’s available.',
  reservations:'Review equipment bookings and their pickup windows.',
  desk:'Record checkouts, returns, and equipment condition.',
  safety:'Review overdue loans and power-tool safety briefings.',
  reports:'Monitor equipment usage, active borrowers, and damaged items.',
  guide:'Walk through the prototype and find each requirement in the interface.'
};
const tag = (status, label = status) => '<span class="tag '+status.toLowerCase()+'">'+label+'</span>';
const format = time => new Intl.DateTimeFormat(undefined,{dateStyle:'medium',timeStyle:'short'}).format(time);
const day = time => new Intl.DateTimeFormat(undefined,{dateStyle:'medium'}).format(time);
const openLoans = () => currentLoans(db);
const overdue = borrower => hasOverdue(db,borrower);
const reservations = () => bookings(db);
const status = record => offline ? equipmentStatus(db,record) : equipmentStatus({loans:record.availabilityLoan?[record.availabilityLoan]:[],reservations:record.availabilityBookings},record);
const button = (label,action,value = '',primary = false) => '<button type="button" class="'+(primary ? 'primary' : '')+'" data-action="'+action+'" data-value="'+value+'">'+label+'</button>';
const select = (field,options,empty) => '<select name="'+field+'">'+(empty ? '<option value="">'+empty+'</option>' : '')+options.map(([v,label]) => '<option value="'+v+'">'+label+'</option>').join('')+'</select>';
const field = (label,control) => '<label class="field">'+label+control+'</label>';
const input = (field,type,value = '',required = true) => '<input name="'+field+'" type="'+type+'" value="'+value+'" '+(required?'required':'')+'>';
const borrowers = borrowerAccounts;
const items = () => db.items.map(i => [i.id,i.title+' · '+i.id]);
const categories = () => [...new Set(db.items.map(i => i.category))].sort().map(category => [category,category]);
const stats = pairs => '<div class="stats">'+pairs.map(([label,n]) => '<div class="stat"><span>'+label+'</span><strong>'+n+'</strong></div>').join('')+'</div>';
function table(headers,rows,empty = 'No records to display.') {
  if (!rows.length) return '<p class="empty">'+empty+'</p>';
  return '<div class="scroll"><table><thead><tr>'+headers.map(h => '<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row => '<tr>'+row.map(cell => '<td>'+cell+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
}
const panel = (title,content) => '<section class="panel"><h2>'+title+'</h2>'+content+'</section>';
const catalogFilters = {query:'',category:'',state:''};
function equipment() {
  return '<div id="equipment-stats"></div><div class="toolbar"><input id="search" type="search" placeholder="Search by name, category, or asset ID" aria-label="Search equipment">'+
    select('category',categories(),'All categories')+select('state',['Available','Reserved','Borrowed','Overdue','Unavailable'].map(s => [s,s]),'All statuses')+
    '<button type="button" id="refresh-availability" data-action="refresh-availability">Refresh availability</button></div><p class="count" id="count" aria-live="polite"></p><div class="grid" id="cards"></div>';
}
async function refreshAvailability() {
  const control = $('refresh-availability');
  const account = user();
  const started = performance.now();
  control.disabled = true;
  control.textContent = 'Refreshing…';
  try {
    if (await refresh({ preserveOnError: true }) && user() === account && page === 'equipment') {
      toast('Availability refreshed in '+Math.round(performance.now()-started)+' ms.');
    }
  } catch {
    if (user() === account && page === 'equipment') {
      toast('Could not refresh availability. The catalog still shows previously loaded data.');
    }
  } finally {
    control.disabled = false;
    control.textContent = 'Refresh availability';
  }
}

function updateCatalog() {
  $('equipment-stats').innerHTML = stats([['Total equipment',db.items.length],...['Available','Reserved','Borrowed','Overdue'].map(s => [s,db.items.filter(i => status(i) === s).length])]);
  const matches = db.items.filter(i => (i.title+' '+i.id+' '+i.category).toLowerCase().includes(catalogFilters.query.trim().toLowerCase()) &&
    (!catalogFilters.category || i.category === catalogFilters.category) && (!catalogFilters.state || status(i) === catalogFilters.state));
  $('count').textContent = matches.length+' '+(matches.length===1?'item':'items');
  $('cards').innerHTML = matches.map(i => '<article class="card"><div class="photo"><img src="equipment-'+i.image+'.webp" alt=""></div><div class="details"><div class="row"><span class="meta">'+i.category+'</span>'+tag(status(i))+'</div><h3>'+i.title+'</h3><div class="meta">'+i.id+' · '+(i.portable?'Take-home eligible':'In-space only')+'</div><div class="row">'+tag(i.condition)+(role()==='borrower' && i.portable ? button('Check dates','reserve',i.id,true) : role()==='desk' ? button('Update condition','condition',i.id) : '')+'</div></div></article>').join('') || '<p class="empty">No equipment matches your filters.</p>';
}
function bookingView() {
  const rows = db.reservations.filter(r => role() === 'desk' || r.borrower === user()).map(r => [
    item(r.item).title,name(r.borrower),day(r.start),day(r.end),r.fulfilled ? tag('Collected') : r.end < Date.now() ? tag('Expired') :
      item(r.item).condition === 'Damaged' ? tag('Unavailable','Blocked — equipment damaged') : tag('Reserved')
  ]);
  return (role()==='borrower' && overdue(user()) ? '<p class="note">Return overdue equipment before making another reservation.</p>' : '')+
    panel(role()==='desk'?'All reservations':'My reservations',table(['Equipment','Borrower','From','Through','Status'],rows,'No reservations yet.'))+
    '<a class="button" href="#equipment">Browse equipment</a>';
}
function deskLoanStatus(loan) {
  return '<span id="loan-status-'+loan.id+'">'+tag(loanStatus(loan))+'</span>';
}
function loanRows(loans,actions = false) {
  return loans.map(loan => [item(loan.item).title,name(loan.borrower),format(loan.start),format(loan.end),
    actions && !loan.returned ? deskLoanStatus(loan) : tag(loanStatus(loan)),
    ...(actions ? [loan.returned ? day(loan.returned)+' · '+loan.condition : button('Check in','return',loan.id)] : [])]);
}
const loanHeaders = ['Equipment','Borrower','Checkout','Due','Status'];
function desk() {
  return '<div class="row spread"><h2>Checkout and return records</h2>'+button('New checkout','checkout','',true)+'</div>'+
    panel('Open loans',table([...loanHeaders,'Action'],loanRows(openLoans(),true),'No open loans.'))+
    panel('Returned equipment',table([...loanHeaders,'Returned'],loanRows(db.loans.filter(l => l.returned),true),'No returns recorded.'));
}
const overdueLoans = () => openLoans().filter(loan => loanStatus(loan) === 'Overdue');
const overdueRows = loans => table(loanHeaders,loanRows(loans),'No overdue loans.');
function safety() {
  const loans = overdueLoans();
  return panel('Overdue loans','<div id="overdue-loans" data-loans="'+loans.map(loan=>loan.id).join(',')+'">'+overdueRows(loans)+'</div>')+
    '<div class="row spread"><h2>Power-tool briefings</h2>'+(role()==='officer'?button('Record briefing','brief','',true):'')+'</div>'+
    panel('Borrower clearance',table(['Borrower','Category','Completed','Expires','Status'],borrowers().map(([id]) => {
      const b = db.briefings.find(record=>record.borrower===id);
      return [name(id),'Power tools',b?day(startOfDay(b.done)):'—',b?day(startOfDay(expiry(b.done))):'—',tag(briefingStatus(b))];
    })))+'<p class="note">Loans are limited to 7 days and 3 open items. Overdue loans block new checkouts and reservations. Power-tool briefings are valid for one year.</p>';
}
const reportFilters = {};
function reports() {
  return '<section class="panel"><h2>Workspace totals</h2><p>Totals cover the whole workspace.</p><div id="report-stats"></div></section><section class="panel"><h2>Report filters</h2><p>The date range uses checkout dates. Borrower, loan status, and date filters show damaged items with a matching loan.</p><form id="report-form" class="filters">'+
    field('Equipment',select('item',items(),'All equipment'))+field('Borrower',select('borrower',borrowers(),'All borrowers'))+
    field('Category',select('category',categories(),'All categories'))+field('Loan status',select('status',['Active','Overdue','Returned'].map(s=>[s,s]),'All statuses'))+
    field('Checkout from',input('from','date','',false))+field('Checkout through',input('to','date','',false))+
    '</form><div class="row">'+button('Generate report','report','',true)+button('Clear filters','clear-report')+'</div></section><div id="report-results"></div>';
}
function updateReport() {
  $('report-stats').innerHTML = stats([['Total equipment',db.items.length],['Currently out',openLoans().length],
    ['Available',db.items.filter(i=>status(i)==='Available').length],['Overdue',openLoans().filter(l=>loanStatus(l)==='Overdue').length],['Damaged',db.items.filter(i=>i.condition==='Damaged').length]]);
  const f = reportFilters;
  const loans = db.loans.filter(l=>(!f.item||l.item===f.item)&&(!f.borrower||l.borrower===f.borrower)&&
    (!f.category||item(l.item).category===f.category)&&(!f.status||loanStatus(l)===f.status)&&
    (!f.from||l.start>=startOfDay(f.from))&&(!f.to||l.start<=endOfDay(f.to)));
  const usage = db.items.map(i=>[i.title,loans.filter(l=>l.item===i.id).length]).filter(([,n])=>n).sort((a,b)=>b[1]-a[1]);
  const active = borrowers().map(([id])=>[name(id),loans.filter(l=>l.borrower===id&&!l.returned).length]).filter(([,n])=>n).sort((a,b)=>b[1]-a[1]);
  const damaged = db.items.filter(i=>i.condition==='Damaged'&&(!f.item||i.id===f.item)&&(!f.category||i.category===f.category)&&
    (!(f.borrower||f.status||f.from||f.to)||loans.some(l=>l.item===i.id)));
  $('report-results').innerHTML = panel('Loan activity',table(loanHeaders,loanRows(loans),'No loans match these filters.'))+
    panel('Most borrowed equipment',table(['Equipment','Checkouts'],usage))+
    panel('Active borrowers',table(['Borrower','Open loans'],active))+
    panel('Damaged equipment',table(['Asset ID','Equipment','Review'],damaged.map(i=>[i.id,i.title,'Flagged for manager review']),'No damaged equipment matches this report.'));
}
const trace = [
  ['R01','Equipment','Browse item cards showing condition, category, image, ID and availability.'],
  ['R02','Equipment / Loan desk','Reserve the Canon Camera as Ahmed, then mark it Damaged as Sam. Check for Unavailable in Equipment and Blocked — equipment damaged in Reservations as both roles.'],
  ['R03','Equipment','After changing a booking in a second tab, select Refresh availability. Verify the new badge and compare the displayed time with the three-second target. See the README for test steps.'],
  ['R04','Equipment / Reservations','As Ahmed, book the borrowed Digital Multimeter for a day after its due date. Confirm that it appears under My reservations.'],
  ['R05','Equipment','Switch to another eligible borrower and request overlapping dates for the same camera.'],
  ['R06','Equipment','The VR Headset is available for use in the makerspace. Its card has no booking action.'],
  ['R07','Loan desk','As Sam, check out a camera to an eligible borrower and review the recorded dates.'],
  ['R08','Loan desk / Manager reports','Check equipment in as Damaged and find it flagged in Manager reports.'],
  ['R09','Demo guide','Try borrower registration with a university student or staff account, then with a visitor account. Verify that only the university account is accepted.'],
  ['R10','Loan desk / Safety & overdue','As Sam, check out the available Canon Camera to Ahmed and set the due time two minutes ahead. Stay on Loan desk and watch Active change to Overdue. See the README for the borrowing hold checks.'],
  ['R11','Loan desk / Safety & overdue','Try checking out the Cordless Drill to Lea, then record a briefing as Grace and retry.'],
  ['R12','Loan desk / Safety & overdue','Follow the R12 walkthrough in the prototype README to trigger the duration limit, a fourth-loan rejection, and an expired briefing rejection separately.'],
  ['R13','Manager reports','As Jonas, generate the report and review loans, borrowers, usage and damaged equipment.'],
  ['R14','Manager reports','Select Cameras and a checkout date range, then generate the report again.'],
  ['R15','Equipment','Compare CAM-00125 in the Equipment catalog with the sample finance asset register in the prototype README.']
];
function eligibilityDemo() {
  const options = [...borrowers(), ['visitor','Visitor · No university account']];
  return panel('Borrower registration demo',
    '<p>Try registering with a sample account. This simulates the university eligibility check.</p>'+
    '<form id="eligibility-form"><div class="row">'+
    field('Sample account',select('candidate',options))+
    '<button class="primary">Try registration</button></div>'+
    '<p id="eligibility-result" role="status"></p></form>');
}
function guide() {
  return '<p class="note">Switch demo accounts to try each role. Records are stored '+(offline?'in this browser':'in your hosted demo workspace')+'. Reset the demo to restore the sample inventory, loans and briefings.</p>'+
    eligibilityDemo()+panel('Requirement walkthrough',table(['ID','Screen','How to demonstrate'],trace))+
    '<div class="row guide-actions">'+button('Reset demo data','reset')+(offline?'':'<a class="button" href="makerloan-source.zip" download>Download source ZIP</a>')+'</div>';
}
const views = {equipment,reservations:bookingView,desk,safety,reports,guide};
let page;
function render() {
  if (!db) return;
  const requested = location.hash.slice(1);
  page = Object.hasOwn(views,requested) && availableRoles[requested].includes(role()) ? requested : 'equipment';
  $('crumb').textContent = titles[page];
  document.querySelectorAll('nav a, .guide').forEach(link => {
    if (link.hash === '#'+page) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
    link.hidden = !availableRoles[link.hash.slice(1)].includes(role());
  });
  $('main').innerHTML = '<div class="intro"><h1>'+titles[page]+'</h1><p>'+descriptions[page]+'</p></div>'+views[page]();
  if (page==='equipment') {
    const controls = {query:$('search'),category:document.querySelector('[name=category]'),state:document.querySelector('[name=state]')};
    Object.keys(controls).forEach(filter=>{
      controls[filter].value=catalogFilters[filter];
      controls[filter].setAttribute('aria-label',{query:'Search equipment',category:'Filter by category',state:'Filter by status'}[filter]);
      controls[filter].addEventListener('input',()=>{catalogFilters[filter]=controls[filter].value;updateCatalog();});
    });
    updateCatalog();
  }
  if (page==='reports') {
    for (const control of $('report-form').elements) control.value = reportFilters[control.name] || '';
    updateReport();
  }
}
let toastTimer;
function toast(message) {
  clearTimeout(toastTimer);
  $('toast').textContent = message;
  toastTimer = setTimeout(()=>$('toast').textContent='',4500);
}
function modal(title,fields,submit,handler) {
  const dialog = $('dialog');
  dialog.innerHTML = '<form><h2 id="dialog-title">'+title+'</h2>'+fields+
    '<p id="error" role="alert"></p><div class="row"><button type="button" id="cancel">Cancel</button><button class="primary">'+submit+'</button></div></form>';
  $('cancel').onclick = ()=>dialog.close();
  dialog.querySelector('form').onsubmit = async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const submit = form.querySelector('button.primary');
    if (submit.disabled) return;
    submit.disabled = true;
    $('cancel').disabled = true;
    dialog.oncancel = event => event.preventDefault();
    let error;
    try {
      error = await handler(Object.fromEntries(new FormData(form)));
    } catch {
      error = 'The operation could not be confirmed. Refresh the page before retrying.';
    } finally {
      submit.disabled = false;
      $('cancel').disabled = false;
      dialog.oncancel = null;
    }
    if (error) { form.querySelector('#error').textContent=error; return; }
    dialog.close();
    render();
  };
  dialog.showModal();
}
function reserve(id) {
  if (role() !== 'borrower') return;
  modal('Reserve '+item(id).title,
    '<p class="note">Availability is checked for your selected dates. If this item is on loan, choose dates after it is due back.</p>'+field('Pickup date',input('from','date',dateValue()))+
    field('End date',input('to','date',dateValue())), 'Confirm reservation', f=>{
    if (f.to<f.from || f.from<dateValue()) return 'Choose a pickup date today or later and an end date on or after pickup.';
    return mutate('reserve',id,{start:startOfDay(f.from),end:endOfDay(f.to)});
  });
}
function checkout() {
  if (role() !== 'desk') return;
  modal('New checkout',field('Borrower',select('borrower',borrowers()))+field('Equipment',select('item',items()))+
    field('Checkout date and time',input('start','datetime-local',dateValue(Date.now(),true)))+
    field('Due date and time',input('due','datetime-local',dateValue(Date.now()+2*DAY,true)))+
    '<p class="note">Loans can last up to seven days. An unreturned loan becomes overdue after the due time you select.</p>',
    'Record checkout',f=>mutate('checkout','',{borrower:f.borrower,item:f.item,start:+new Date(f.start),end:+new Date(f.due)}));
}
function checkIn(id) {
  if (role() !== 'desk') return;
  const loan = openLoans().find(l=>l.id===id);
  if (!loan) return;
  const record = item(loan.item);
  modal('Check in '+record.title,'<p class="muted">Borrower · '+name(loan.borrower)+'</p>'+
    field('Return date and time',input('returned','datetime-local',dateValue(Date.now(),true)))+
    field('Condition',select('condition',['Good','Damaged'].map(s=>[s,s]))),'Record return',
    f=>mutate('checkIn',id,{returned:+new Date(f.returned),condition:f.condition}));
  $('dialog').querySelector('[name=condition]').value=record.condition;
}
function condition(id) {
  if (role() !== 'desk') return;
  const record = item(id);
  modal('Update '+record.title,field('Condition',select('condition',['Good','Damaged'].map(s=>[s,s]))),
    'Save condition',f=>mutate('condition',id,f));
  $('dialog').querySelector('[name=condition]').value=record.condition;
}
function brief() {
  if (role() !== 'officer') return;
  modal('Record power-tool briefing',field('Borrower',select('borrower',borrowers()))+
    field('Completion date',input('done','date',dateValue())),'Save briefing',f=>mutate('brief','',f));
}
function generateReport() {
  const next = Object.fromEntries(new FormData($('report-form')));
  if (next.from&&next.to&&next.from>next.to) {toast('Choose an end date on or after the start date.');return;}
  Object.assign(reportFilters,next);
  updateReport();
  toast('Report generated.');
}
const actions = {
    'refresh-availability':refreshAvailability,
  reserve,checkout,return:checkIn,condition,brief,report:generateReport,
  'clear-report':()=>{Object.keys(reportFilters).forEach(key=>delete reportFilters[key]);render();},
  reset:()=>modal('Reset demo data','<p>Restore the sample records and clear changes for this demo.</p>','Reset demo',
    ()=>mutate('reset','',{}))
};
$('account').innerHTML = accounts.map(([id,label])=>'<option value="'+id+'">'+label+'</option>').join('');
$('account').value = accounts.some(a=>a[0]===sessionStorage.makerloanAccount) ? sessionStorage.makerloanAccount : 'ahmed';
$('account').onchange = ()=>{
  sessionStorage.makerloanAccount=user();
  const requested=location.hash.slice(1);
  if (!availableRoles[requested]?.includes(role())) location.hash=({desk:'desk',officer:'safety',manager:'reports'})[role()]||'equipment';
  db=null;
  $('main').innerHTML='<p role="status">Loading demo records…</p>';
  refresh();
};
$('main').addEventListener('click',event=>{
  const control=event.target.closest('[data-action]');
  if (control) actions[control.dataset.action](control.dataset.value);
});
$('main').addEventListener('submit',event=>{
  if (event.target.id==='report-form') {event.preventDefault();generateReport();}
  if (event.target.id==='eligibility-form') {
    event.preventDefault();
    const candidate = new FormData(event.target).get('candidate');
    const eligible = borrowers().some(([id]) => id === candidate);
    $('eligibility-result').textContent = eligible
      ? 'Registration accepted in this demo. The account is eligible to borrow.'
      : 'Registration rejected. A valid university student or staff account is required.';
  }
});
window.addEventListener('hashchange',render);
window.addEventListener('storage',event=>{
  if (offline && event.key===key) refresh();
});
function updateVisibleLoanStatuses() {
  if (page === 'desk') {
    for (const loan of openLoans()) {
      const cell = $('loan-status-'+loan.id);
      const next = loanStatus(loan);
      if (cell && cell.textContent !== next) cell.innerHTML = tag(next);
    }
  }
  if (page === 'safety') {
    const list = $('overdue-loans');
    const loans = overdueLoans();
    const ids = loans.map(loan=>loan.id).join(',');
    if (list && list.dataset.loans !== ids) {
      list.innerHTML = overdueRows(loans);
      list.dataset.loans = ids;
    }
  }
}
let lastSnapshot='';
setInterval(()=>{
  if (!db) return;
  updateVisibleLoanStatuses();
  const snapshot = db.items.map(status).join()+'|'+db.briefings.map(b=>briefingStatus(b)).join()+
    '|'+reservations().length+'|'+openLoans().map(loanStatus).join();
  if (snapshot===lastSnapshot) return;
  if (['desk','safety','reservations'].includes(page) && ($('dialog').open || $('main').contains(document.activeElement))) return;
  if (page==='equipment' && $('cards').contains(document.activeElement)) return;
  lastSnapshot=snapshot;
  if (page==='equipment') updateCatalog();
  if (page==='reports') updateReport();
  if (['desk','safety','reservations'].includes(page) && !$('dialog').open && !$('main').contains(document.activeElement)) render();
},1000);
$('main').innerHTML='<p role="status">Loading demo records…</p>';
refresh();
