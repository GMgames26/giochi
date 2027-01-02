/* Munchkin Celibato: tavolo virtuale. Chi crea la stanza tiene lo stato, gli altri mandano le mosse. */
var SB_URL='https://mzzglpuptusvonmksshb.supabase.co',SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im16emdscHVwdHVzdm9ubWtzc2hiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyODA4MDEsImV4cCI6MjExMjg1NjgwMX0._FOWspwO0BVPMTHyOkz7bNmMZtUmKlRUxVw0ZRCgoP0';
var OWN_HASH='c943224bc5b42fc6c26d2790aed1fa05168b8bb6ece678f48321748b7d25cd4d';
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
var OWN=ls('gdp_own')===OWN_HASH;
var ID=ss('gdp_mcb_id')||Math.random().toString(36).slice(2,9);ss('gdp_mcb_id',ID);
var NAME=(ls('gdp_name')||'').slice(0,12);
var app=document.getElementById('app');
var U={scr:'home',err:'',ov:null,sell:null,typed:'',bots:3};
var S=null,net=null,host=false,code='',timer=null,miss=0,seen=-1;

function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function img(n){return 'c/'+n+'.webp'}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}
function toast(t){var d=document.createElement('div');d.className='toast';d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2600)}

/* ---------- rete ---------- */
function openNet(c){
  var name='gdp-mcb-'+c.toLowerCase(),hs={};
  function deliver(m){if(m&&hs[m.t])hs[m.t](m.d)}
  function local(){var bc=new BroadcastChannel(name);bc.onmessage=function(e){deliver(e.data)};
    return{kind:'local',emit:function(t,d){bc.postMessage({t:t,d:d})},on:function(t,f){hs[t]=f},close:function(){bc.close()}}}
  return new Promise(function(done){
    if(!window.supabase){done(local());return}
    var sb=window.__sb||(window.__sb=window.supabase.createClient(SB_URL,SB_KEY));
    var ch=sb.channel(name,{config:{broadcast:{self:false,ack:false}}}),fin=false;
    ch.on('broadcast',{event:'m'},function(p){deliver(p.payload)});
    function fail(){if(fin)return;fin=true;try{sb.removeChannel(ch)}catch(e){}done(local())}
    setTimeout(fail,7000);
    ch.subscribe(function(st){
      if(st==='SUBSCRIBED'&&!fin){fin=true;done({kind:'online',emit:function(t,d){ch.send({type:'broadcast',event:'m',payload:{t:t,d:d}})},on:function(t,f){hs[t]=f},close:function(){try{sb.removeChannel(ch)}catch(e){}}})}
      else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT'||st==='CLOSED')fail();
    });
  });
}
function publish(){
  S.v++;ls(code==='SOLO'?'gdp_mcb_solo':'gdp_mcb_host',JSON.stringify({code:code,id:ID,S:S}));
  if(net)net.emit('state',S);
  render();
  botPlan();
}
/* ---------- bot (girano sul telefono di chi ha creato la partita) ---------- */
var BOTS=['Bot Ugo','Bot Pina','Bot Rocco','Bot Lella','Bot Nando','Bot Tina','Bot Gino'];
var DUE_MANI=[109,119,124,131,138],GRANDI=[106,109,119,133,134,135,144,185];
var botT=null;
function cur(){return S.players[S.turn]}
function addBot(){
  if(S.players.length>=8)return;
  var nome=BOTS.find(function(n){return !S.players.some(function(p){return p.name===n})});
  var p=seat('bot'+Math.random().toString(36).slice(2,8),nome);p.bot=1;S.players.push(p);if(S.on)deal(p);
}
function botPlan(){
  if(botT||!host||!S||!S.on||S.win||!cur().bot)return;
  if(S.ph==='combat'&&monsters().length)return; /* aspetta "Continua" */
  if(S.ph==='bad')return; /* aspetta chi deve subire */
  botT=setTimeout(function(){botT=null;if(host&&S&&S.on&&!S.win&&cur().bot){botStep();publish()}},window.BOT_MS||1500);
}
/* ---------- limiti del regolamento ---------- */
var CLASSI=function(c){return c>=68&&c<=75},RAZZE=function(c){return c>=76&&c<=83};
var SUPER=[84,85],MEZZO=[103,104],ERRANTE=[101,102];
var MONGO=[13,24,28,29,30,31,34,36,40,42,45,46,47,182];
function isAnello(c){return c>=149&&c<=158}
function inCampo(c){var k=CARDS[c].k;return k==='o'||isAnello(c)||CLASSI(c)||RAZZE(c)||SUPER.indexOf(c)>=0||MEZZO.indexOf(c)>=0}
function attive(p){return p.play.filter(function(c){return p.off.indexOf(c)<0})}
/* perché la carta non può essere attivata; vuoto = si può */
function limite(p,c){
  var on=attive(p).filter(function(x){return x!==c}),k=CARDS[c];
  if(CLASSI(c)){var n=on.filter(CLASSI).length,max=on.some(function(x){return SUPER.indexOf(x)>=0})?2:1;return n>=max?'Hai già una Classe: prima scartala':''}
  if(RAZZE(c)){var m=on.filter(RAZZE).length,mx=on.some(function(x){return MEZZO.indexOf(x)>=0})?2:1;return m>=mx?'Hai già una Razza: prima scartala':''}
  if(SUPER.indexOf(c)>=0)return on.some(CLASSI)?'':'Serve prima una Classe';
  if(MEZZO.indexOf(c)>=0)return on.some(RAZZE)?'':'Serve prima una Razza';
  if(k.k!=='o')return'';
  if(GRANDI.indexOf(c)>=0&&on.some(function(x){return GRANDI.indexOf(x)>=0}))return'Puoi avere un solo oggetto Grande';
  var stesso=on.filter(function(x){return CARDS[x].k==='o'&&CARDS[x].s===k.s});
  if(k.s==='M'){var usate=stesso.reduce(function(t,x){return t+(DUE_MANI.indexOf(x)>=0?2:1)},0);return usate+(DUE_MANI.indexOf(c)>=0?2:1)>2?'Hai già le mani occupate':''}
  if(k.s!=='O'&&stesso.length)return'Hai già '+{C:'un copricapo',A:'un’armatura',S:'delle calzature'}[k.s];
  return'';
}
function equip(p,c){pull(p,c);p.play.push(c);if(limite(p,c))p.off.push(c)}
function botEquip(p){
  p.hand.filter(inCampo).sort(function(a,b){return(CARDS[b].b||0)-(CARDS[a].b||0)}).forEach(function(c){
    if(limite(p,c))return;equip(p,c);log(p.name+(CARDS[c].b?' equipaggia un oggetto (+'+CARDS[c].b+')':' mette una carta in campo'));
  });
  var vendi=p.hand.filter(function(c){return CARDS[c].g>0}).concat(p.off.filter(function(c){return CARDS[c].g>0})),oro=vendi.reduce(function(t,c){return t+CARDS[c].g},0),lv=Math.min(Math.floor(oro/1000),9-p.lv);
  if(lv>0){vendi.forEach(function(c){pull(p,c);S.disc[CARDS[c].d].push(c)});p.lv+=lv;log(p.name+' vende oggetti: +'+lv+' livelli')}
}
function botStep(){
  var p=cur();
  if(S.ph==='door'){clearTable();botEquip(p);return sfonda(p)}
  if(S.ph==='after'){
    botEquip(p);
    var m=p.hand.filter(function(x){return CARDS[x].k==='m'&&CARDS[x].l<total(p)}).sort(function(a,b){return CARDS[b].t-CARDS[a].t})[0];
    if(m){log(p.name+' va in cerca di guai');return lotta(p,m)}
    log(p.name+' saccheggia la stanza');return saccheggia(p);
  }
  if(S.ph==='combat'||S.ph==='run'){return dopoMostri()} /* mostri tolti a mano */
  if(S.ph==='bad'){level(p,-1);return fineScontro()}
  botEquip(p);
  while(p.hand.length>5){p.hand.sort(function(a,b){return(CARDS[a].k==='m')-(CARDS[b].k==='m')});carita(p,p.hand[0])}
  passa();
}
/* ---------- fasi del turno ---------- */
function sfonda(p){
  var c=draw('p');S.found=null;if(!c){S.ph='end';return}
  var k=CARDS[c].k;
  if(k==='m'){S.table.push({c:c,by:p.id});S.ph='combat';log(p.name+' sfonda la porta: un mostro!');return}
  if(k==='c'){S.table.push({c:c,by:p.id,to:p.id});S.ph='after';log(p.name+' sfonda la porta: maledizione!');if(p.bot){level(p,-1);log(p.name+' scende al livello '+p.lv)}return}
  p.hand.push(c);S.found=c;S.ph='after';log(p.name+' sfonda la porta e prende la carta');
}
function saccheggia(p){var c=draw('p');if(c)p.hand.push(c);S.found=null;S.ph='end'}
function lotta(p,c){pull(p,c);S.table.push({c:c,by:p.id});S.found=null;S.mm=S.pm=S.fm=0;S.ph='combat'}
function dopoMostri(){S.ph='end';S.help=null;S.ask=[];S.mm=S.pm=S.fm=0}
function fineScontro(){clearTable();dopoMostri()}
function scappa(){
  var chi=[cur()];if(S.help&&find(S.help))chi.push(find(S.help));
  var presi=[];
  chi.forEach(function(q){monsters().forEach(function(x){
    var d=1+(Math.random()*6|0),v=d+S.fm;
    log(q.name+' scappa: dado '+d+(S.fm?(S.fm>0?' +':' ')+S.fm:'')+(v>=5?', ce la fa':', preso'));
    if(v<5)presi.push({id:q.id,c:x.c});
  })});
  S.esito=S.log.slice(0,chi.length*Math.max(1,monsters().length)).reverse().join(' · ');
  /* i bot applicano le brutte cose perdendo un livello */
  presi=presi.filter(function(x){var q=find(x.id);if(q.bot){level(q,-1);log(q.name+' subisce le brutte cose: livello '+q.lv);return false}return true});
  if(presi.length){S.ph='bad';S.bad=presi}else fineScontro();
}
function subita(id){S.bad=(S.bad||[]).filter(function(x){return x.id!==id});if(!S.bad.length)fineScontro()}
function muori(p){
  p.dead=1;var roba=p.hand.concat(p.play.filter(function(c){return !(CLASSI(c)||RAZZE(c)||SUPER.indexOf(c)>=0||MEZZO.indexOf(c)>=0)}));
  p.hand=[];p.play=p.play.filter(function(c){return roba.indexOf(c)<0});p.off=p.off.filter(function(c){return p.play.indexOf(c)>=0});
  /* saccheggio del cadavere: una carta a testa, dal livello più alto, la più preziosa */
  roba.sort(function(a,b){return(CARDS[b].g||0)-(CARDS[a].g||0)});
  S.players.filter(function(q){return q!==p&&!q.dead}).sort(function(a,b){return b.lv-a.lv}).forEach(function(q){var c=roba.shift();if(c){q.hand.push(c);log(q.name+' saccheggia il cadavere')}});
  roba.forEach(function(c){S.disc[CARDS[c].d].push(c)});log(p.name+' è morto: tiene livello, classe e razza');
}
/* carta in più: va a chi ha il livello più basso, o si scarta se sei tu */
function carita(p,c){
  var altri=S.players.filter(function(q){return q!==p&&!q.dead});
  var min=Math.min.apply(null,altri.map(function(q){return q.lv}));
  if(!altri.length||p.lv<=min){if(pull(p,c))S.disc[CARDS[c].d].push(c);log(p.name+' scarta per carità');return}
  var q=altri.filter(function(q){return q.lv===min}).sort(function(a,b){return a.hand.length-b.hand.length})[0];
  if(pull(p,c)){q.hand.push(c);log(p.name+' dà una carta in carità a '+q.name)}
}
function passa(){
  clearTable();S.turn=(S.turn+1)%S.players.length;S.ph='door';S.found=null;S.help=null;S.ask=[];S.bad=[];S.esito='';
  var p=cur();if(p.dead){p.dead=0;deal(p);log(p.name+' torna in gioco con 8 carte nuove')}
  log('Tocca a '+p.name);
}
function forzaMostri(){return monsters().reduce(function(t,x){return t+CARDS[x.c].l},0)+S.mm}
function forzaGiocatore(){var h=S.help&&find(S.help);return total(cur())+(h?total(h):0)+S.pm}
function vittoria(tieni){
  var ms=monsters(),w=cur(),up=0,tr=0;ms.forEach(function(x){up+=CARDS[x.c].u;tr+=CARDS[x.c].t});
  if(tieni){var m=ms[0].c;pull(w,m);w.play.filter(function(c){return MONGO.indexOf(c)>=0}).forEach(function(c){pull(w,c);S.disc.p.push(c)});w.play.push(m);up=0}
  for(var k=0;k<up;k++)level(w,1,true);
  for(k=0;k<tr;k++){var t=draw('t');if(t)w.hand.push(t)}
  log(w.name+' vince: '+(tieni?'tiene il Mongo':'+'+up+' livelli')+', '+tr+(tr===1?' tesoro':' tesori'));fineScontro();
}
function pronto(p){if(!p.bot)return;if(forzaGiocatore()+total(p)>forzaMostri()){S.help=p.id;var t=draw('t');if(t)p.hand.push(t);log(p.name+' ti aiuta e prende 1 tesoro')}else log(p.name+' non si fida e non aiuta')}
async function hostOpen(saved){
  if(!NAME){U.err='Scrivi il tuo nome';render();return}
  host=true;U.err='';U.ov=null;
  if(saved){code=saved.code;S=saved.S;var me=S.players.find(function(p){return p.id===saved.id});if(me)me.id=ID;}
  else{var A='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';code='A0';while(code.length<4)code+=A[Math.random()*A.length|0];
    S={v:0,code:code,on:false,players:[seat(ID,NAME)],deck:{p:[],t:[]},disc:{p:[],t:[]},table:[],turn:0,mm:0,pm:0,help:null,log:[],win:null}}
  U.scr='wait';render();
  net=await openNet(code);
  net.on('hello',function(d){
    if(!d||!d.id)return;
    var p=find(d.id);
    if(!p){ /* stesso nome: riprende il suo posto */
      p=S.players.find(function(q){return q.name===d.name&&q.id!==ID&&!q.bot});
      if(p){if(S.help===p.id)S.help=d.id;S.table.forEach(function(x){if(x.by===p.id)x.by=d.id});p.id=d.id}
      else if(S.players.length<8){p=seat(d.id,String(d.name||'?').slice(0,12));S.players.push(p);if(S.on)deal(p);log(p.name+' si è seduto al tavolo')}
      else return;
      publish();
    }else net.emit('state',S);
  });
  net.on('act',function(d){if(d&&find(d.id))act(d.id,d.a)});
  net.on('ping',function(d){if(d&&d.v!==S.v&&find(d.id))net.emit('state',S)});
  publish();
}
function soloOpen(n,saved){
  if(!saved&&!NAME){U.err='Scrivi il tuo nome';render();return}
  host=true;code='SOLO';net=null;U.err='';U.ov=null;U.scr='game';
  if(saved){S=saved.S;var me=S.players.find(function(p){return p.id===saved.id});if(me)me.id=ID;publish();return}
  S={v:0,code:code,on:false,players:[seat(ID,NAME)],deck:{p:[],t:[]},disc:{p:[],t:[]},table:[],turn:0,mm:0,pm:0,help:null,log:[],win:null};
  for(var i=0;i<n;i++)addBot();
  start();publish();
}
async function guestJoin(c){
  if(!NAME){U.err='Scrivi il tuo nome';render();return}
  c=String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
  if(c.length!==4){U.err='Il codice ha 4 caratteri';render();return}
  host=false;code=c;S=null;seen=-1;miss=0;U.err='';U.scr='wait';render();
  net=await openNet(code);
  net.on('state',function(d){
    if(!d||d.code!==code)return;
    if(d.closed){leave('Chi ha creato la stanza l’ha chiusa.');return}
    if(!d.players.some(function(p){return p.id===ID}))return;
    if(d.v<=seen)return;
    seen=d.v;S=d;U.scr=S.on?'game':'wait';render();
  });
  var hi=function(){net.emit('hello',{id:ID,name:NAME})};hi();
  timer=setInterval(function(){
    if(S){net.emit('ping',{id:ID,v:seen});return}
    if(++miss>8){leave('Stanza non trovata. Controlla il codice.');return}
    hi();
  },2000);
}
function leave(msg){
  clearInterval(timer);clearTimeout(botT);botT=null;if(net)net.close();net=null;S=null;host=false;U={scr:'home',err:msg||'',ov:null,sell:null,typed:'',bots:U.bots};
  try{history.replaceState(null,'',location.pathname)}catch(e){}render();
}

