// Network first, cache as fallback: visitors always get the latest version, and the site still opens offline.
const C='lbs-6',FILES=['./','style.css','app.js','favicon.svg','fonts/anybody.woff2','fonts/hanken.woff2','fonts/splinemono.woff2','img/feed-menu.webp','img/feed-order.webp','img/rewards-home.webp','img/rewards-redeem.webp','img/pos-cart-d.webp','img/pos-chart.webp','img/pos-dash-d.webp','img/pos-paybox.webp','img/pos-top.webp','img/svc-edit-m.webp','img/svc-home-d.webp','img/svc-home-m.webp','img/svc-report-d.webp','img/svc-stats.webp','img/wifi-card.webp','img/wifi-home-m.webp','img/wifi-loc-m.webp','img/wifi-pop-m.webp','img/wifi-qr-m.webp'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok&&r.status===200){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())));
});
