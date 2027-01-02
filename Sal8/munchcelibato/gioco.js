/* Munchkin Celibato: tavolo virtuale. Chi crea la stanza tiene lo stato, gli altri mandano le mosse. */
var SB_URL='https://mzzglpuptusvonmksshb.supabase.co',SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im16emdscHVwdHVzdm9ubWtzc2hiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyODA4MDEsImV4cCI6MjExMjg1NjgwMX0._FOWspwO0BVPMTHyOkz7bNmMZtUmKlRUxVw0ZRCgoP0';
var OWN_HASH='c943224bc5b42fc6c26d2790aed1fa05168b8bb6ece678f48321748b7d25cd4d';
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch(e){return null}}
var OWN=ls('gdp_own')===OWN_HASH;
var ID=ss('gdp_mcb_id')||Math.random().toString(36).slice(2,9);ss('gdp_mcb_id',ID);
var NAME=(ls('gdp_name')||'').slice(0,12);
var app=document.getElementById('app');
var U={scr:'home',err:'',ov:null,sell:null,typed:''};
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
  if(S.bot&&S.bot.s==='combat'&&monsters().length)return; /* aspetta "Continua" */
  botT=setTimeout(function(){botT=null;if(host&&S&&S.on&&!S.win&&cur().bot){botStep();publish()}},window.BOT_MS||1500);
}
/* mette in campo l’equipaggiamento migliore che ci sta, una classe e una razza */
function botEquip(p){
  var slotOf=function(c){return CARDS[c].s};
  p.hand.filter(function(c){return CARDS[c].k==='o'&&CARDS[c].b>0}).sort(function(a,b){return CARDS[b].b-CARDS[a].b}).forEach(function(c){
    var s0=slotOf(c),same=p.play.filter(function(x){return CARDS[x].k==='o'&&slotOf(x)===s0});
    if(GRANDI.indexOf(c)>=0&&p.play.some(function(x){return GRANDI.indexOf(x)>=0}))return;
    if(s0==='M'){var usate=same.reduce(function(n,x){return n+(DUE_MANI.indexOf(x)>=0?2:1)},0);if(usate+(DUE_MANI.indexOf(c)>=0?2:1)>2)return}
    else if(s0!=='O'&&same.length)return;
    pull(p,c);p.play.push(c);log(p.name+' equipaggia un oggetto (+'+CARDS[c].b+')');
  });
  [[68,75,'classe'],[76,83,'razza']].forEach(function(g){
    var dentro=function(x){return x>=g[0]&&x<=g[1]};
    if(p.play.some(dentro))return;var c=p.hand.find(dentro);
    if(c){pull(p,c);p.play.push(c);log(p.name+' gioca una '+g[2])}
  });
  var vendi=p.hand.filter(function(c){return CARDS[c].g>0}),oro=vendi.reduce(function(t,c){return t+CARDS[c].g},0),lv=Math.min(Math.floor(oro/1000),9-p.lv);
  if(lv>0){vendi.forEach(function(c){pull(p,c);S.disc[CARDS[c].d].push(c)});p.lv+=lv;log(p.name+' vende oggetti: +'+lv+' livelli')}
}
function botStep(){
  var p=cur(),st=S.bot&&S.bot.id===p.id?S.bot.s:'start';
  if(st==='start'){
    clearTable();botEquip(p);
    var c=draw('p');if(!c){S.bot={id:p.id,s:'end'};return}
    var k=CARDS[c].k;
    if(k==='m'){S.table.push({c:c,by:p.id});log(p.name+' apre la porta: un mostro!');S.bot={id:p.id,s:'combat'};return}
    if(k==='c'){S.table.push({c:c,by:p.id});level(p,-1);log(p.name+' becca una maledizione: ora è al livello '+p.lv);S.bot={id:p.id,s:'end'};return}
    p.hand.push(c);log(p.name+' apre la porta e prende la carta');
    var m=p.hand.filter(function(x){return CARDS[x].k==='m'&&CARDS[x].l<total(p)}).sort(function(a,b){return CARDS[b].t-CARDS[a].t})[0];
    if(m){pull(p,m);S.table.push({c:m,by:p.id});log(p.name+' va in cerca di guai');S.bot={id:p.id,s:'combat'};return}
    var d=draw('p');if(d)p.hand.push(d);S.bot={id:p.id,s:'end'};return;
  }
  if(st==='combat'){S.bot={id:p.id,s:'end'};return} /* il mostro è stato tolto dal tavolo a mano */
  botEquip(p);
  while(p.hand.length>5){var x=p.hand.shift();S.disc[CARDS[x].d].push(x)}
  clearTable();S.bot=null;passa();
}
function passa(){S.turn=(S.turn+1)%S.players.length;S.bot=null;log('Tocca a '+cur().name)}
function forzaMostri(){return monsters().reduce(function(t,x){return t+CARDS[x.c].l},0)+S.mm}
function forzaGiocatore(){var h=S.help&&find(S.help);return total(cur())+(h?total(h):0)+S.pm}
function vittoria(){
  var ms=monsters(),w=cur(),up=0,tr=0;ms.forEach(function(x){up+=CARDS[x.c].u;tr+=CARDS[x.c].t});
  for(var k=0;k<up;k++)level(w,1);
  for(k=0;k<tr;k++){var t=draw('t');if(t)w.hand.push(t)}
  log(w.name+' vince: +'+up+' livelli, '+tr+' tesori');clearTable();
}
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
  clearInterval(timer);clearTimeout(botT);botT=null;if(net)net.close();net=null;S=null;host=false;U={scr:'home',err:msg||'',ov:null,sell:null,typed:''};
  try{history.replaceState(null,'',location.pathname)}catch(e){}render();
}