/* ---------- regole del tavolo (solo chi ospita) ---------- */
function seat(id,name){return{id:id,name:name,lv:1,mod:0,hand:[],play:[],off:[],dead:0}}
function find(id){return S.players.find(function(p){return p.id===id})}
function log(t){S.log.unshift(t);if(S.log.length>60)S.log.pop()}
function draw(d){
  if(!S.deck[d].length){if(!S.disc[d].length)return null;S.deck[d]=shuffle(S.disc[d]);S.disc[d]=[];log('Mazzo rimescolato')}
  return S.deck[d].pop();
}
function deal(p){for(var i=0;i<4;i++){var a=draw('p'),b=draw('t');if(a)p.hand.push(a);if(b)p.hand.push(b)}}
function start(){
  S.deck={p:[],t:[]};S.disc={p:[],t:[]};
  Object.keys(CARDS).forEach(function(n){S.deck[CARDS[n].d].push(+n)});
  shuffle(S.deck.p);shuffle(S.deck.t);
  S.players.forEach(function(p){p.lv=1;p.mod=0;p.hand=[];p.play=[];p.off=[];p.dead=0;deal(p)});
  S.table=[];S.turn=0;S.ph='door';S.found=null;S.ask=[];S.bad=[];S.esito='';S.mm=S.pm=S.fm=0;S.help=null;S.win=null;S.log=[];S.on=true;log('Partita iniziata');
}
/* toglie la carta da mano, campo o tavolo di chi agisce */
function pull(p,c){
  var o=p.off.indexOf(c);if(o>=0)p.off.splice(o,1);
  var i=p.hand.indexOf(c);if(i>=0){p.hand.splice(i,1);return true}
  i=p.play.indexOf(c);if(i>=0){p.play.splice(i,1);return true}
  i=S.table.findIndex(function(x){return x.c===c});if(i>=0){S.table.splice(i,1);return true}
  return false;
}
function clearTable(){S.table.forEach(function(x){S.disc[CARDS[x.c].d].push(x.c)});S.table=[]}
function total(p){return p.lv+p.mod+attive(p).reduce(function(s,c){return s+(CARDS[c].b||0)},0)}
function monsters(){return S.table.filter(function(x){return CARDS[x.c].k==='m'})}
function level(p,d,uccidendo){p.lv=Math.max(1,Math.min(uccidendo?10:Math.max(9,p.lv),p.lv+d));if(p.lv>=10&&!S.win){S.win=p.name;log(p.name+' arriva al livello 10!')}}
function act(id,a){
  var p=find(id);if(!p||!a)return;
  if(a.t==='start'){if(id===S.players[0].id&&!S.on&&S.players.length>1){start();publish()}return}
  if(!S.on)return;
  var c=a.c,n=p.name,mio=cur()===p,scontro=S.ph==='combat'||S.ph==='run'||S.ph==='bad',nelMio=mio||S.help===id;
  function no(t){S.no={n:(S.no?S.no.n:0)+1,id:id,t:t}}
  var inMano=p.hand.indexOf(c)>=0,inGioco=p.play.indexOf(c)>=0;
  switch(a.t){
    case 'kick':if(mio&&S.ph==='door'&&!p.dead){clearTable();sfonda(p)}break;
    case 'loot':if(mio&&S.ph==='after'){log(n+' saccheggia la stanza');saccheggia(p)}break;
    case 'trouble':if(mio&&S.ph==='after'&&inMano&&CARDS[c].k==='m'){log(n+' va in cerca di guai');lotta(p,c)}break;
    case 'wander':
      if(S.ph!=='combat'||!inMano||CARDS[c].k!=='m')break;
      var e=p.hand.find(function(x){return ERRANTE.indexOf(x)>=0});if(!e){no('Serve la carta Mostro Errante');break}
      pull(p,e);S.disc.p.push(e);pull(p,c);S.table.push({c:c,by:id});log(n+' manda un mostro errante!');break;
    case 'equip':
      if(!(inMano||inGioco)||!inCampo(c))break;
      if(!mio){no('Puoi mettere carte in campo solo nel tuo turno');break}
      if(scontro){no('Non puoi cambiare equipaggiamento durante uno scontro');break}
      var why=limite(p,c);if(why){no(why);break}
      if(inGioco)p.off.splice(p.off.indexOf(c),1);else equip(p,c);log(n+' mette una carta in campo');break;
    case 'stash':if(inGioco&&!(scontro&&nelMio)&&CARDS[c].k==='o'&&p.off.indexOf(c)<0){p.off.push(c);log(n+' mette da parte un oggetto')}break;
    case 'carry':if(inMano&&mio&&!scontro&&(CARDS[c].k==='o')){pull(p,c);p.play.push(c);p.off.push(c);log(n+' porta un oggetto senza equipaggiarlo')}break;
    case 'use':if((inMano||inGioco)&&pull(p,c)){S.table.push({c:c,by:id});log(n+' gioca una carta')}break;
    case 'curse':var v=find(a.to);if(v&&inMano&&CARDS[c].k==='c'){pull(p,c);S.table.push({c:c,by:id,to:v.id});log(n+' lancia una maledizione su '+v.name);if(v.bot){level(v,-1);log(v.name+' scende al livello '+v.lv)}}break;
    case 'disc':if(pull(p,c)){S.disc[CARDS[c].d].push(c);log(n+' scarta una carta')}break;
    case 'tdisc':var x=S.table.find(function(x){return x.c===c});if(x&&CARDS[c].k!=='m'&&pull(p,c)){S.disc[CARDS[c].d].push(c)}break;
    case 'take':var y=S.table.find(function(x){return x.c===c});if(y&&CARDS[c].k!=='m'&&pull(p,c)){p.hand.push(c);log(n+' prende una carta dal tavolo')}break;
    case 'give':var q=find(a.to);if(!q||q===p)break;
      if(inGioco){if(scontro&&nelMio){no('Non si scambia durante uno scontro');break}pull(p,c);q.play.push(c);q.off.push(c);log(n+' regala un oggetto a '+q.name)}
      else if(S.ph==='bad'&&pull(p,c)){q.hand.push(c);log(n+' passa una carta a '+q.name)}break;
    case 'charity':if(mio&&S.ph==='end'&&inMano&&p.hand.length>5)carita(p,c);break;
    case 'draw':c=draw(a.d==='p'?'p':'t');if(c){p.hand.push(c);log(n+' pesca '+(a.d==='p'?'una Porta':'un Tesoro')+' per effetto di una carta')}break;
    case 'pick':var d=CARDS[c]&&CARDS[c].d,i=d?S.disc[d].indexOf(c):-1;if(i>=0){S.disc[d].splice(i,1);p.hand.push(c);log(n+' recupera una carta dagli scarti')}break;
    case 'lv':level(p,a.d>0?1:-1);log(n+' è al livello '+p.lv);break;
    case 'mod':p.mod+=a.d>0?1:-1;break;
    case 'mm':if(S.ph==='combat')S.mm+=a.d>0?1:-1;break;
    case 'pm':if(S.ph==='combat')S.pm+=a.d>0?1:-1;break;
    case 'fm':if(S.ph==='run')S.fm+=a.d>0?1:-1;break;
    case 'help':if(S.ph!=='combat'||mio||p.dead)break;
      if(S.help===id){S.help=null;log(n+' non aiuta più')}
      else if(cur().bot){S.help=id;log(n+' aiuta '+cur().name)}
      else if(!S.help&&S.ask.indexOf(id)<0){S.ask.push(id);log(n+' si offre di aiutare')}break;
    case 'accept':if(mio&&S.ph==='combat'&&S.ask.indexOf(a.to)>=0&&!S.help){S.help=a.to;S.ask=[];log(n+' accetta l’aiuto di '+find(a.to).name)}break;
    case 'askbot':var b=find(a.to);if(mio&&S.ph==='combat'&&b&&b.bot&&!S.help&&!b.dead)pronto(b);break;
    case 'win':
      if(!mio||S.ph!=='combat'||!monsters().length)break;
      if(forzaGiocatore()<=forzaMostri()){no('Per vincere devi superare il mostro: il pareggio non basta');break}
      vittoria(a.keep&&monsters().length===1&&MONGO.indexOf(monsters()[0].c)>=0);break;
    case 'flee':if(mio&&S.ph==='combat'){S.ph='run';S.fm=0}break;
    case 'roll':if(mio&&S.ph==='run')scappa();break;
    case 'badok':if(S.ph==='bad'&&S.bad.some(function(x){return x.id===id}))subita(id);break;
    case 'die':if(S.ph==='bad'&&S.bad.some(function(x){return x.id===id})){muori(p);subita(id)}break;
    case 'go':
      var o=cur();if(!o.bot||S.ph!=='combat'||!monsters().length)break;
      if(forzaGiocatore()>forzaMostri())vittoria();else{S.ph='run';scappa()}break;
    case 'blv':var t1=find(a.to);if(t1&&t1.bot){level(t1,a.d>0?1:-1);log(n+' porta '+t1.name+' al livello '+t1.lv)}break;
    case 'bdisc':var t2=find(a.to);if(t2&&t2.bot&&pull(t2,c)){S.disc[CARDS[c].d].push(c);log(n+' fa scartare una carta a '+t2.name)}break;
    case 'sell':
      if(!mio||scontro){no('Si vende solo nel proprio turno, fuori dagli scontri');break}
      var list=(a.list||[]).filter(function(x){return CARDS[x]&&CARDS[x].g&&(p.hand.indexOf(x)>=0||p.play.indexOf(x)>=0)});
      var gold=list.reduce(function(s,x){return s+CARDS[x].g},0),lv=Math.min(Math.floor(gold/1000),9-p.lv);
      if(lv<1)break;
      list.forEach(function(x){pull(p,x);S.disc[CARDS[x].d].push(x)});p.lv+=lv;log(n+' vende per '+gold+' pezzi d’oro: +'+lv+' livelli');break;
    case 'dice':log(n+' tira il dado: '+(1+(Math.random()*6|0)));S.dice={n:(S.dice?S.dice.n:0)+1,t:S.log[0]};break;
    case 'next':
      if(!mio||S.ph!=='end')break;
      if(p.hand.length>5){no('Hai più di 5 carte: gioca o fai carità');break}
      passa();break;
    case 'again':if(id===S.players[0].id)start();break;
    default:return;
  }
  publish();
}
function send(a){if(host)act(ID,a);else if(net)net.emit('act',{id:ID,a:a})}

