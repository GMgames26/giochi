// Il vecchio service worker di Monarca viveva qui: ora il gioco è in /monarca-delle-ombre/.
// Questo file si limita a disattivare quello vecchio sui telefoni che lo avevano installato.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.registration.unregister().then(function(){return self.clients.matchAll()}).then(function(cs){cs.forEach(function(c){c.navigate(c.url)})}))});
