import { createServer } from 'node:http';
import { mkdir, readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';

const port = Number(process.env.MAKERLOAN_PORT ?? 4174);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('MAKERLOAN_PORT must be a valid TCP port.');
}
const origin = 'http://127.0.0.1:'+port;
const dataDirectory = new URL('../.local/',import.meta.url);
await mkdir(dataDirectory,{recursive:true});
const sqlite = new DatabaseSync(new URL('makerloan.sqlite',dataDirectory));
const exists = sqlite.prepare("SELECT 1 FROM sqlite_schema WHERE type = 'table' AND name = 'demo_state'").get();
if (!exists) {
  sqlite.exec(await readFile(new URL('../drizzle/0000_demo_state.sql',import.meta.url),'utf8'));
}
const DB = {
  prepare(sql) {
    const statement = sqlite.prepare(sql);
    return {
      bind(...parameters) { return this.prepareCall(statement,parameters); },
      async all() { return {results:statement.all()}; },
      prepareCall(query,parameters) {
        return {
          async first() { return query.get(...parameters) ?? null; },
          async run() { return {meta:query.run(...parameters)}; }
        };
      }
    };
  }
};
const {default:worker} = await import(new URL('../build/server/index.js',import.meta.url));
createServer(async (incoming,outgoing)=>{
  try {
    if (incoming.headers.host !== '127.0.0.1:'+port || !incoming.url?.startsWith('/') || incoming.url.startsWith('//')) {
      outgoing.writeHead(400).end();
      return;
    }
    const url = new URL(incoming.url,origin);
    if (url.origin !== origin) {
      outgoing.writeHead(400).end();
      return;
    }
    const headers = new Headers(incoming.headers);
    headers.set('oai-authenticated-user-id','local-course-demo');
    const request = new Request(url,{method:incoming.method,headers,
      ...(incoming.method === 'POST' ? {body:incoming,duplex:'half'} : {})});
    const response = await worker.fetch(request,{DB});
    const responseHeaders = Object.fromEntries(response.headers);
    if (incoming.method==='GET' && responseHeaders['content-type']?.startsWith('text/html')) {
      const html = (await response.text()).replace('<meta charset="utf-8">','<meta charset="utf-8"><meta name="makerloan-backend" content="local">');
      outgoing.writeHead(response.status,responseHeaders).end(html);
      return;
    }
    outgoing.writeHead(response.status,responseHeaders).end(Buffer.from(await response.arrayBuffer()));
  } catch (error) {
    console.error(error.message);
    outgoing.writeHead(500).end('Local demo could not complete the request.');
  }
}).listen(port,'127.0.0.1',()=>console.log('MakerLoan demo: '+origin));