/* ---------- schermate ---------- */
var diceSeen=0,noSeen=0;
function card(n,from,extra,off){
  return '<button class="cd'+(U.sell&&U.sell.indexOf(n)>=0?' sel':'')+(off?' off':'')+'" data-a="card" data-c="'+n+'" data-f="'+from+'"><img src="'+img(n)+'" alt="carta '+n+'" loading="lazy">'+(extra?'<small>'+esc(extra)+'</small>':'')+'</button>';
}
function step(a){return '<div class="st"><button data-a="'+a+'" data-d="-1">−</button><button data-a="'+a+'" data-d="1">+</button></div>'}
function topbar(back,title){return '<div class="top">'+(back?'<button class="ic" data-a="'+back+'" aria-label="Indietro"><span style="font-size:24px">&#8592;</span></button>':'')+'<span>'+(title||'')+'</span></div>'}
function home(){
  var save=function(k){try{var x=JSON.parse(ls(k));return x&&x.S&&x.S.on&&!x.S.win?x:null}catch(e){return null}},on=save('gdp_mcb_host'),solo=save('gdp_mcb_solo');
  return topbar('hub')+'<div class="mid" style="margin-top:6px"><i class="ti ti-glass-cocktail" style="font-size:44px;color:var(--ac)"></i></div><h1>Munchkin Celibato</h1><p class="sub">Porte, mostri e tesori, da 2 a 8 giocatori</p>'+
  '<p class="hint" style="margin-top:8px">Il tuo nome</p><input class="inp" id="nm" maxlength="12" placeholder="Come ti chiami?" value="'+esc(NAME)+'">'+
  '<div class="err">'+esc(U.err)+'</div>'+
  (OWN?'<button class="btn" data-a="new">+ Nuova stanza con amici</button><button class="btn" data-a="solonew">Gioca contro il computer</button>':'')+
  (OWN&&on?'<button class="btn o" data-a="resume">Riprendi la stanza '+esc(on.code)+'</button>':'')+
  (OWN&&solo?'<button class="btn o" data-a="soloresume">Riprendi contro il computer</button>':'')+
  '<button class="btn o" data-a="scr" data-v="join">Entra con un codice</button><button class="btn o" data-a="scr" data-v="rules">Regole</button>';
}
function vSolo(){
  return topbar('home')+'<h2>Contro il computer</h2><div class="stp"><p class="lbl">Avversari</p><p class="hint">Quanti giocatori comandati dal computer</p><div class="st"><button data-a="nb" data-d="-1" aria-label="Meno">&#8722;</button><span class="big">'+U.bots+'</span><button data-a="nb" data-d="1" aria-label="Più">+</button></div></div><button class="btn" data-a="solo">Inizia</button>';
}
function vJoin(){
  return topbar('home')+'<h2>Entra con un codice</h2><p class="sub">Chiedi il codice a chi ha creato la stanza</p>'+
  (NAME?'':'<input class="inp" id="nm" maxlength="12" placeholder="Come ti chiami?" value="">')+
  '<input class="inp cd" id="cd" maxlength="4" placeholder="K7QM" value="'+esc(U.typed)+'" autocomplete="off" autocapitalize="characters">'+
  '<div class="err">'+esc(U.err)+'</div><button class="btn" data-a="join">Entra</button>';
}
function vRules(){
  return topbar('home')+'<h2>Regole</h2><div class="card">'+[
    'Si parte dal livello 1 con 4 carte Porta e 4 Tesoro. Vince chi arriva al livello 10 uccidendo un mostro.',
    '1. Sfonda la porta: si scopre una Porta. Se è un mostro lo combatti subito, se è una maledizione ti colpisce, altrimenti va in mano.',
    '2. Se non è uscito un mostro scegli UNA cosa: cerca guai (combatti un mostro che hai in mano) oppure saccheggia la stanza (un’altra Porta, coperta).',
    '3. Carità: a fine turno massimo 5 carte in mano. Le altre vanno a chi ha il livello più basso, o si scartano se sei tu.',
    'Scontro: livello + oggetti + bonus deve SUPERARE il mostro. Può aiutarti un solo giocatore, se accetti.',
    'Se non vinci scappi: con 5 o 6 sul dado ti salvi, altrimenti subisci le Brutte Cose. Se muori tieni livello, classe e razza.',
    'Oggetti: 1 copricapo, 1 armatura, 1 paio di calzature, 2 mani, 1 solo oggetto Grande. Una Classe e una Razza.',
    'Vendita: nel tuo turno, ogni 1000 pezzi d’oro un livello, mai l’ultimo.',
    'Gli effetti scritti sulle singole carte li applicate voi, con i tasti − e + e il menu «Effetti».'
  ].map(function(t){return '<p class="t">'+t+'</p>'}).join('')+'</div>';
}
function wait(){
  var hdr=topbar('quit','Munchkin Celibato');
  if(!S)return hdr+'<div class="mid" style="margin-top:80px"><h2>Connessione alla stanza…</h2><p class="sub">Codice '+esc(code)+'</p></div>';
  var n=S.players.length;
  var pls=S.players.map(function(p,i){return '<div class="pl'+(p.id===ID?' on':'')+'"><span>'+esc(p.name)+(p.id===ID?' (tu)':'')+'</span><span>'+(i===0?'<small>host</small>':'')+(p.bot&&host?'<button data-a="rmbot" data-id="'+p.id+'" class="ic" style="font-size:16px;padding:0 0 0 8px" aria-label="Rimuovi">&#10005;</button>':(p.bot?'<small>prova</small>':''))+'</span></div>'}).join('');
  return hdr+'<p class="sub" style="margin-bottom:0">Codice stanza</p><p class="code">'+esc(code)+'</p>'+
  '<div class="mid" style="margin:8px 0 12px"><button class="btn o sm" style="width:auto;padding:0 16px;margin:0" data-a="copy">Copia codice</button></div>'+
  '<div style="margin-bottom:10px"><span class="chip ac">'+n+'/8 giocatori</span> <span class="chip">189 carte</span></div>'+pls+
  (net&&net.kind==='local'?'<p class="hint mid" style="margin-top:6px">Modalità locale: gli altri giocatori devono aprire la pagina in un’altra scheda di questo browser.</p>':'')+
  (host?'<button class="btn o sm" data-a="addbot">+ Giocatore di prova</button><p class="hint mid">Per provare da solo: aggiunge un giocatore automatico.</p><div class="grow"></div><button class="btn" data-a="start"'+(n<2?' disabled':'')+'>'+(n<2?'Servono almeno 2 giocatori':'Avvia partita')+'</button>':'<div class="grow"></div><p class="sub">In attesa che l’host avvii la partita…</p>');
}
function mostri_txt(){var ms=monsters(),up=0,tr=0;ms.forEach(function(x){up+=CARDS[x.c].u;tr+=CARDS[x.c].t});return '+'+up+' liv, '+tr+(tr===1?' tesoro':' tesori')}
function btn(a,t,pri,extra){return '<button class="'+(pri?'pri':'')+'" data-a="'+a+'" '+(extra||'')+'>'+t+'</button>'}
/* il riquadro che dice cosa si può fare adesso */
function fase(me){
  var c=cur(),mio=c===me,h='',ms=monsters();
  var k=S.ph==='door'?0:S.ph==='end'?2:1;
  h+='<div class="steps">'+['1. Porta','2. '+(S.ph==='after'?'Guai o stanza':S.ph==='run'||S.ph==='bad'?'Fuga':'Scontro'),'3. Carità'].map(function(t,i){return '<span class="'+(i===k?'on':'')+'">'+t+'</span>'}).join('')+'</div>';
  if(S.esito&&S.ph!=='door')h+='<p class="hint" style="margin-bottom:8px">🎲 '+esc(S.esito)+'</p>';
  if(S.ph==='door')h+=mio?'<button class="btn" style="margin:0" data-a="kick">Sfonda la porta</button>':'<p class="hint mid">'+esc(c.name)+' sta per sfondare la porta.</p>';
  else if(S.ph==='after')h+=mio?'<p class="hint">Niente combattimento. Scegli una sola cosa: tocca un mostro in mano per cercare guai, oppure saccheggia.</p><div class="row">'+btn('loot','Saccheggia la stanza',1)+'</div>':'<p class="hint mid">'+esc(c.name)+' sceglie: cercare guai o saccheggiare la stanza.</p>';
  else if(S.ph==='combat'&&ms.length){
    var helper=S.help&&find(S.help),a=forzaGiocatore(),b=forzaMostri();
    h+='<div class="vs"><div class="'+(a>b?'win':'lose')+'"><small>'+esc(c.name+(helper?' + '+helper.name:''))+'</small><b id="vsA">'+a+'</b>'+step('pm')+'</div><span>contro</span><div><small>Mostri</small><b id="vsB">'+b+'</b>'+step('mm')+'</div></div>';
    if(c.bot){
      h+='<div class="row">'+(me.dead?'':btn('help',S.help===ID?'Smetti di aiutare':'Aiuta'))+btn('go','Continua',1)+'</div><p class="hint" style="margin-top:8px">Prima di continuare puoi giocare carte o cambiare le forze con − e +.</p>';
    }else if(mio){
      S.ask.forEach(function(id){var q=find(id);if(q&&!S.help)h+='<div class="row">'+btn('accept','Accetta l’aiuto di '+esc(q.name),0,'data-to="'+id+'"')+'</div>'});
      if(!S.help){var bots=S.players.filter(function(q){return q.bot&&!q.dead});if(bots.length)h+='<div class="row">'+bots.map(function(q){return btn('askbot','Chiedi a '+esc(q.name),0,'data-to="'+q.id+'"')}).join('')+'</div>'}
      h+='<div class="row">'+btn('win','Uccidi: '+mostri_txt(),1,a>b?'':'disabled')+btn('flee','Scappa')+'</div>';
      if(a>b&&ms.length===1&&MONGO.indexOf(ms[0].c)>=0)h+='<div class="row">'+btn('winkeep','Vinci e tienilo come Mongo')+'</div>';
    }else h+=me.dead?'':'<div class="row">'+btn('help',S.help===ID?'Smetti di aiutare':S.ask.indexOf(ID)>=0?'Offerta inviata…':'Offriti di aiutare')+'</div>';
  }else if(S.ph==='run'){
    h+='<p class="hint mid">Fuga: serve 5 o 6, un tiro per ogni mostro. Bonus o malus di fuga dalle carte:</p><div class="vs"><span></span><div><b>'+(S.fm>0?'+':'')+S.fm+'</b>'+step('fm')+'</div><span></span></div>'+(mio?'<button class="btn" data-a="roll">Tira il dado</button>':'<p class="hint mid">'+esc(c.name)+' scappa…</p>');
  }else if(S.ph==='bad'){
    var mie=S.bad.filter(function(x){return x.id===ID});
    if(mie.length)h+='<p class="hint">Sei stato preso. Leggi le <b>Brutte Cose</b> sul mostro (toccalo) e applicale con i livelli e scartando le carte, poi conferma.</p><div class="row">'+btn('badok','Ho subito le Brutte Cose',1)+btn('die','Sono morto')+'</div>';
    else h+='<p class="hint mid">'+esc(S.bad.map(function(x){return find(x.id).name}).filter(function(v,i,a){return a.indexOf(v)===i}).join(' e '))+' subisce le Brutte Cose.</p>';
  }else if(S.ph==='end'){
    if(mio)h+=(me.hand.length>5?'<p class="hint">Hai '+me.hand.length+' carte, il massimo è 5: gioca quelle che puoi, oppure tocca una carta e fai carità.</p>':'')+'<button class="btn" style="margin:0" data-a="next"'+(me.hand.length>5?' disabled':'')+'>Passa il turno</button>';
    else h+='<p class="hint mid">'+esc(c.name)+' sta finendo il turno.</p>';
  }
  return h;
}
function game(){
  var me=find(ID),c=cur(),mine=c===me;
  var h='<div class="top"><button class="ic" data-a="quit" aria-label="Esci"><span style="font-size:22px">&#8592;</span></button><b>'+esc(mine?'Tocca a te':'Turno di '+c.name)+'</b><button data-a="ov" data-v="fx">Effetti</button><button data-a="ov" data-v="log">Registro</button></div>';
  if(S.win)h+='<div class="winb">🏆 Vince '+esc(S.win)+'!'+(host?'<div class="row"><button data-a="again">Nuova partita</button></div>':'')+'</div>';
  h+='<div class="pls">'+S.players.map(function(p){return '<button class="gp'+(p===c?' turn':'')+'" data-a="ov" data-v="pl:'+p.id+'">'+esc(p.id===ID?'Tu':p.name)+(p.dead?' 💀':'')+'<small>Liv. '+p.lv+' · forza '+total(p)+'</small><small>'+p.hand.length+' in mano · '+p.play.length+' in campo</small></button>'}).join('')+'</div>';
  h+='<div class="box">'+fase(me)+'</div>';
  if(S.table.length)h+='<div class="box"><h3><span>Tavolo</span></h3><div class="cards">'+S.table.map(function(x){var q=find(x.to||x.by);return card(x.c,'table',q?(x.to?'→ ':'')+q.name:'')}).join('')+'</div></div>';
  if(S.found&&mine)h+='<div class="hl">Dietro la porta hai trovato una carta: ora è nella tua mano (è quella segnata «nuova»).</div>';
  h+='<div class="box"><div class="me"><div><small>Livello</small><b id="myLv">'+me.lv+'</b>'+step('lv')+'</div><div><small>Forza totale</small><b id="myTot">'+total(me)+'</b><small>livello + oggetti + extra</small></div><div><small>Extra</small><b>'+(me.mod>0?'+':'')+me.mod+'</b>'+step('mod')+'</div></div>';
  h+='<h3><span>In campo</span></h3><div class="cards" id="myPlay">'+(me.play.length?me.play.map(function(n){return card(n,'play',me.off.indexOf(n)>=0?'riposto':'',me.off.indexOf(n)>=0)}).join(''):'<div class="empty">Niente equipaggiato.</div>')+'</div>';
  h+='<h3 style="margin-top:10px"><span>La tua mano</span><span>'+me.hand.length+'</span></h3><div class="cards" id="myHand">'+(me.hand.length?me.hand.map(function(n){return card(n,'hand',n===S.found?'nuova':'')}).join(''):'<div class="empty">'+(me.dead?'Sei morto: torni al tuo prossimo turno.':'Nessuna carta.')+'</div>')+'</div>';
  if(U.sell){
    var gold=U.sell.reduce(function(s,n){return s+(CARDS[n].g||0)},0),lv=Math.max(0,Math.min(Math.floor(gold/1000),9-me.lv));
    h+='<p style="margin:8px 0 0">Tocca gli oggetti da vendere: '+gold+' pezzi d’oro.</p><div class="row"><button data-a="sellx">Annulla</button><button class="pri" data-a="sellok"'+(lv?'':' disabled')+'>Vendi: +'+lv+' liv</button></div>';
  }else h+='<div class="row">'+btn('dice','🎲 Dado')+(mine&&(S.ph==='door'||S.ph==='after'||S.ph==='end')?btn('sell','Vendi oggetti'):'')+'</div>';
  return h+'</div>'+overlay();
}
function overlay(){
  var o=U.ov;if(!o)return'';
  var me=find(ID),h='';
  if(o.k==='card'){
    var n=o.c,c=CARDS[n],f=o.f,mio=cur()===me,scontro=S.ph==='combat'||S.ph==='run'||S.ph==='bad';
    var there=f==='hand'?me.hand.indexOf(n)>=0:f==='play'?me.play.indexOf(n)>=0:f==='table'?S.table.some(function(x){return x.c===n}):true;
    if(!there){U.ov=null;return''}
    h='<img class="full" src="'+img(n)+'" alt="carta '+n+'">';
    var b=function(a,t,pri,dis){return '<button class="'+(pri?'pri':'')+'" data-a="do" data-t="'+a+'" data-c="'+n+'"'+(dis?' disabled':'')+'>'+t+'</button>'},r=[],note='';
    var altri=S.players.length>1;
    if(f==='hand'){
      if(mio&&S.ph==='after'&&c.k==='m')r.push(b('trouble','Cerca guai: combatti',1));
      if(!mio&&S.ph==='combat'&&c.k==='m')r.push(b('wander','Manda come Mostro Errante'));
      if(mio&&S.ph==='combat'&&c.k==='m')r.push(b('wander','Aggiungi (Mostro Errante)'));
      if(inCampo(n)){var why=!mio?'Si mette in campo solo nel tuo turno':scontro?'Non durante uno scontro':limite(me,n);r.push(b('equip',c.k==='o'?'Equipaggia':'Metti in campo',1,why));note=why;if(c.k==='o'&&mio&&!scontro)r.push(b('carry','Porta senza equipaggiare'))}
      if(c.k==='c'&&altri)r.push('<button class="pri" data-a="ov" data-v="curse:'+n+'">Lancia su…</button>');
      if(c.k!=='m'&&c.k!=='c'&&!inCampo(n))r.push(b('use',S.ph==='combat'?'Gioca nello scontro':'Gioca la carta',1));
      if(inCampo(n)&&c.k==='o'&&S.ph==='combat')r.push(b('use','Usa nello scontro'));
      if(mio&&S.ph==='end'&&me.hand.length>5)r.push(b('charity','Carità',1));
      if(S.ph==='bad'&&altri)r.push('<button data-a="ov" data-v="give:'+n+'">Passa a…</button>');
      r.push(b('disc','Scarta'));
    }else if(f==='play'){
      if(me.off.indexOf(n)>=0){var w=!mio?'Solo nel tuo turno':scontro?'Non durante uno scontro':limite(me,n);r.push(b('equip','Equipaggia',1,w));note=w}
      else if(c.k==='o')r.push(b('stash','Metti da parte'));
      if(altri&&!inCampo(n)===false&&(c.k==='o'||isAnello(n)))r.push('<button data-a="ov" data-v="give:'+n+'">Regala a…</button>');
      r.push(b('use','Usa / gioca sul tavolo'));r.push(b('disc','Scarta'));
    }else if(f==='table'){
      if(c.k!=='m'){r.push(b('tdisc','Effetto applicato: scarta',1));r.push(b('take','Riprendi in mano'))}
    }else if(f.indexOf('bot:')===0)r.push('<button class="pri" data-a="bdisc" data-to="'+f.slice(4)+'" data-c="'+n+'">Fagliela scartare</button>');
    else if(f==='disc')r.push(b('pick','Recupera (effetto di una carta)'));
    if(note)h+='<p class="hint mid">'+note+'</p>';
    for(var i=0;i<r.length;i+=2)h+='<div class="row">'+r[i]+(r[i+1]||'')+'</div>';
  }else if(o.k==='give'||o.k==='curse'){
    var self=o.k==='curse';
    h='<h2>'+(self?'Maledici chi?':'A chi?')+'</h2>'+S.players.filter(function(p){return self||p.id!==ID}).map(function(p){return '<button class="btn o" data-a="'+o.k+'" data-to="'+p.id+'" data-c="'+o.c+'">'+esc(p.id===ID?'Me stesso':p.name)+'</button>'}).join('');
  }else if(o.k==='pl'){
    var p=find(o.id);if(!p){U.ov=null;return''}
    h='<h2>'+esc(p.name)+'</h2><p class="sub">Livello '+p.lv+' · forza '+total(p)+' · '+p.hand.length+' carte in mano</p><div class="grid">'+(p.play.length?p.play.map(function(n){return card(n,p.id===ID?'play':p.bot?'bot:'+p.id:'other',p.off.indexOf(n)>=0?'riposto':'',p.off.indexOf(n)>=0)}).join(''):'<div class="empty">Niente in campo.</div>')+'</div>';
    if(p.bot)h+='<p class="hint">Se una tua carta lo colpisce: cambia il suo livello, o tocca una sua carta per fargliela scartare.</p><div class="row"><button data-a="blv" data-to="'+p.id+'" data-d="-1">− livello</button><button data-a="blv" data-to="'+p.id+'" data-d="1">+ livello</button></div>';
  }else if(o.k==='fx'){
    h='<h2>Effetti delle carte</h2><p class="sub">Da usare solo quando una carta te lo dice</p><button class="btn o" data-a="draw" data-d="p">Pesca una Porta ('+S.deck.p.length+')</button><button class="btn o" data-a="draw" data-d="t">Pesca un Tesoro ('+S.deck.t.length+')</button>';
    ['p','t'].forEach(function(d){h+='<h2 style="margin-top:14px">Scarti '+(d==='p'?'Porte':'Tesori')+'</h2><div class="grid">'+(S.disc[d].length?S.disc[d].slice().reverse().map(function(n){return card(n,'disc')}).join(''):'<div class="empty">Vuoto.</div>')+'</div>'});
  }else if(o.k==='log'){h='<h2>Registro</h2><div class="log">'+S.log.map(function(t){return'<div>'+esc(t)+'</div>'}).join('')+'</div>'}
  return '<div class="ov"><div>'+h+'<div class="row"><button data-a="close">Chiudi</button></div></div></div>';
}
function render(){
  var sc=[].map.call(document.querySelectorAll('.cards,.pls'),function(e){return e.scrollLeft});
  var ov=document.querySelector('.ov'),oy=ov?ov.scrollTop:0;
  if(S&&S.on&&U.scr==='wait')U.scr='game';
  app.innerHTML=U.scr==='game'&&S&&find(ID)?game():U.scr==='wait'?wait():U.scr==='solo'?vSolo():U.scr==='join'?vJoin():U.scr==='rules'?vRules():home();
  if(S&&S.no&&S.no.id===ID&&S.no.n!==noSeen){toast(S.no.t);noSeen=S.no.n}
  document.querySelectorAll('.cards,.pls').forEach(function(e,i){if(sc[i])e.scrollLeft=sc[i]});
  ov=document.querySelector('.ov');if(ov)ov.scrollTop=oy;
  if(S&&S.dice&&S.dice.n!==diceSeen){if(diceSeen||S.dice.n===1)toast('🎲 '+S.dice.t);diceSeen=S.dice.n}
}
app.addEventListener('input',function(e){
  if(e.target.id==='nm'){NAME=e.target.value.trim().slice(0,12);ls('gdp_name',NAME)}
  if(e.target.id==='cd')U.typed=e.target.value;
});
app.addEventListener('click',function(e){
  var b=e.target.closest('[data-a]');if(!b)return;
  var a=b.dataset.a,c=+b.dataset.c,d=+b.dataset.d;
  switch(a){
    case 'hub':location.href='../';return;
    case 'new':hostOpen();return;
    case 'resume':try{hostOpen(JSON.parse(ls('gdp_mcb_host')))}catch(x){}return;
    case 'join':guestJoin(U.typed);return;
    case 'quit':
      if(host){if(!confirm(S&&S.on?'Esci dalla partita? Potrai riprenderla.':'Chiudere la stanza?'))return;if(!S.on&&net)net.emit('state',{code:code,closed:true})}
      else if(S&&S.on&&!confirm('Uscire dalla partita?'))return;
      leave();return;
    case 'start':send({t:'start'});return;
    case 'solo':soloOpen(U.bots);return;
    case 'solonew':if(!NAME){U.err='Scrivi il tuo nome';break}U.err='';U.scr='solo';break;
    case 'nb':U.bots=Math.max(1,Math.min(7,U.bots+d));break;
    case 'scr':U.err='';U.scr=b.dataset.v;break;
    case 'home':U.err='';U.scr='home';break;
    case 'copy':try{navigator.clipboard.writeText(code).then(function(){toast('Codice copiato')},function(){toast(code)})}catch(x){toast(code)}return;
    case 'accept':case 'askbot':send({t:a,to:b.dataset.to});return;
    case 'winkeep':send({t:'win',keep:1});return;
    case 'curse':U.ov=null;send({t:'curse',c:c,to:b.dataset.to});break;
    case 'draw':U.ov=null;send({t:'draw',d:b.dataset.d});toast('Carta pescata: è nella tua mano');break;
    case 'soloresume':try{soloOpen(0,JSON.parse(ls('gdp_mcb_solo')))}catch(x){}return;
    case 'addbot':addBot();publish();return;
    case 'rmbot':S.players=S.players.filter(function(p){return !(p.bot&&p.id===b.dataset.id)});publish();return;
    case 'blv':send({t:'blv',to:b.dataset.to,d:d});return;
    case 'bdisc':U.ov=null;send({t:'bdisc',to:b.dataset.to,c:c});break;
    case 'again':if(confirm('Ricominciare con le carte rimescolate?'))send({t:'again'});return;
    case 'card':
      if(U.sell&&!U.ov&&(b.dataset.f==='hand'||b.dataset.f==='play')){if(CARDS[c].g){var i=U.sell.indexOf(c);if(i<0)U.sell.push(c);else U.sell.splice(i,1)}else toast('Questa carta non ha un valore in oro')}
      else U.ov={k:'card',c:c,f:b.dataset.f};
      break;
    case 'ov':var v=b.dataset.v.split(':');U.ov={k:v[0],id:v[1],c:+v[1]};break;
    case 'close':U.ov=null;break;
    case 'do':if(b.dataset.t==='disc'&&!confirm('Scartare questa carta?'))return;U.ov=null;send({t:b.dataset.t,c:c});break;
    case 'give':U.ov=null;send({t:'give',c:c,to:b.dataset.to});break;
    case 'sell':U.sell=[];break;
    case 'sellx':U.sell=null;break;
    case 'sellok':var l=U.sell;U.sell=null;send({t:'sell',list:l});break;
    case 'lv':case 'mod':case 'mm':case 'pm':case 'fm':send({t:a,d:d});return;
    default:send({t:a});return;
  }
  render();
});
(function(){var c=new URLSearchParams(location.search).get('code');if(c){U.typed=c.toUpperCase();render();if(NAME)guestJoin(c)}else render()})();