/* ---------- regole del tavolo (solo chi ospita) ---------- */
function seat(id,name){return{id:id,name:name,lv:1,mod:0,hand:[],play:[]}}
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
  S.players.forEach(function(p){p.lv=1;p.mod=0;p.hand=[];p.play=[];deal(p)});
  S.table=[];S.turn=0;S.bot=null;S.mm=S.pm=0;S.help=null;S.win=null;S.log=[];S.on=true;log('Partita iniziata');
}
/* toglie la carta da mano, campo o tavolo di chi agisce */
function pull(p,c){
  var i=p.hand.indexOf(c);if(i>=0){p.hand.splice(i,1);return true}
  i=p.play.indexOf(c);if(i>=0){p.play.splice(i,1);return true}
  i=S.table.findIndex(function(x){return x.c===c});if(i>=0){S.table.splice(i,1);return true}
  return false;
}
function clearTable(){S.table.forEach(function(x){S.disc[CARDS[x.c].d].push(x.c)});S.table=[];S.mm=S.pm=0;S.help=null}
function total(p){return p.lv+p.mod+p.play.reduce(function(s,c){return s+(CARDS[c].b||0)},0)}
function monsters(){return S.table.filter(function(x){return CARDS[x.c].k==='m'})}
function level(p,d){p.lv=Math.max(1,Math.min(10,p.lv+d));if(p.lv>=10&&!S.win){S.win=p.name;log(p.name+' arriva al livello 10!')}}
function act(id,a){
  var p=find(id);if(!p||!a)return;
  if(a.t==='start'){if(id===S.players[0].id||host){start();U.scr='game'}return publish()}
  if(!S.on)return;
  var c=a.c,n=p.name;
  switch(a.t){
    case 'draw':c=draw(a.d);if(c){p.hand.push(c);log(n+' pesca '+(a.d==='p'?'una Porta':'un Tesoro'))}break;
    case 'open':c=draw('p');if(c){S.table.push({c:c,by:id});log(n+' apre la porta')}break;
    case 'play':if(pull(p,c)){p.play.push(c);log(n+' mette una carta in campo')}break;
    case 'table':if(pull(p,c)){S.table.push({c:c,by:id});log(n+' gioca una carta sul tavolo')}break;
    case 'disc':if(pull(p,c)){S.disc[CARDS[c].d].push(c);log(n+' scarta una carta')}break;
    case 'take':if(pull(p,c)){p.hand.push(c);log(n+' prende in mano una carta')}break;
    case 'give':var q=find(a.to);if(q&&q!==p&&pull(p,c)){q.hand.push(c);log(n+' passa una carta a '+q.name)}break;
    case 'pick':var d=CARDS[c]&&CARDS[c].d,i=d?S.disc[d].indexOf(c):-1;if(i>=0){S.disc[d].splice(i,1);p.hand.push(c);log(n+' recupera una carta dagli scarti')}break;
    case 'lv':level(p,a.d>0?1:-1);log(n+' è al livello '+p.lv);break;
    case 'mod':p.mod+=a.d>0?1:-1;break;
    case 'mm':S.mm+=a.d>0?1:-1;break;
    case 'pm':S.pm+=a.d>0?1:-1;break;
    case 'help':S.help=S.help===id?null:id;if(S.players[S.turn].id===id)S.help=null;log(S.help===id?n+' aiuta':n+' non aiuta più');break;
    case 'win':if(!monsters().length)break;vittoria();if(cur().bot)S.bot={id:cur().id,s:'end'};break;
    case 'go':
      var b=cur();if(!b.bot||!S.bot||S.bot.s!=='combat'||!monsters().length)break;
      if(forzaGiocatore()>forzaMostri())vittoria();
      else{var dado=1+(Math.random()*6|0);if(dado>=5){log(b.name+' fugge (dado '+dado+')');clearTable()}else{level(b,-1);log(b.name+' non riesce a fuggire (dado '+dado+'): scende al livello '+b.lv);clearTable()}}
      S.bot={id:b.id,s:'end'};break;
    case 'blv':var t1=find(a.to);if(t1&&t1.bot){level(t1,a.d>0?1:-1);log(n+' porta '+t1.name+' al livello '+t1.lv)}break;
    case 'bdisc':var t2=find(a.to);if(t2&&t2.bot&&pull(t2,c)){S.disc[CARDS[c].d].push(c);log(n+' fa scartare una carta a '+t2.name)}break;
    case 'clear':if(S.table.length){log(n+' pulisce il tavolo');clearTable()}break;
    case 'sell':
      var list=(a.list||[]).filter(function(x){return CARDS[x]&&CARDS[x].g&&(p.hand.indexOf(x)>=0||p.play.indexOf(x)>=0)});
      var gold=list.reduce(function(s,x){return s+CARDS[x].g},0),lv=Math.min(Math.floor(gold/1000),9-p.lv);
      if(lv<1)break;
      list.forEach(function(x){pull(p,x);S.disc[CARDS[x].d].push(x)});p.lv+=lv;log(n+' vende per '+gold+' pezzi d’oro: +'+lv+' livelli');break;
    case 'dice':log(n+' tira il dado: '+(1+(Math.random()*6|0)));S.dice={n:(S.dice?S.dice.n:0)+1,t:S.log[0]};break;
    case 'next':if(cur()!==p)break;clearTable();passa();break;
    case 'again':start();break;
    default:return;
  }
  publish();
}
function send(a){if(host)act(ID,a);else if(net)net.emit('act',{id:ID,a:a})}

