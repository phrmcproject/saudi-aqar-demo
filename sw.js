var V='aqar-v2';
var SHELL=['./','index.html','manifest.webmanifest'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V&&x!=='aqar-tiles'}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.hostname==='tile.openstreetmap.org'){e.respondWith(caches.open('aqar-tiles').then(function(c){return c.match(e.request).then(function(r){return r||fetch(e.request).then(function(n){if(n.ok)c.put(e.request,n.clone());return n}).catch(function(){return r})})}));return}
 if(u.hostname==='unpkg.com'){e.respondWith(caches.open('aqar-tiles').then(function(c){return c.match(e.request).then(function(r){return r||fetch(e.request).then(function(n){if(n.ok)c.put(e.request,n.clone());return n}).catch(function(){return r})})}));return}
 if(u.origin===location.origin){e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request).then(function(n){return n}).catch(function(){return caches.match('index.html')})}))}});
