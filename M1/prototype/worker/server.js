const api = (value,status=200) => Response.json(value,{status,headers:{'Cache-Control':'no-store'}});
const guestCookie = '__Host-makerloan-demo';
function guestSession(request) {
  const cookie = request.headers.get('Cookie')?.split(';').map(value=>value.trim())
    .find(value=>value.startsWith(guestCookie+'='))?.slice(guestCookie.length+1);
  if (/^[0-9a-f]{64}$/.test(cookie ?? '')) return {owner:'guest:'+cookie};
  const secret = Array.from(crypto.getRandomValues(new Uint8Array(32)),byte=>byte.toString(16).padStart(2,'0')).join('');
  return {owner:'guest:'+secret,cookie:guestCookie+'='+secret+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=2592000'};
}
function projectState(db,account) {
  const role = accounts.find(a=>a[0]===account)[2];
  return {
    items:db.items.map(item=>{
      const loan = currentLoans(db).find(l=>l.item===item.id);
      return {...item,
        availabilityLoan:loan?{item:loan.item,end:loan.end}:null,
        availabilityBookings:bookings(db).filter(r=>r.item===item.id).map(({item,start,end})=>({item,start,end}))
      };
    }),
    loans:db.loans.filter(l=>role==='desk'||(role==='borrower'&&l.borrower===account)||
      (role==='officer'&&!l.returned)),
    reservations:db.reservations.filter(r=>role==='desk'||(role==='borrower'&&r.borrower===account)),
    extensionRequests:(db.extensionRequests??[]).filter(r=>role==='borrower' && r.borrower===account),
    briefings:role==='borrower'?[]:db.briefings
  };
}
async function stateRequest(request,env,url,owner) {
  const account = url.searchParams.get('account');
  if (!accounts.some(a=>a[0]===account)) return api({error:'Unknown demo account.'},403);
  const payload = (db,revision) => ({db:projectState(db,account),revision});
  const read = ()=>env.DB.prepare('SELECT revision, state FROM demo_state WHERE user_id = ?').bind(owner).first();
  let row = await read();
  if (!row) {
    await env.DB.prepare('INSERT OR IGNORE INTO demo_state (user_id, state) VALUES (?, ?)').bind(owner,JSON.stringify(seed())).run();
    row = await read();
  }
  const db = JSON.parse(row.state);
  if (request.method==='GET') return api(payload(db,row.revision));
  let operation;
  try { operation = await request.json(); }
  catch { return api({error:'Invalid request.'},400); }
  if (!operation || typeof operation !== 'object' || !operation.fields || typeof operation.fields !== 'object' ||
      !Number.isSafeInteger(operation.revision)) return api({error:'Invalid request.'},400);
  if (row.revision!==operation.revision) return api({...payload(db,row.revision),error:'Another tab changed these records. Review and retry.'},409);
  const result = updateState(db,account,operation.action,operation.id,operation.fields);
  if (!result.db) return api({error:result.error},result.status);
  const write = await env.DB.prepare('UPDATE demo_state SET state = ?, revision = revision + 1 WHERE user_id = ? AND revision = ?')
    .bind(JSON.stringify(result.db),owner,row.revision).run();
  if (write.meta.changes!==1) {
    const latest = await read();
    return api({...payload(JSON.parse(latest.state),latest.revision),error:'Another tab changed these records. Review and retry.'},409);
  }
  return api({...payload(result.db,row.revision+1),message:result.message});
}
export default {
  async fetch(request,env) {
    const url = new URL(request.url);
    if (url.pathname==='/api/health' && request.method==='GET') {
      try {
        await env.DB.prepare('SELECT revision, state FROM demo_state LIMIT 0').all();
        return api({database:'ready'});
      } catch {
        return api({database:'unavailable'},503);
      }
    }
    if (url.pathname==='/api/state') {
      if (request.method !== 'GET' && request.method !== 'POST') return api({error:'Method not allowed.'},405);
      if (request.method==='POST' &&
          (request.headers.get('Origin')!==url.origin || request.headers.get('Content-Type')?.split(';')[0]!=='application/json')) {
        return api({error:'Invalid request origin or content type.'},403);
      }
      const existingOwner = request.headers.get('oai-authenticated-user-id');
      const session = existingOwner ? {owner:existingOwner} : guestSession(request);
      if (session.cookie && request.method==='POST') return api({error:'Reload the demo before saving changes.'},409);
      try {
        const response = await stateRequest(request,env,url,session.owner);
        if (session.cookie && response.ok) response.headers.set('Set-Cookie',session.cookie);
        return response;
      }
      catch { return api({error:'Demo storage is temporarily unavailable.'},503); }
    }
    if (!['GET','HEAD'].includes(request.method)) return new Response(null,{status:405});
    const asset = assets[url.pathname==='/'?'/index.html':url.pathname];
    if (!asset) return new Response('Page not found',{status:404});
    return new Response(request.method==='HEAD'?null:Uint8Array.from(atob(asset[1]),c=>c.charCodeAt(0)),{headers:{
      'Content-Type':asset[0],'X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'
    }});
  }
};
