// Local preview server. Serves only the site folder: node serve.mjs [port]
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'site'),port=+process.argv[2]||4180;
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',svg:'image/svg+xml',woff2:'font/woff2',webp:'image/webp',pdf:'application/pdf'};
http.createServer((q,r)=>{
  let p;try{p=path.normalize(path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname)))}catch{r.writeHead(400);return r.end()}
  if(p===root||p===root+path.sep)p=path.join(root,'index.html');
  if(!p.startsWith(root+path.sep)){r.writeHead(403);return r.end()}
  fs.readFile(p,(e,b)=>{if(e){r.writeHead(404,{'content-type':'text/plain'});return r.end('Not found')}
    r.writeHead(200,{'content-type':types[p.split('.').pop()]||'application/octet-stream','cache-control':'no-cache','x-content-type-options':'nosniff'});r.end(b)});
}).listen(port,'127.0.0.1',()=>console.log('http://localhost:'+port));