/* ---------- schermate ---------- */
var diceSeen=0;
function card(n,from,extra){
  return '<button class="cd'+(U.sell&&U.sell.indexOf(n)>=0?' sel':'')+'" data-a="card" data-c="'+n+'" data-f="'+from+'"><img src="'+img(n)+'" alt="carta '+n+'" loading="lazy">'+(extra?'<small>'+esc(extra)+'</small>':'')+'</button>';
}
function step(a){return '<div class="st"><button data-a="'+a+'" data-d="-1">−</button><button data-a="'+a+'" data-d="1">+</button></div>'}
function nameInput(){return '<input id="nm" maxlength="12" placeholder="Come ti chiami?" value="'+esc(NAME)+'">'}
function home(){
  var saved=null;try{saved=JSON.parse(ls('gdp_mcb_host'))}catch(e){}
  var h='<div class="top"><button data-a="hub">←</button><b></b></div><h1>Munchkin Celibato</h1><p>Il vostro mazzo: 109 Porte e 80 Tesori. Ognuno dal suo telefono.</p>'+(U.err?'<div class="err">'+esc(U.err)+'</div>':'')+nameInput();
  if(OWN)h+='<button class="big pri" data-a="new">Crea una stanza</button>'+(saved&&saved.S&&saved.S.on?'<button class="big" data-a="resume">Riprendi la partita '+esc(saved.code)+'</button>':'');
  if(OWN){
    var solo=null;try{solo=JSON.parse(ls('gdp_mcb_solo'))}catch(e){}
    h+='<div class="box"><h3><span>Da solo contro i bot</span></h3><div class="row" style="margin:0">'+[1,2,3].map(function(n){return '<button data-a="solo" data-n="'+n+'">'+n+' bot</button>'}).join('')+'</div>'+(solo&&solo.S&&solo.S.on&&!solo.S.win?'<div class="row"><button data-a="soloresume">Riprendi la partita contro i bot</button></div>':'')+'</div>';
  }
  h+='<input id="cd" maxlength="4" placeholder="Codice stanza" autocapitalize="characters" autocomplete="off" value="'+esc(U.typed)+'"><button class="big'+(OWN?'':' pri')+'" data-a="join">Entra</button>';
  return h;
}
function wait(){
  var h='<div class="top"><button data-a="quit">←</button><b>Stanza</b></div><div class="code">'+esc(code)+'</div>';
  if(!S)return h+'<p style="text-align:center">Mi collego…</p>';
  h+='<p style="text-align:center">Gli amici aprono Sal8 e scrivono questo codice.</p>';
  S.players.forEach(function(p){h+='<div class="seat">'+esc(p.name)+(p.id===ID?' (tu)':'')+(p.bot&&host?'<button style="float:right;padding:2px 10px" data-a="rmbot" data-id="'+p.id+'">Togli</button>':'')+'</div>'});
  if(host&&S.players.length<8)h+='<button class="big" data-a="addbot">Aggiungi un bot</button>';
  if(host)h+='<button class="big pri" data-a="start">Inizia la partita</button>'+(net&&net.kind==='local'?'<div class="err">Senza connessione: la stanza funziona solo su questo telefono.</div>':'');
  else h+='<p style="text-align:center">Aspetta che inizi la partita.</p>';
  return h;
}
function game(){
  var me=find(ID),cur=S.players[S.turn],mine=cur===me;
  var h='<div class="top"><button data-a="quit">←</button><b>'+esc(mine?'Tocca a te':'Turno di '+cur.name)+'</b><button data-a="ov" data-v="disc">Scarti</button><button data-a="ov" data-v="log">Registro</button></div>';
  if(S.win)h+='<div class="winb">🏆 Vince '+esc(S.win)+'!'+(host?'<div class="row"><button data-a="again">Nuova partita</button></div>':'')+'</div>';
  h+='<div class="pls">'+S.players.map(function(p){return '<button class="pl'+(p===cur?' turn':'')+'" data-a="ov" data-v="pl:'+p.id+'">'+esc(p.id===ID?'Tu':p.name)+'<small>Liv. '+p.lv+' · forza '+total(p)+'</small><small>'+p.hand.length+' in mano · '+p.play.length+' in campo</small></button>'}).join('')+'</div>';
  h+='<div class="decks"><div class="dk"><img src="c/back_porta.webp" alt=""><div><button class="pri" data-a="open">Apri la porta</button><button data-a="draw" data-d="p">Pesca coperta ('+S.deck.p.length+')</button></div></div>'+
     '<div class="dk"><img src="c/back_tesoro.webp" alt=""><div><button data-a="draw" data-d="t">Pesca tesoro ('+S.deck.t.length+')</button></div></div></div>';
  h+='<div class="box"><h3><span>Tavolo</span></h3><div class="cards">'+(S.table.length?S.table.map(function(x){var q=find(x.by);return card(x.c,'table',q?q.name:'')}).join(''):'<div class="empty">Vuoto. Apri la porta o gioca una carta.</div>')+'</div>';
  var ms=monsters();
  if(ms.length){
    var helper=S.help&&find(S.help),a=total(cur)+(helper?total(helper):0)+S.pm,b=ms.reduce(function(s,x){return s+CARDS[x.c].l},0)+S.mm;
    var up=ms.reduce(function(s,x){return s+CARDS[x.c].u},0),tr=ms.reduce(function(s,x){return s+CARDS[x.c].t},0);
    h+='<div class="vs"><div class="'+(a>b?'win':'lose')+'"><small>'+esc(cur.name+(helper?' + '+helper.name:''))+'</small><b id="vsA">'+a+'</b>'+step('pm')+'</div><span>contro</span><div><small>Mostri</small><b id="vsB">'+b+'</b>'+step('mm')+'</div></div>';
    h+='<div class="row">'+(mine?'':'<button data-a="help">'+(S.help===ID?'Smetti di aiutare':'Aiuta')+'</button>')+(cur.bot?'<button class="pri" data-a="go">Continua</button></div><p style="margin:8px 0 0;font-size:13px">Prima di continuare puoi giocare carte o cambiare le forze con − e +.</p>':'<button class="pri" data-a="win">Vinto: +'+up+' liv, '+tr+(tr===1?' tesoro':' tesori')+'</button><button data-a="clear">Fuggito</button></div>');
  }else if(S.table.length)h+='<div class="row"><button data-a="clear">Scarta tutto il tavolo</button></div>';
  h+='</div><div class="box"><div class="me"><div><small>Livello</small><b id="myLv">'+me.lv+'</b>'+step('lv')+'</div><div><small>Forza totale</small><b id="myTot">'+total(me)+'</b><small>livello + oggetti + extra</small></div><div><small>Extra</small><b>'+(me.mod>0?'+':'')+me.mod+'</b>'+step('mod')+'</div></div>';
  h+='<h3><span>In campo</span></h3><div class="cards" id="myPlay">'+(me.play.length?me.play.map(function(c){return card(c,'play')}).join(''):'<div class="empty">Niente equipaggiato.</div>')+'</div>';
  h+='<h3 style="margin-top:10px"><span>La tua mano</span><span>'+me.hand.length+'</span></h3><div class="cards" id="myHand">'+(me.hand.length?me.hand.map(function(c){return card(c,'hand')}).join(''):'<div class="empty">Nessuna carta.</div>')+'</div>';
  if(U.sell){
    var gold=U.sell.reduce(function(s,c){return s+(CARDS[c].g||0)},0),lv=Math.max(0,Math.min(Math.floor(gold/1000),9-me.lv));
    h+='<p style="margin:8px 0 0">Tocca gli oggetti da vendere: '+gold+' pezzi d’oro.</p><div class="row"><button data-a="sellx">Annulla</button><button class="pri" data-a="sellok"'+(lv?'':' disabled')+'>Vendi: +'+lv+' liv</button></div>';
  }else h+='<div class="row"><button data-a="dice">🎲 Dado</button><button data-a="sell">Vendi</button>'+(mine?'<button class="pri" data-a="next">Passa il turno</button>':'')+'</div>';
  return h+'</div>'+overlay();
}
function overlay(){
  var o=U.ov;if(!o)return'';
  var me=find(ID),h='';
  if(o.k==='card'){
    var n=o.c,c=CARDS[n],f=o.f;
    var there=f==='hand'?me.hand.indexOf(n)>=0:f==='play'?me.play.indexOf(n)>=0:f==='table'?S.table.some(function(x){return x.c===n}):true;
    if(!there){U.ov=null;return''}
    h='<img class="full" src="'+img(n)+'" alt="carta '+n+'">';
    var b=function(a,t,pri){return '<button class="'+(pri?'pri':'')+'" data-a="do" data-t="'+a+'" data-c="'+n+'">'+t+'</button>'};
    if(f==='hand')h+='<div class="row">'+b('play','Metti in campo',1)+b('table','Gioca sul tavolo')+'</div><div class="row">'+b('disc','Scarta')+(S.players.length>1?'<button data-a="ov" data-v="give:'+n+'">Passa a…</button>':'')+'</div>';
    else if(f==='play')h+='<div class="row">'+b('take','Riprendi in mano')+b('table','Gioca sul tavolo')+b('disc','Scarta')+'</div>';
    else if(f==='table')h+='<div class="row">'+b('take','Prendi in mano',1)+b('play',c.k==='m'?'Tienilo con te':'Metti in campo')+b('disc','Scarta')+'</div>';
    else if(f.indexOf('bot:')===0)h+='<div class="row"><button class="pri" data-a="bdisc" data-to="'+f.slice(4)+'" data-c="'+n+'">Fagliela scartare</button></div>';
    else if(f==='disc')h+='<div class="row">'+b('pick','Recupera in mano',1)+'</div>';
  }else if(o.k==='give'){
    h='<h1>Passa a chi?</h1>'+S.players.filter(function(p){return p.id!==ID}).map(function(p){return '<button class="big" data-a="give" data-to="'+p.id+'" data-c="'+o.c+'">'+esc(p.name)+'</button>'}).join('');
  }else if(o.k==='pl'){
    var p=find(o.id);if(!p){U.ov=null;return''}
    h='<h1>'+esc(p.name)+'</h1><p>Livello '+p.lv+' · forza '+total(p)+' · '+p.hand.length+' carte in mano</p><div class="grid">'+(p.play.length?p.play.map(function(c){return card(c,p.id===ID?'play':p.bot?'bot:'+p.id:'other')}).join(''):'<div class="empty">Niente in campo.</div>')+'</div>';
    if(p.bot)h+='<p>Colpiscilo con una maledizione: cambia il suo livello, o tocca una sua carta per fargliela scartare.</p><div class="row"><button data-a="blv" data-to="'+p.id+'" data-d="-1">− livello</button><button data-a="blv" data-to="'+p.id+'" data-d="1">+ livello</button></div>';
  }else if(o.k==='disc'){
    ['p','t'].forEach(function(d){h+='<h1>Scarti '+(d==='p'?'Porte':'Tesori')+'</h1><div class="grid">'+(S.disc[d].length?S.disc[d].slice().reverse().map(function(c){return card(c,'disc')}).join(''):'<div class="empty">Vuoto.</div>')+'</div>'});
  }else if(o.k==='log'){h='<h1>Registro</h1><div class="log">'+S.log.map(function(t){return'<div>'+esc(t)+'</div>'}).join('')+'</div>'}
  return '<div class="ov"><div>'+h+'<div class="row"><button data-a="close">Chiudi</button></div></div></div>';
}
function render(){
  var sc=[].map.call(document.querySelectorAll('.cards,.pls'),function(e){return e.scrollLeft});
  var ov=document.querySelector('.ov'),oy=ov?ov.scrollTop:0;
  if(S&&S.on&&U.scr==='wait')U.scr='game';
  app.innerHTML=U.scr==='game'&&S&&find(ID)?game():U.scr==='wait'?wait():home();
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
    case 'solo':soloOpen(+b.dataset.n);return;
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
    case 'do':U.ov=null;send({t:b.dataset.t,c:c});break;
    case 'give':U.ov=null;send({t:'give',c:c,to:b.dataset.to});break;
    case 'sell':U.sell=[];break;
    case 'sellx':U.sell=null;break;
    case 'sellok':var l=U.sell;U.sell=null;send({t:'sell',list:l});break;
    case 'draw':send({t:'draw',d:b.dataset.d});toast(b.dataset.d==='p'?'Porta pescata: è nella tua mano':'Tesoro pescato: è nella tua mano');return;
    case 'lv':case 'mod':case 'mm':case 'pm':send({t:a,d:d});return;
    case 'clear':if(confirm('Scarto le carte sul tavolo?'))send({t:'clear'});return;
    default:send({t:a});return;
  }
  render();
});
(function(){var c=new URLSearchParams(location.search).get('code');if(c){U.typed=c.toUpperCase();render();if(NAME)guestJoin(c)}else render()})();
