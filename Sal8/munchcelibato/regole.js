/* Munchkin Celibato: regole ed effetti carta per carta. Gira solo sul telefono di chi ospita (e nei test con node). */
var NOMI={1:'Marzullo',2:'Il Basulisco',3:'Young Basulisco',4:'Nedomante N.',5:'Galaidobrugno',6:'La Ex n 1',7:'La Ex n 2',8:'(Whey) Thanos',9:'La Prof di Latino',10:'Pinkzilla',11:'Sich 2.0',12:'Sauron',13:'Metal Fox',14:'Predatovere',15:'Teletubbies Gang',16:'Soldato Ciplote',17:'Xenoprina Ex',18:'Cavaliere Anzaldiano',19:'San Salvario Cerbero',20:'Ex mogli vampiro',21:'Vampirella',22:'Cagna maledetta',23:'Lionless',24:'Giuseppe e Andrea',25:'Ganjalf',26:'Troll',27:'Green Kong',28:'Rocky Balboa',29:'Caressa e Bergomi',30:'Giovanna d’Arco',31:'Giordano Bruno',32:'Vermone di Dune',33:'Daenerys e Drogon',34:'Napoleon',35:'Davy Jones',36:'Trump',37:'Zoccolone',38:'Gundam',39:'GeoTeo',40:'Jannik Sinner',41:'Paziente Zero',42:'Papa Francesco',43:'Lupin 3',44:'Neo',45:'CR7',46:'Chef Cannavacciuolo',47:'Belen',48:'Esorcismo N.',49:'Ultimo CFU',50:'Cock bloccare',51:'Più vino!!',52:'Purché se ne parli',53:'Test di ingresso',54:'Ceretta inguinale',55:'Dissenteria',56:'Rufis',57:'Lock down',58:'Negromoment',59:'Rubare il talento',60:'Cartina corta',61:'Serata devasto',62:'Porco 2',63:'Expelly Armus',64:'Alluvione',65:'Ludoapatia',66:'Zio Kane',67:'Denigrare',68:'Influencer',69:'Influencer',70:'Avvocato',71:'Avvocato',72:'Commercialista',73:'Commercialista',74:'Ministro',75:'Ministro',76:'Licantropo lunatico',77:'Licantropo lunatico',78:'Vampiro Emo',79:'Vampiro Emo',80:'Rettiliano Amish',81:'Rettiliano Amish',82:'GPT Cyborg',83:'GPT Cyborg',84:'Super Munchkin',85:'Super Munchkin',86:'Compleanno buono',87:'Compleanno demoniaco',88:'Consiglio dei Giovanieee',89:'Laud Machine',90:'Insuperabili',91:'Giro degli stadi',92:'Uno contro tutti',93:'Chat Cipit',94:'Upsage',95:'Credo nel cuore delle carte',96:'Karaoke',97:'Digievolve',98:'Sambuco nero',99:'Ambasciatori',100:'Fantacalcio',101:'Mostro errante',102:'Mostro errante',103:'Mezzo sangue',104:'Mezzo sangue',105:'Hand-Giobs',106:'Guanto dell’Infinito',107:'Frusta',108:'Versione di Latino',109:'Randello per Ex',110:'Cappello Bianco Nero',111:'Manto Rosso Nero',112:'Stivali Nero Azzurri',113:'Racchetta',114:'Pugno Rompi Posaceneri',115:'Mantello Antisgamo',116:'Scarpette da calcio',117:'Scarpette da calcio (piastra)',118:'Fucile da Paintball',119:'Martello di Thor',120:'Spada laser',121:'Katana di Gemon',122:'Sandali di Gemon',123:'Rivoltella di Jigen',124:'Arco di Legolas',125:'Rivelatore Sayan',126:'Katana di Gemon (zaino)',127:'Guinzaglio Anzaldiano',128:'Gemma 4 Tiara dell’Anima',129:'Gemma 6 ExRealitybur',130:'Criniera alla Prina',131:'Doppia Pagaia',132:'Testa da Giraffa',133:'Armatura dello Zodiaco',134:'Armatura di Diamanti',135:'Armatura dello Specchio',136:'Flebo per serate',137:'Bomba di fumo',138:'Sega da legno',139:'Sgabello',140:'Cartellino Rosso/Giallo',141:'Bacchetta di Sambuco',142:'Orecchie da cane',143:'Autovelox',144:'Scudo di Assenzio',145:'Fulmine di Pegasus',146:'Sayan Super',147:'Seratina al sociale',148:'Grande pesca',149:'Anello di fidanzamento',150:'Anello dell’infamia',151:'Anello dei desideri',152:'Anello dei desideri',153:'Anello dei desideri',154:'Unico Anello',155:'Gemma 1 Spazio',156:'Gemma 2 Tempo',157:'Gemma 3 Mente',158:'Gemma 5 Potere',159:'Hank-Tuah',160:'Pozione nera',161:'Baro!',162:'Baro!',163:'Dado appesantito',164:'Dado appesantito',165:'El Diablo 666',166:'Pizza Kebab',167:'Maschera da giullare',168:'Mangiaaa!',169:'Pirati siamo noi',170:'Occhiali da guerriero',171:'Play rave music',172:'Ferrata time',173:'Cool foto',174:'Aiuta un amico',175:'Avventure insieme',176:'Agricoltura eroica',177:'Suno song!',178:'Tamango shot',179:'Drago delle sette sfere',180:'Tum tum tum saur',181:'Tartarughe Ninyaaah',182:'Elon Musk',183:'Addio al celibato',184:'Jumanji',185:'Go Kart',186:'Casco NFL',187:'Calcolatrice 7-30',188:'Forza Napoli!',189:'Wakanda forever'};
function nome(c){return NOMI[c]||('carta '+c)}

var MONGO=[13,24,28,29,30,31,34,36,40,42,45,46,47,182];
var NONMORTI=[4,11,12,20,21,42],ANIMALI=[2,3,10,19,22,23,27,32,37],VAMP=[20,21],LUPI=[22],EX=[6,7,17,20],FEMMINE=[6,7,9,13,20,21,22,23,30,33,47];
var GEMME=[128,129,155,156,157,158],ANELLI=[149,150,151,152,153,154,155,156,157,158],GRANDI=[106,109,119,133,134,135,144,185],TECH=[105,118,120,125,143,187];
var SLOT={};
[110,125,127,128,130,132,142,186].forEach(function(c){SLOT[c]='C'});
[111,115,126,133,134,135,136].forEach(function(c){SLOT[c]='A'});
[112,116,122].forEach(function(c){SLOT[c]='S'});
[105,106,107,108,109,113,114,117,118,119,120,121,123,124,129,131,138,139,140,141,143,144,187].forEach(function(c){SLOT[c]='M'});
SLOT[185]='O';
var BASE={105:5,106:3,107:2,108:1,109:4,110:2,111:2,112:2,113:1,114:2,116:1,117:1,118:2,119:4,120:4,121:3,122:1,123:2,124:3,126:1,127:3,129:2,130:2,131:3,132:2,133:3,134:3,136:1,138:2,139:1,140:1,141:2,142:1,143:1,144:3,185:3,186:2,187:3};
var LIVELLO=[168,169,170,171,172,173,174,175,176,177];
var ERRANTE=[101,102],SUPER=[84,85],MEZZO=[103,104];
var PERMANENTI=[48,49,50,51,52,53,55,57,60];

function isClasse(c){return c>=68&&c<=75}
function isRazza(c){return c>=76&&c<=83}
function isOggetto(c){return SLOT[c]!==undefined}
function isAnello(c){return ANELLI.indexOf(c)>=0}
function inCampo(c){return isOggetto(c)||isAnello(c)&&c!==154&&c!==149&&!(c>=151&&c<=153)||isClasse(c)||isRazza(c)||SUPER.indexOf(c)>=0||MEZZO.indexOf(c)>=0}
function has(a,c){return a.indexOf(c)>=0}
function dado(){return 1+(Math.random()*6|0)}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a}

var S=null;
function seat(id,name){return{id:id,name:name,sex:'m',lv:1,mod:0,hand:[],play:[],off:[],dead:0,died:0,curse:[],until:{},skip:0,tog:{},on:{},cheat:[],x:{},used:{}}}
function find(id){return S.players.find(function(p){return p.id===id})}
function cur(){return S.players[S.turn]}
function log(t){S.log.unshift(t);if(S.log.length>80)S.log.pop()}
function draw(d){
  if(!S.deck[d].length){if(!S.disc[d].length)return null;S.deck[d]=shuffle(S.disc[d]);S.disc[d]=[];log('Mazzo rimescolato')}
  return S.deck[d].pop();
}
function scarto(c){S.disc[CARDS[c].d].push(c)}
function pesca(p,d,n){for(var i=0;i<n;i++){var c=draw(d);if(c)p.hand.push(c)}}
function deal(p,n){pesca(p,'p',n||4);pesca(p,'t',n||4)}
function altri(p){return S.players.filter(function(q){return q!==p&&!q.dead})}
function vicino(p,d){var n=S.players.length;return S.players[(S.players.indexOf(p)+d+n)%n]}

/* ---------- classe, razza e caratteristiche ---------- */
function gear(p){var k=S.council&&S.council!==p.id?find(S.council):null;return k||p}
function attive(p){var g=gear(p);return g.play.filter(function(c){return g.off.indexOf(c)<0})}
function classi(p){return attive(p).filter(isClasse)}
function razze(p){return attive(p).filter(isRazza)}
function ha(p,c){return has(attive(p),c)}
function cl(p,a,b){return ha(p,a)||ha(p,b)}
function infl(p){return cl(p,68,69)}
function avv(p){return cl(p,70,71)}
function comm(p){return cl(p,72,73)}
function mini(p){return cl(p,74,75)}
function lican(p){return cl(p,76,77)}
function vamp(p){return cl(p,78,79)}
function rett(p){return cl(p,80,81)}
function cyb(p){return cl(p,82,83)}
function superM(p){return ha(p,84)||ha(p,85)}
function mezzo(p){return ha(p,103)||ha(p,104)}
/* Super Munchkin / Mezzo sangue con una sola classe o razza: niente svantaggi, i mostri perdono il bonus */
function puroC(p){return superM(p)&&classi(p).length===1}
function puroR(p){return mezzo(p)&&razze(p).length===1}
function umano(p){return !razze(p).length}
function mongo(p){return attive(p).find(function(c){return has(MONGO,c)})}
function maled(p,c){return has(gear(p).curse,c)}

/* ---------- oggetti e limiti ---------- */
function mani(p,c){
  if(SLOT[c]!=='M')return 0;
  if(has([109,124,131],c))return 2;
  if(c===119)return avv(p)?1:2;
  if(c===138)return ha(p,105)?1:2;
  if((c===105||c===113||c===129)&&p.tog['two'+c])return 2;
  return 1;
}
function maniUsate(p,senza){return attive(p).filter(function(x){return x!==senza}).reduce(function(t,x){return t+mani(p,x)},0)}
function limite(p,c){var k=S.council;S.council=null;var r=limiteProprio(p,c);S.council=k;return r}
function limiteProprio(p,c){
  var on=attive(p).filter(function(x){return x!==c});
  if(has(p.cheat,c))return'';
  if(isClasse(c)){var n=on.filter(isClasse).length;return n>=(superM(p)?2:1)?'Hai già una Classe: prima scartala':''}
  if(isRazza(c)){var m=on.filter(isRazza).length;return m>=(mezzo(p)?2:1)?'Hai già una Razza: prima scartala':''}
  if(has(SUPER,c))return on.some(isClasse)?'':'Serve prima una Classe';
  if(has(MEZZO,c))return on.some(isRazza)?'':'Serve prima una Razza';
  if(c>=155&&c<=158)return on.some(isOggetto)?(c===156&&p.hand.length<(has(p.hand,c)?3:2)?'Devi scartare 2 carte':''):'Va messo su un oggetto equipaggiato';
  if(!isOggetto(c))return'';
  if(c===117&&rett(p))return'Non utilizzabile da un Rettiliano Amish';
  if(has([119,133,134,135],c)&&p.lv<3)return'Serve il livello 3';
  if(c===120&&!cyb(p)&&!infl(p))return'Solo GPT Cyborg o Influencer';
  if(c===124&&classi(p).length)return'Solo se non hai una Classe';
  if(c===136&&!lican(p))return'Solo un Licantropo';
  if(c===138&&mini(p))return'Non utilizzabile da un Ministro';
  if(c===144&&!umano(p))return'Solo gli umani';
  if(c===187&&!comm(p))return'Solo un Commercialista';
  if((c===128||c===129)&&p.hand.length<(has(p.hand,c)?3:2))return'Devi scartare 2 carte';
  if(has(GRANDI,c)){if(p.nedo)return'Il Nedomante non usa oggetti Grandi';if(on.filter(function(x){return has(GRANDI,x)}).length>=(cyb(p)?2:1))return'Hai già un oggetto Grande'}
  var solo=on.filter(isOggetto),s=SLOT[c];
  var arm=on.find(function(x){return x===133||x===134});
  if(arm&&solo.filter(function(x){return x!==arm}).length>=1)return'Con '+nome(arm)+' puoi avere un solo altro oggetto';
  if(on.indexOf(135)>=0&&(s==='C'||s==='M'||s==='S'))return'Con l’Armatura dello Specchio niente copricapo, armi e calzature';
  if(s==='C'&&ha(p,140))return'Con il Cartellino niente copricapo';
  if(s==='M'&&ha(p,185)&&c!==118)return'Sul Go Kart usi solo il Fucile da Paintball';
  if(s==='M')return maniUsate(p,c)+mani(p,c)>2?'Hai già le mani occupate':'';
  if(s!=='O'&&solo.some(function(x){return SLOT[x]===s&&!has(p.cheat,x)}))return'Hai già '+{C:'un copricapo',A:'un’armatura',S:'delle calzature'}[s];
  return'';
}
function gemmaX(p){return ha(p,106)?2:1}
/* bonus di un oggetto attivo; f = scontro (può mancare) */
function bonusOggetto(p,c,f){
  var b=BASE[c]||0,ms=f?f.mons:[],ids=ms.map(function(m){return m.c});
  var alto=ids.length?Math.max.apply(null,ms.map(function(m){return livelloBase(m)})):0;
  var ex=ids.some(function(x){return has(EX,x)}),nm=ids.some(function(x){return has(NONMORTI,x)}),an=ids.some(function(x){return has(ANIMALI,x)});
  if(c===105&&p.tog.two105)b=10;
  if(c===113&&p.tog.two113)b=2;
  if(c===129&&p.tog.two129)b=4;
  if(c===107&&(nm||an))b*=2;
  if(c===108){if(has(ids,9))b=0;else if(avv(p))b+=3}
  if(c===109&&ex)b*=2;
  if((c===110||c===111||c===112)&&p.tog['fede'+c])b+=1;
  if(c===117&&ha(p,130))b+=2;
  if(c===118){if(ex)b+=1;if(ha(p,132)&&f&&ids.length)b=alto}
  if(c===121&&attive(p).some(function(x){return SLOT[x]==='S'}))b+=1;
  if(c===122&&ha(p,121))b+=1;
  if(c===123&&ids.some(function(x){return has(VAMP,x)||has(LUPI,x)||has(NONMORTI,x)}))b+=3;
  if(c===125&&f&&alto>p.lv)b+=2;
  if(c===126&&ex)b+=1;
  if(c===127&&f&&ids.length&&alto<p.lv)b=-3;
  if(c===128){var v=vicino(p,p.x.lato||1);b=v.hand.length*gemmaX(p)}
  if(c===129)b*=gemmaX(p);
  if(c===130&&(infl(p)||p.tog.birra))b*=2;
  if(c===131&&ids.length>1)b*=2;
  if(c===134)b+=p.x.diam||0;
  if(c===135)b=p.x.specchio||0;
  if(c===138){if(rett(p))b+=1;if(comm(p))b+=1}
  if(c===139&&classi(p).length)b+=1;
  if(c===141&&mini(p))b+=3;
  if(c===142&&(nm||ids.some(function(x){return has(VAMP,x)})))b+=2;
  if(c===143&&cyb(p))b+=3;
  if(c===144&&attive(p).some(function(x){return x!==144&&SLOT[x]==='M'}))b+=2;
  if(c===185&&ha(p,118)&&ha(p,186))b+=3;
  return b;
}
/* forza di un giocatore, con il dettaglio riga per riga */
function forza(p,f){
  var L=[],g=gear(p),ids=f?f.mons.map(function(m){return m.c}):[];
  function add(t,v){if(v)L.push([t,v])}
  add('Livello',has(ids,31)?0:p.lv);
  var soloLv=f&&has(ids,29),noEq=f&&has(ids,180);
  if(!soloLv){
    var items=attive(p).filter(function(c){return isOggetto(c)});
    if(!noEq)items.forEach(function(c){
      if(f&&has(ids,38)&&!has(GRANDI,c))return;
      if(f&&has(ids,40)&&c===113)return;
      var b=bonusOggetto(g,c,f);
      if(cyb(p)&&!puroR(p)&&!has(TECH,c))b-=1;
      if(ha(p,155)&&!noEq)b+=gemmaX(g);
      add(nome(c),b);
      if(f&&f.napoli&&f.napoli===p.id&&SLOT[c]==='M')add(nome(c)+' (Napoli)',b);
    });
    if(ha(p,156))add('Gemma del Tempo',Math.floor(S.disc.p.filter(function(c){return CARDS[c].k==='m'}).length/3)*gemmaX(g));
    if(f&&ha(p,158))add('Gemma del Potere',4*gemmaX(g));
    var m=mongo(p);
    if(m&&!lican(p)&&!(f&&(has(ids,26)||ids.some(function(x){return has(MONGO,x)}))))add('Mongo '+nome(m),CARDS[m].l*(p.x.digi===S.tn?2:1)+(p.x.giraffa?10:0));
    var an=S.players.find(function(q){return q.play.indexOf(149)>=0});if(an&&(an===p||an.x.sposo===p.id))add('Anello di fidanzamento',2);
  }
  if(f){
    if(lican(p)&&p.lv%2===0)add('Licantropo (livello pari)',3);
    if(vamp(p)&&p.tog.zitto)add('Vampiro Emo zitto',2);
    if(cyb(p))add('Cyborg (Ex negli scarti)',S.disc.p.filter(function(c){return has(EX,c)}).length);
    if(avv(p)&&f.mons.some(function(x){return has(FEMMINE,x.c)!==(p.sex==='f')}))add('Avvocato (sesso opposto)',2);
    if(maled(p,48)&&!puroC(p))add('Esorcismo',-2);
    if(maled(p,49))add('Ultimo CFU',-p.hand.length);
    if(maled(p,51))add('Più vino!!',2);
    if(maled(p,52)&&f.mons.some(function(x){return livelloBase(x)<=10}))add('Purché se ne parli',-2);
  }
  add('Correzione',p.mod);
  return {v:L.reduce(function(t,x){return t+x[1]},0),L:L};
}
function total(p){return forza(p,null).v}

/* ---------- mostri ---------- */
function livelloBase(m){
  var l=m.c===1?S.players.reduce(function(t,p){return t+p.lv},0):CARDS[m.c].l;
  return m.x2?l*2:l;
}
function combattenti(){var a=[cur()],h=S.help&&find(S.help);if(h)a.push(h);return a}
function forzaMostro(m,f){
  var F=combattenti(),c=m.c,L=[],w=cur();
  function any(fn){return F.some(fn)}
  function add(t,v){if(!v)return;if(f.x2bonus)v*=2;L.push([t,v])}
  function vsC(fn,t,v){if(F.some(function(p){return fn(p)&&!puroC(p)}))add(t,v)}
  function vsR(fn,t,v){if(F.some(function(p){return fn(p)&&!puroR(p)}))add(t,v)}
  L.push([nome(c)+(m.x2?' (evoluto)':''),livelloBase(m)]);
  if(c===2)vsC(mini,'contro i Ministri',2);
  if(c===4&&any(umano))add('contro gli Umani',1);
  if(c===5)vsR(vamp,'contro i Vampiri',-1);
  if(c===6)vsR(cyb,'contro i Cyborg',2);
  if(c===7)vsC(infl,'contro gli Influencer',2);
  if(c===9&&any(umano))add('contro gli umani',3);
  if(c===10)vsR(cyb,'contro i Cyborg',-2);
  if(c===12){var an=S.players.reduce(function(t,p){return t+p.play.filter(isAnello).length},0);add('anelli sul terreno',2*an)}
  if(c===14){vsR(rett,'contro i Rettiliani',-2);vsC(infl,'contro gli Influencer',-5);add('mostri negli scarti',S.disc.p.filter(function(x){return CARDS[x].k==='m'}).length)}
  if(c===16&&any(function(p){return p.sex==='f'}))add('contro le femmine',2);
  if(c===17){vsR(cyb,'contro i Cyborg',-2);vsC(comm,'contro i Commercialisti',-3)}
  if(c===18)vsR(rett,'contro i Rettiliani',3);
  if(c===20||c===21)vsR(lican,'contro i Licantropi',2);
  if(c===22)vsR(vamp,'contro i Vampiri',2);
  if(c===23&&f.mons.some(function(x){return x!==m&&has(ANIMALI,x.c)}))add('con altri mostri animaleschi',5);
  if(c===25)add('anelli che possiedi',-w.play.concat(w.hand).filter(isAnello).length);
  if(c===27){vsR(rett,'contro i Rettiliani',-2);vsC(function(p){return comm(p)||avv(p)},'contro Commercialisti e Avvocati',2)}
  if(c===30){vsC(mini,'contro i Ministri',2);vsR(function(p){return vamp(p)||lican(p)},'contro Vampiri e Licantropi',2)}
  if(c===32&&f.verme)add('ha mangiato un Mongo',f.verme);
  if(c===34){if(!f.francia)add('senza «Vive la France»',-3);if(S.players.some(function(p){return p.play.indexOf(30)>=0}))add('Giovanna d’Arco è un Mongo',3)}
  if(c===35)add('per ogni giocatore coinvolto',2*F.length);
  if(c===37)vsR(vamp,'contro i Vampiri Emo',3);
  if(c===38){vsR(rett,'contro i Rettiliani',2);vsC(comm,'contro i Commercialisti',-2)}
  if(c===39&&!f.bevuto)add('non hai bevuto',4);
  if(c===40&&any(function(p){return !!mongo(p)}))add('hai un Mongo: raddoppia',livelloBase(m));
  if(c===42&&any(function(p){return !umano(p)}))add('hai una Razza',3);
  if(c===44)vsR(cyb,'contro i Cyborg',-3);
  if(c===45)vsC(infl,'contro gli Influencer',1);
  if(c===47)vsC(avv,'contro gli Avvocati',4);
  if(c===180&&any(function(p){return p.died}))add('contro chi è già morto',10);
  if(c===181)vsC(mini,'contro i Ministri',-2);
  if(c===182){vsR(rett,'contro i Rettiliani',2);vsC(mini,'contro i Ministri',2)}
  if(c===8){if(F.some(function(p){return ha(p,106)}))add('Guanto dell’Infinito',-10);(m.gemme||[]).forEach(function(g){add(nome(g),{128:1,129:2,155:1,156:1,157:3,158:4}[g])})}
  return L;
}
function totali(){
  var f=S.fight;if(!f)return null;
  var F=combattenti(),P=[],M=[];
  F.forEach(function(p){forza(p,f).L.forEach(function(x){var v=x[1];if(f.dbl===p.id)v*=2;P.push([(F.length>1?p.name+': ':'')+x[0]+(f.dbl===p.id?' ×2':''),v])})});
  f.mons.forEach(function(m){M=M.concat(forzaMostro(m,f))});
  var kill=cur().x.k129||0;if(kill&&ha(cur(),129))M.push(['ExRealitybur',-2*kill]);
  var contro=f.plus.filter(function(x){return x.side==='m'&&!has(F.map(function(p){return p.id}),x.by)});
  var capovolgi=f.capovolgi&&contro.length>=2;
  f.plus.forEach(function(x){var s=x.side,v=x.v;if(capovolgi&&contro.indexOf(x)>=0){s='p'}(s==='p'?P:M).push([nome(x.c),v])});
  /* il Tamango shot annulla le altre penalità di quel lato */
  ['p','m'].forEach(function(s){if(f.tamango===s){var A=s==='p'?P:M;for(var i=A.length-1;i>=0;i--)if(A[i][1]<0&&A[i][0]!=='Tamango shot')A.splice(i,1)}});
  if(S.pm)P.push(['Correzione',S.pm]);if(S.mm)M.push(['Correzione',S.mm]);
  function sum(a){return a.reduce(function(t,x){return t+x[1]},0)}
  return {p:sum(P),m:sum(M),P:P,M:M};
}
function premio(){
  var f=S.fight,lv=0,tr=0;f.mons.forEach(function(m){lv+=CARDS[m.c].u;tr+=CARDS[m.c].t});
  lv+=f.extraLv;tr+=f.tre;
  var w=cur();
  if(ha(w,150))tr=Math.max(1,tr-2);
  tr=Math.max(f.mons.some(function(m){return CARDS[m.c].t>0})?1:0,tr);
  if(f.cap){lv=Math.min(lv,1);tr=Math.min(tr,1)}
  if(S.noLv===w.id)lv=0;
  return {lv:lv,tr:tr};
}

/* ---------- livelli ---------- */
function su(p,n,kill){
  if(S.noLv===p.id)return;
  var prima=p.lv;p.lv=Math.max(p.lv,Math.min(kill?10:9,p.lv+n));
  if(cyb(p)&&!puroR(p)&&p.lv>prima&&p.lv<10&&p.hand.length)chiedi({w:p.id,k:'scarta',n:Math.min(p.lv-prima,p.hand.length),t:'Cyborg: sei salito di livello, scarta'});
  if(p.lv>=10&&!S.win){S.win=p.name;log(p.name+' arriva al livello 10!')}
}
function giu(p,n){
  var prima=p.lv;p.lv=Math.max(1,p.lv-n);
  if(p.lv<prima){if(rett(p))pesca(p,'p',1);if(ha(p,134))p.x.diam=(p.x.diam||0)+3}
}

/* ---------- perdere carte ---------- */
function togli(p,c){
  var o=p.off.indexOf(c);if(o>=0)p.off.splice(o,1);
  var i=p.hand.indexOf(c);if(i>=0){p.hand.splice(i,1);return true}
  i=p.play.indexOf(c);if(i>=0){p.play.splice(i,1);
    for(var g in p.on)if(p.on[g]===c){delete p.on[g];if(togli(p,+g))scarto(+g)}
    delete p.on[c];
    var q=p.cheat.indexOf(c);if(q>=0){p.cheat.splice(q,1);var b=p.x['baro'+c];if(b){scarto(b);delete p.x['baro'+c]}}
    if((isClasse(c)||has(SUPER,c))&&!p.play.some(isClasse))p.play.filter(function(x){return has(SUPER,x)}).forEach(function(x){if(togli(p,x))scarto(x)});
    if((isRazza(c)||has(MEZZO,c))&&!p.play.some(isRazza))p.play.filter(function(x){return has(MEZZO,x)}).forEach(function(x){if(togli(p,x))scarto(x)});
    return true}
  i=S.table.findIndex(function(x){return x.c===c});if(i>=0){S.table.splice(i,1);return true}
  return false;
}
function butta(p,c){if(togli(p,c))scarto(c)}
function oggetti(p){return p.play.filter(function(c){return isOggetto(c)||isAnello(c)})}
function nelloZaino(p){return p.off.slice()}
function perdiDove(p,fn){oggetti(p).filter(fn).forEach(function(c){butta(p,c)})}
function valore(c){return CARDS[c].g||0}
function piuCaro(p,fn){return oggetti(p).filter(fn||function(){return true}).sort(function(a,b){return valore(b)-valore(a)})[0]}
function perdiClasse(p){p.play.filter(function(c){return isClasse(c)||has(SUPER,c)}).forEach(function(c){butta(p,c)});p.nedo=0}
function perdiRazza(p){p.play.filter(function(c){return isRazza(c)||has(MEZZO,c)}).forEach(function(c){butta(p,c)})}

/* ---------- domande ai giocatori (le carte che fanno scegliere) ---------- */
function chiedi(q,davanti){if(davanti)S.q.unshift(q);else S.q.push(q)}
function lista(q){
  var p=find(q.w),from=q.da?find(q.da):p;
  if(q.k==='scarta')return p.hand.slice();
  if(q.k==='perdi'||q.k==='cedi'){var l=oggetti(from);
    if(q.f==='piccoli')l=l.filter(function(c){return !has(GRANDI,c)});
    if(q.f==='grandi')l=l.filter(function(c){return has(GRANDI,c)});
    if(q.f==='max300')l=l.filter(function(c){return valore(c)<=300});
    if(q.f==='equip')l=l.filter(function(c){return p.off.indexOf(c)<0&&isOggetto(c)});
    if(q.f==='zaino')l=l.filter(function(c){return from.off.indexOf(c)>=0});
    if(q.f==='gemma')l=l.filter(function(c){return isAnello(c)||has(GEMME,c)});
    if(q.f==='armi')l=l.filter(function(c){return SLOT[c]==='M'});
    if(q.f==='testapiedi')l=l.filter(function(c){return SLOT[c]==='C'||SLOT[c]==='S'});
    return l}
  if(q.k==='dona')return from.hand.concat(oggetti(from));
  if(q.k==='scarti'){var d=S.disc.p.concat(S.disc.t);if(q.f==='anelli')d=d.filter(isAnello);return d.slice().reverse()}
  if(q.k==='mano')return find(q.da).hand.slice();
  if(q.k==='carte')return q.l.slice();
  return [];
}
/* mette in coda la scelta; se non c'è niente da scegliere la risolve da sola */
function avanza(){
  var guard=0;
  while(S.q.length&&guard++<80){
    var q=S.q[0],p=find(q.w);
    if(!p){S.q.shift();continue}
    if(q.k==='scelta'||q.k==='giocatore'){
      if(q.k==='giocatore'&&!q.chi.filter(function(id){return find(id)}).length){S.q.shift();continue}
      if(p.bot){S.q.shift();esegui(q,[0]);continue}
      break;
    }
    var l=lista(q),n=Math.min(q.n||1,l.length);
    if(!n){S.q.shift();if(q.poi&&q.k!=='carte')fai(q.poi);continue}
    if((q.k==='scarta'||q.k==='perdi'||q.k==='cedi')&&l.length<=n&&!q.libero){S.q.shift();esegui(q,l);continue}
    if(p.bot){S.q.shift();esegui(q,l.slice().sort(function(a,b){return (q.k==='scarti'||q.k==='mano'||q.k==='carte')?valore(b)-valore(a):valore(a)-valore(b)}).slice(0,n));continue}
    break;
  }
}
function rispondi(id,v){
  var q=S.q[0];if(!q||q.w!==id)return;
  if(q.k!=='scelta'&&q.k!=='giocatore'){
    var l=lista(q),n=Math.min(q.n||1,l.length);v=(v||[]).filter(function(c,i,a){return l.indexOf(c)>=0&&a.indexOf(c)===i});
    if(v.length!==n)return;
  }
  S.q.shift();esegui(q,v);avanza();
}
function esegui(q,v){
  var p=find(q.w);
  if(q.k==='scelta'){var o=q.o[v[0]];if(o)fai(o[1]);return}
  if(q.k==='giocatore'){var t=q.chi[v[0]];if(t)fai(q.poi.concat([t]));return}
  v.forEach(function(c){
    if(q.k==='scarta'||q.k==='perdi'){butta(q.da?find(q.da):p,c);log(p.name+' perde '+nome(c))}
    else if(q.k==='cedi'){if(togli(p,c)){var d=find(q.a);if(isOggetto(c)||isAnello(c)){d.play.push(c);d.off.push(c)}else d.hand.push(c);log(p.name+' dà '+nome(c)+' a '+d.name)}}
    else if(q.k==='dona'){var a=find(q.a);if(togli(find(q.da||q.w),c)){a.hand.push(c);log(a.name+' riceve una carta')}}
    else if(q.k==='scarti'){var D=S.disc[CARDS[c].d],i=D.indexOf(c);if(i>=0){D.splice(i,1);p.hand.push(c);log(p.name+' recupera '+nome(c))}}
    else if(q.k==='mano'){var h=find(q.da);if(togli(h,c)){p.hand.push(c);log(p.name+' prende una carta a '+h.name)}}
    else if(q.k==='carte'){if(q.poi)fai(q.poi.concat([c]))}
  });
  if(q.k!=='carte'&&q.poi)fai(q.poi);
}
/* azioni rimandate, scritte come elenco [nome, argomenti] così restano salvabili */
function fai(a){
  if(!a)return;
  var op=a[0],p=find(a[1]),x=a[2],y=a[3];
  switch(op){
    case 'su':su(p,x,y);break;
    case 'giu':giu(p,x);break;
    case 'pesca':pesca(p,x,y);break;
    case 'muori':muori(p,x);break;
    case 'scarta':chiedi({w:p.id,k:'scarta',n:x,t:'Scarta'},true);break;
    case 'serata':giu(p,1);chiedi({w:p.id,k:'scarta',n:3,t:'Scarta'},true);break;
    case 'perdi':chiedi({w:p.id,k:'perdi',n:x,f:y,t:'Scegli cosa perdere'},true);break;
    case 'brutte':brutte(p,x);break;
    case 'vampiro':trova(p,[78,79]);break;
    case 'succhia':if(p.hand.length)butta(p,p.hand[Math.random()*p.hand.length|0]);break;
    case 'anello154':if(x===1)for(var i=0;i<3;i++)chiedi({w:p.id,k:'scarti',f:'anelli',n:1,t:'Recupera un anello'});break;
    case 'corrompi':var v=find(x),m=v&&v.play.find(function(c){return has(MONGO,c)});if(m&&togli(v,m)){scarto(m);log('Il Mongo di '+v.name+' è stato corrotto')}break;
    case 'rumore':var s=Math.min(9,dado()+dado());S.players.forEach(function(q){q.lv=s});log('Laud Machine: tutti al livello '+s);break;
    case 'azzardo':var d=tiro(p);if(d>=4)log(p.name+' vince l’azzardo ('+d+')');else{var k=piuCaro(p);if(k)butta(p,k);log(p.name+' perde l’azzardo ('+d+')')}break;
    case 'mongo':var t=find(x);if(t){togli(p,y);scarto(y)}break;
    case 'ladro':var bl=find(x),pick=oggetti(bl).filter(function(c){return !has(GRANDI,c)});if(pick.length)chiedi({w:p.id,k:'cedi_da',da:bl.id},true);break;
    case 'ruba':var from=find(x);chiedi({w:p.id,k:'carte',n:1,l:oggetti(from).filter(function(c){return !has(GRANDI,c)}),poi:['prendi',p.id,x],t:'Ruba un oggetto piccolo a '+from.name},true);break;
    case 'prendi':var f2=find(x);if(togli(f2,y)){p.play.push(y);p.off.push(y);log(p.name+' ruba '+nome(y)+' a '+f2.name)}break;
    case 'pescamano':var o=find(x);if(o.hand.length){var c=o.hand[Math.random()*o.hand.length|0];togli(o,c);p.hand.push(c);log(p.name+' pesca una carta dalla mano di '+o.name)}break;
    case 'livello_altrui':var g=find(x);if(g.lv>1&&p.lv<9){giu(g,1);su(p,1);log(p.name+' ruba un livello a '+g.name)}break;
    case 'anche':su(find(x),1);break;
    case 'sposa':var sp=find(x);togli(p,149);sp.play.push(149);sp.off.push(149);p.x.sposo=sp.id;sp.x.sposo=p.id;log(p.name+' dà l’anello a '+sp.name);break;
    case 'specchio':var z=find(x);p.x.specchio=Math.max(0,total(z)-z.lv-z.mod);break;
    case 'lato':p.x.lato=x;break;
    case 'spara':var trg=find(x);if(trg){muori(trg);log(trg.name+' muore insieme a '+p.name)}break;
    case 'tieni':tieniMongo();break;
    case 'premia':premia();break;
    case 'dadofortunato':butta(p,y);S.bad=S.bad.filter(function(b){return !(b.id===p.id&&b.c===x)});log(p.name+' gira il dado e scappa');if(!S.bad.length){S.q=S.q.filter(function(q){return q.t!=='Fuga fallita'});fineScontro()};break;
    case 'sacrifica':var mg=p.play.find(function(c){return has(MONGO,c)});if(mg){butta(p,mg);log('Il Mongo si sacrifica: '+p.name+' resta vivo')}break;
    case 'morte':morte(p,x);break;
    case 'maledici':S.table.push({c:x,by:p.id,to:p.id});maledizione(p,x,false);break;
    case 'tesoroMeno':var top=S.deck.t.pop();S.deck.t.unshift(top);S.fight&&(S.fight.tre-=1);premia(true);break;
    case 'tesoroOk':premia(true);break;
    case 'giraffa':butta(p,132);p.x.giraffa=1;if(S.fight)S.fight.tre-=1;break;
    case 'cartellino':chiedi({w:p.id,k:'scarta',n:2,t:'Cartellino: scarta 2 carte',poi:['rubaTesoro',p.id,x]},true);break;
    case 'rubaTesoro':var wn=find(x),ts=wn.hand.filter(function(c){return CARDS[c].d==='t'});if(ts.length){var tc=ts[Math.random()*ts.length|0];togli(wn,tc);p.hand.push(tc)}break;
    case 'giobs':togli(p,105);vicino(p,-1).hand.push(105);chiedi({w:p.id,k:'scarti',n:1,t:'Hand-Giobs: prendi una carta dagli scarti'},true);break;
    case 'canta':if(x==='lv')su(p,1);else chiedi({w:p.id,k:'scarti',f:'anelli',n:1,t:'Prendi un anello'},true);break;
    case 'nulla':break;
  }
}
/* carica una carta di razza dal mazzo e la mette in campo */
function trova(p,ids){
  var D=S.deck.p,i=D.findIndex(function(c){return has(ids,c)});
  var A=D;if(i<0){A=S.disc.p;i=A.findIndex(function(c){return has(ids,c)})}
  if(i<0)return;var c=A.splice(i,1)[0];perdiRazza(p);p.play.push(c);log(p.name+' diventa '+nome(c));
}
function tiro(p,b){var d=dado();if(maled(p,60)&&!ha(p,114))d-=1;return d}

/* ---------- maledizioni ---------- */
function scudo(p){return S.shield===p.id}
function maledizione(p,c,scoperta){
  if(scudo(p)){log('Giro degli stadi: la maledizione non ha effetto');return}
  if(lican(p)){log(p.name+' è un Licantropo: immune alle maledizioni');return}
  var an=p.hand.find(function(x){return x>=151&&x<=153});
  if(an!==undefined){chiedi({w:p.id,k:'scelta',t:'Maledizione «'+nome(c)+'»',o:[['Annulla con l’Anello dei desideri',['annulla',p.id,an]],['La subisco',['subisci',p.id,c]]]});if(p.bot){}return}
  subisci(p,c,scoperta);
}
var _fai=fai;
fai=function(a){
  if(a&&a[0]==='annulla'){butta(find(a[1]),a[2]);log('Maledizione annullata');return}
  if(a&&a[0]==='subisci'){subisci(find(a[1]),a[2]);return}
  _fai(a);
};
function dura(p,c,turni){if(!has(p.curse,c))p.curse.push(c);if(turni)p.until[c]=turni}
function subisci(p,c){
  log(p.name+' subisce «'+nome(c)+'»');
  switch(c){
    case 48:if(p.nedo){p.nedo=0;log(p.name+' è guarito dal Nedomante')}else if(classi(p).length)dura(p,48);break;
    case 49:dura(p,49);break;
    case 50:if(p.lv>=8&&cur()===p){if(S.fight){fineScontro()}S.ph='end';log('Turno terminato')}dura(p,50,2);break;
    case 51:dura(p,51);break;
    case 52:var low=S.players.reduce(function(a,b){return b.lv<a.lv?b:a});if(low.lv<p.lv){var t=p.lv;p.lv=low.lv;low.lv=t;log(p.name+' scambia il livello con '+low.name)}else dura(p,52,2);break;
    case 53:dura(p,53,2);break;
    case 54:var m=S.disc.p.slice().reverse().find(function(x){return CARDS[x].k==='m'});if(m)chiedi({w:p.id,k:'scelta',t:'Ceretta inguinale',o:[['Mi faccio la ceretta (dal vivo)',['nulla',p.id]],['Brutte Cose di '+nome(m),['brutte',p.id,m]]]});break;
    case 55:dura(p,55,2);break;
    case 56:perdiDove(p,function(x){return SLOT[x]==='A'});chiedi({w:p.id,k:'perdi',n:1,f:'testapiedi',t:'Perdi copricapo o calzature'});break;
    case 57:dura(p,57,2);break;
    case 58:altri(p).sort(function(a,b){return a.lv-b.lv}).forEach(function(q){chiedi({w:q.id,k:'mano',da:p.id,n:1,t:'Negromoment: prendi una carta a '+p.name})});break;
    case 59:var o=S.players[(S.players.indexOf(p)+Math.floor(S.players.length/2))%S.players.length];if(o!==p){var A=oggetti(p),B=oggetti(o);p.on={};o.on={};A.forEach(function(x){togli(p,x)});B.forEach(function(x){togli(o,x)});A.forEach(function(x){o.play.push(x);o.off.push(x)});B.forEach(function(x){p.play.push(x);p.off.push(x)});log(p.name+' e '+o.name+' si scambiano gli oggetti')}break;
    case 60:dura(p,60);break;
    case 61:chiedi({w:p.id,k:'scelta',t:'Serata devasto',o:[['Bevo e scarto 2 carte',['scarta',p.id,2]],['Non bevo: -1 livello e scarto 3',['serata',p.id]]]});break;
    case 62:giu(p,2);break;
    case 63:var k=oggetti(p).filter(isOggetto).sort(function(a,b){return bonusOggetto(p,b)-bonusOggetto(p,a)})[0];if(k)butta(p,k);break;
    case 64:var n=oggetti(p).length-2;if(n>0)chiedi({w:p.id,k:'perdi',n:n,t:'Alluvione: puoi tenere solo 2 oggetti'});break;
    case 65:chiedi({w:p.id,k:'scelta',t:'Ludoapatia',o:[['Gioco d’azzardo (4+ mi salvo)',['azzardo',p.id]],['Perdo l’oggetto di valore più alto',['perdiCaro',p.id]]]});break;
    case 66:chiedi({w:p.id,k:'perdi',n:1,f:'grandi',t:'Zio Kane: perdi un oggetto grande'});chiedi({w:p.id,k:'perdi',n:1,f:'piccoli',t:'Zio Kane: perdi un oggetto piccolo'});break;
    case 67:perdiRazza(p);perdiClasse(p);break;
    case 184:p.hand.filter(usoSingolo).forEach(function(x){butta(p,x)});break;
  }
  /* Vampiro Emo: può raccogliere la maledizione appena esaurita */
  if(!has(PERMANENTI,c))S.players.forEach(function(q){if(q!==p&&vamp(q)&&q.hand.length>=2)chiedi({w:q.id,k:'scelta',t:'Vampiro Emo: vuoi raccogliere «'+nome(c)+'»?',o:[['No',['nulla',q.id]],['Sì, scarto 2 carte',['raccogli',q.id,c]]]})});
}
var _fai2=fai;
fai=function(a){
  if(a&&a[0]==='perdiCaro'){var p=find(a[1]),k=piuCaro(p);if(k)butta(p,k);return}
  if(a&&a[0]==='raccogli'){var q=find(a[1]),i=S.table.findIndex(function(x){return x.c===a[2]});if(i>=0)S.table.splice(i,1);else{var j=S.disc.p.indexOf(a[2]);if(j<0)return;S.disc.p.splice(j,1)}q.hand.push(a[2]);chiedi({w:q.id,k:'scarta',n:2,t:'Scarta'},true);return}
  _fai2(a);
};
function usoSingolo(c){return has([137,145,146,154,159,160,163,164,166,167,178,188,189],c)}

/* ---------- brutte cose ---------- */
function perdiSlot(p,s){perdiDove(p,function(x){return SLOT[x]===s})}
function brutte(p,m){
  if(scudo(p)){log('Giro degli stadi: niente brutte cose');return}
  log(p.name+' subisce le brutte cose di '+nome(m));
  var P=p.id;
  switch(m){
    case 1:muori(p);chiedi({w:P,k:'giocatore',t:'Chi muore con te?',chi:altri(p).map(function(q){return q.id}),poi:['spara',P]});break;
    case 2:p.skip=1;break;
    case 3:chiedi({w:P,k:'scarta',n:1,t:'Scarta'});break;
    case 4:perdiDove(p,function(){return true});perdiClasse(p);p.nedo=1;break;
    case 5:chiedi({w:P,k:'scarta',n:3,t:'Scarta'});break;
    case 6:case 9:case 20:case 28:case 40:giu(p,1);break;
    case 7:giu(p,2);break;
    case 8:var tot=S.fight&&S.fight.mons.find(function(x){return x.c===8});if(tot&&(tot.gemme||[]).length>=6)S.players.forEach(function(q){if(dado()%2)muori(q)});break;
    case 10:chiedi({w:P,k:'perdi',n:3,t:'Pinkzilla: perdi 3 oggetti'});break;
    case 11:var mg=p.play.find(function(c){return has(MONGO,c)});if(mg)butta(p,mg);else p.lv=Math.min(p.lv,3);S.forced=11;break;
    case 12:giu(p,2);p.hand.slice().forEach(function(c){butta(p,c)});perdiDove(p,isAnello);break;
    case 13:chiedi({w:P,k:'perdi',n:1,f:'piccoli',t:'Perdi un oggetto piccolo'});break;
    case 14:case 17:case 44:muori(p);break;
    case 15:var tanti=oggetti(p).reduce(function(t,c){return t+valore(c)},0);
      if(tanti<500)p.hand.slice().forEach(function(c){butta(p,c)});
      else{var s=0;oggetti(p).sort(function(a,b){return valore(a)-valore(b)}).forEach(function(c){if(s<500){s+=valore(c);butta(p,c)}})}break;
    case 16:perdiRazza(p);p.sex=p.sex==='f'?'m':'f';break;
    case 18:perdiSlot(p,'C');break;
    case 19:muori(p,'nodepreda');break;
    case 21:chiedi({w:P,k:'scelta',t:'Vampirella',o:[['Mi succhia una carta a caso',['succhia',P]],['Divento Vampiro Emo',['vampiro',P]]]});break;
    case 22:trova(p,[76,77]);break;
    case 23:var mal=S.disc.p.slice().reverse().find(function(c){return CARDS[c].k==='c'});if(mal)maledizione(p,mal);break;
    case 24:case 31:case 34:chiedi({w:P,k:'scarta',n:2,t:'Scarta'});break;
    case 25:chiedi({w:P,k:'perdi',n:2,f:'max300',t:'Perdi 2 oggetti da 300 o meno'});break;
    case 26:case 45:perdiSlot(p,'S');break;
    case 27:perdiSlot(p,'A');break;
    case 29:p.lv=Math.min.apply(null,S.players.map(function(q){return q.lv}));break;
    case 30:chiedi({w:P,k:'perdi',n:1,f:'armi',t:'Perdi un’arma'});perdiSlot(p,'A');break;
    case 32:muori(p,'meta');break;
    case 33:giu(p,1);muori(p);break;
    case 35:S.players.forEach(function(q){giu(q,1)});break;
    case 36:var sx=vicino(p,1);chiedi({w:P,k:'dona',a:sx.id,n:1,t:'Dona una carta a '+sx.name});break;
    case 37:if(p.play.some(function(c){return SLOT[c]==='S'}))perdiSlot(p,'S');else chiedi({w:P,k:'scarta',n:1,t:'Scarta'});break;
    case 38:chiedi({w:P,k:'scelta',t:'Gundam',o:[['Perdo 2 carte dalla mano',['scarta',P,2]],['Perdo 2 oggetti dallo zaino',['perdi',P,2,'zaino']]]});break;
    case 39:chiedi({w:P,k:'perdi',n:1,f:'zaino',t:'Scarta un oggetto dallo zaino'});break;
    case 41:p.play.filter(function(c){return has(MONGO,c)}).forEach(function(c){butta(p,c)});perdiSlot(p,'C');break;
    case 42:perdiRazza(p);break;
    case 43:var pc=piuCaro(p);if(pc)butta(p,pc);break;
    case 46:altri(p).forEach(function(q){chiedi({w:P,k:'cedi',a:q.id,n:1,f:'piccoli',t:'Dai un oggetto piccolo a '+q.name})});break;
    case 47:chiedi({w:P,k:'perdi',n:1,f:'gemma',t:'Perdi un anello o una gemma'});break;
    case 180:perdiRazza(p);perdiClasse(p);break;
    case 181:if(p.play.some(function(c){return SLOT[c]==='A'}))perdiSlot(p,'A');else{perdiSlot(p,'C');perdiSlot(p,'S')}break;
    case 182:perdiDove(p,function(c){return SLOT[c]==='M'&&has(TECH,c)});chiedi({w:P,k:'perdi',n:1,f:'armi',t:'Perdi un’arma'});break;
  }
}

/* ---------- morte ---------- */
function muori(p,modo){
  if(p.dead)return;
  if(p.play.some(function(c){return has(MONGO,c)})&&modo!=='sicuro'){chiedi({w:p.id,k:'scelta',t:'Stai per morire',o:[['Il Mongo si sacrifica',['sacrifica',p.id]],['Muoio e tengo il Mongo',['morte',p.id,modo]]]});return}
  morte(p,modo);
}
function morte(p,modo){
  p.dead=1;p.died=1;p.meta=modo==='meta';
  var tieni=function(c){return isClasse(c)||isRazza(c)||has(SUPER,c)||has(MEZZO,c)};
  var roba=p.hand.concat(p.play.filter(function(c){return !tieni(c)}));
  p.on={};roba.forEach(function(c){togli(p,c)});p.hand=[];
  if(modo!=='nodepreda'){
    roba.sort(function(a,b){return valore(b)-valore(a)});
    altri(p).sort(function(a,b){return b.lv-a.lv}).forEach(function(q){var c=roba.shift();if(c){q.hand.push(c);log(q.name+' saccheggia il cadavere')}});
  }
  roba.forEach(scarto);log(p.name+' è morto (tiene livello, classe e razza)');
  if(S.help===p.id)S.help=null;
}

/* ---------- turno ---------- */
function start(){
  S.deck={p:[],t:[]};S.disc={p:[],t:[]};
  Object.keys(CARDS).forEach(function(n){S.deck[CARDS[n].d].push(+n)});
  shuffle(S.deck.p);shuffle(S.deck.t);
  S.players=S.players.map(function(p){var q=seat(p.id,p.name);q.bot=p.bot;q.sex=p.sex;return q});
  S.players.forEach(function(p){deal(p)});
  S.table=[];S.turn=0;S.tn=1;S.ph='door';S.found=null;S.help=null;S.ask=[];S.fight=null;S.bad=[];S.esito='';S.q=[];S.mm=S.pm=0;S.council=null;S.shield=null;S.noLv=null;S.forced=0;S.win=null;S.log=[];S.on=true;log('Partita iniziata');
}
function clearTable(){S.table.forEach(function(x){scarto(x.c)});S.table=[]}
function monsters(){return S.fight?S.fight.mons:[]}
function nuovoScontro(){S.fight={mons:[],plus:[],tre:0,extraLv:0,cap:0,dbl:null,d:0};S.mm=S.pm=0;S.ph='combat';S.help=null;S.ask=[]}
function entraMostro(c,by){
  var f=S.fight,w=cur(),m={c:c,by:by};
  f.mons.push(m);S.table.push({c:c,by:by});
  if(c===8){m.gemme=[];S.players.forEach(function(p){p.play.filter(function(x){return has(GEMME,x)}).forEach(function(x){if(togli(p,x)){S.table.push({c:x,by:p.id});m.gemme.push(x)}})})}
  if(c===4){var D=S.disc.p,k=0;for(var i=D.length-1;i>=0&&k<2;i--){var x=D[i];if(CARDS[x].k==='m'&&CARDS[x].l<=10){D.splice(i,1);f.mons.push({c:x,by:by});S.table.push({c:x,by:by});log('Il Nedomante evoca '+nome(x));k++}}}
  if(c===5&&w.hand.length)chiedi({w:w.id,k:'scarta',n:1,t:'Galaidobrugno: scarta una carta'});
  if(c===32){var mg=mongo(w);if(mg){f.verme=(f.verme||0)+CARDS[mg].l;butta(w,mg);log('Il Vermone mangia il Mongo')}}
}
function controlli(){
  var f=S.fight,w=cur();if(!f||S.ph!=='combat')return;
  var ids=f.mons.map(function(m){return m.c});
  function via(m,msg){var i=f.mons.indexOf(m);f.mons.splice(i,1);var t=S.table.findIndex(function(x){return x.c===m.c});if(t>=0){S.table.splice(t,1);scarto(m.c)}log(msg)}
  f.mons.slice().forEach(function(m){
    if(maled(w,53)&&livelloBase(m)<9)via(m,nome(m.c)+' fugge (Test di ingresso)');
    else if(m.c===43&&mini(w)){via(m,'Lupin 3 scappa e lascia un tesoro');pesca(w,'t',1)}
  });
  if(!f.mons.length){fineScontro();return}
  if(ids.length===1&&((ids[0]===21&&vamp(w))||(ids[0]===24&&avv(w)))){log(w.name+' vince senza combattere');vittoria(false);return}
  if(has(ids,12)&&S.players.reduce(function(t,p){return t+p.play.filter(isAnello).length},0)>=9){log('Sauron: troppi anelli, morte automatica');var F=combattenti();fineScontro();F.forEach(function(p){muori(p)})}
}
function sfonda(p){
  var c=draw('p');S.found=null;if(!c){S.ph='end';return}
  var k=CARDS[c].k;
  if(k==='m'){nuovoScontro();log(p.name+' sfonda la porta: '+nome(c)+'!');entraMostro(c,p.id);controlli();return}
  if(k==='c'){S.table.push({c:c,by:p.id,to:p.id});S.ph='after';log(p.name+' sfonda la porta: maledizione «'+nome(c)+'»');
    if(c===48&&ha(p,107)&&altri(p).length){chiedi({w:p.id,k:'giocatore',t:'Con la Frusta puoi girarla a qualcuno',chi:[p.id].concat(altri(p).map(function(q){return q.id})),poi:['frusta',p.id]});return}
    maledizione(p,c,true);return}
  if(c===98){S.table.push({c:c,by:p.id});S.ph='after';log('Sambuco nero dalla porta!');sambuco(p);return}
  p.hand.push(c);S.found=c;S.ph='after';log(p.name+' sfonda la porta e prende una carta');
}
var _fai3=fai;
fai=function(a){if(a&&a[0]==='frusta'){maledizione(find(a[2]),48);return}_fai3(a)};
function sambuco(p){
  var forte=ha(p,141);
  S.players.filter(function(q){return !q.dead&&!(forte&&q===p)}).forEach(function(q){chiedi({w:q.id,k:'perdi',n:forte?2:1,f:'equip',t:'Sambuco nero: perdi equipaggiamento'})});
}
function saccheggia(p){var c=draw('p');if(c)p.hand.push(c);S.found=null;S.ph='end'}
function lotta(p,c){togli(p,c);S.found=null;nuovoScontro();entraMostro(c,p.id);controlli()}
function dopoMostri(){S.ph='end';S.fight=null;S.help=null;S.ask=[];S.mm=S.pm=0;S.bad=[];S.players.forEach(function(p){delete p.x.giraffa;delete p.tog.zitto})}
function fineScontro(){S.table.slice().forEach(function(x){if(!x.to){S.table.splice(S.table.indexOf(x),1);scarto(x.c)}});dopoMostri()}
function limiteMano(p){var l=5;if(ha(p,133))l=3;if(ha(p,186))l=Math.min(l,4);return l}
function limiteZaino(p){var l=99;if(ha(p,135))l=3;if(ha(p,140))l=2;return l}
function passa(){
  var old=cur();
  Object.keys(old.until).forEach(function(c){if(--old.until[c]<=0){delete old.until[c];var i=old.curse.indexOf(+c);if(i>=0)old.curse.splice(i,1)}});
  old.play.filter(function(c){return has(old.x.temp||[],c)}).forEach(function(c){butta(old,c)});old.x.temp=[];
  clearTable();S.tn++;S.shield=null;S.noLv=null;S.ph='door';S.found=null;S.help=null;S.ask=[];S.fight=null;S.bad=[];S.esito='';
  for(var i=0;i<S.players.length*2;i++){
    S.turn=(S.turn+1)%S.players.length;var p=cur();
    if(p.skip){p.skip=0;log(p.name+' salta il turno');continue}
    break;
  }
  p=cur();p.used={};if(S.council===p.id)S.council=null;
  if(p.dead){p.dead=0;deal(p,p.meta?2:4);p.meta=false;log(p.name+' torna in gioco')}
  log('Tocca a '+p.name);
  if(S.forced){var c=S.forced;S.forced=0;var j=S.disc.p.indexOf(c);if(j>=0){S.disc.p.splice(j,1);nuovoScontro();log(p.name+' deve combattere '+nome(c));entraMostro(c,p.id);controlli()}}
}

/* ---------- scontro: vittoria e fuga ---------- */
function vittoria(tieni){
  var f=S.fight,w=cur(),F=combattenti();
  f.tieni=tieni&&f.mons.length===1&&has(MONGO,f.mons[0].c)&&!lican(w);
  /* Influencer: guarda il primo tesoro prima di pescare */
  var r=premio();
  if(infl(w)&&r.tr>1&&S.deck.t.length){var top=S.deck.t[S.deck.t.length-1];chiedi({w:w.id,k:'scelta',t:'Influencer: il primo tesoro è «'+nome(top)+'»',o:[['Lo tengo',['tesoroOk',w.id]],['In fondo al mazzo (un tesoro in meno)',['tesoroMeno',w.id]]]});return}
  premia();
}
function premia(){
  var f=S.fight;if(!f)return;
  var w=cur(),F=combattenti(),r=premio(),solo=f.mons.map(function(m){return m.c});
  var h=S.help&&find(S.help);
  if(f.tieni){var m=f.mons[0].c,i=S.table.findIndex(function(x){return x.c===m});if(i>=0)S.table.splice(i,1);w.play.filter(function(c){return has(MONGO,c)}).forEach(function(c){butta(w,c)});w.play.push(m);r.lv=f.extraLv;log(w.name+' tiene '+nome(m)+' come Mongo')}
  su(w,r.lv,true);pesca(w,'t',r.tr);
  log(w.name+' vince: +'+r.lv+' livelli, '+r.tr+' tesori');
  if(h){if(rett(h))pesca(h,'t',1);h.x.aiutato=S.tn;if(w.x.sposo){}}
  F.forEach(function(p){
    if(ha(p,129))p.x.k129=(p.x.k129||0)+1;
    if(ha(p,136)&&dado()%2===0){pesca(p,'t',1);log(p.name+' (Flebo): un tesoro extra')}
    if(ha(p,105)&&(S.disc.p.length+S.disc.t.length))chiedi({w:p.id,k:'scelta',t:'Hand-Giobs: prendere una carta dagli scarti?',o:[['No, tengo la carta',['nulla',p.id]],['Sì, poi la passo a destra',['giobs',p.id]]]});
    if(ha(p,138)&&ha(p,105)){S.win=p.name;log(p.name+' vince la partita con Sega da legno e Hand-Giobs!')}
  });
  S.players.forEach(function(q){if(q!==w&&q!==h&&ha(q,140)&&q.hand.length>=2)chiedi({w:q.id,k:'scelta',t:'Cartellino: rubare un tesoro a '+w.name+'?',o:[['No',['nulla',q.id]],['Sì, scarto 2 carte',['cartellino',q.id,w.id]]]})});
  fineScontro();
}
function bonusFuga(p){
  var f=S.fight,b=0,L=[];function add(t,v){if(v){b+=v;L.push(t)}}
  if(ha(p,115))add('Mantello',2);if(ha(p,116)&&combattenti().length===1)add('Scarpette',1);if(ha(p,185))add('Go Kart',1);
  add('carte fuga',f.fuga&&f.fuga[p.id]||0);
  f.mons.forEach(function(m){if(has([2,9,19,33,45],m.c))add(nome(m.c),-1);if(m.c===17)add(nome(m.c),1)});
  return b;
}
var NOINSEGUE={1:3,8:4,11:4,12:4,33:2,35:2,38:3};
function scappa(){
  var chi=combattenti(),presi=[],E=[];
  chi.forEach(function(q){S.fight.mons.forEach(function(m){
    if(NOINSEGUE[m.c]>=q.lv){E.push(q.name+': '+nome(m.c)+' non lo insegue');return}
    var d=tiro(q);
    if(d<=1&&ha(q,114)&&!q.x.ritiro){q.x.ritiro=1;d=tiro(q)}
    var v=d+bonusFuga(q);if(v===4&&mini(q))v=5;
    E.push(q.name+': dado '+d+(v!==d?' → '+v:'')+(v>=5?', scappa':', preso'));
    if(v<5)presi.push({id:q.id,c:m.c});
  })});
  S.esito=E.join(' · ');E.forEach(log);
  S.bad=presi;S.ph='bad';
  presi.forEach(function(x){var q=find(x.id),dd=q.hand.find(function(c){return c===163||c===164});if(dd!==undefined)chiedi({w:q.id,k:'scelta',t:'Preso da '+nome(x.c),o:[['Uso il Dado appesantito e scappo',['dadofortunato',q.id,x.c,dd]],['No, subisco',['nulla',q.id]]]})});
  if(!presi.length)fineScontro();else{chiedi({w:cur().id,k:'scelta',t:'Fuga fallita',o:[['Applica le Brutte Cose',['applica',cur().id]]]})}
}
var _fai4=fai;
fai=function(a){
  if(a&&a[0]==='applica'){var l=S.bad.slice(),f=S.fight,aiut=S.help;S.bad=[];
    l.forEach(function(x){var q=find(x.id);if(q&&!q.dead)brutte(q,x.c)});
    if(aiut&&l.some(function(x){return x.id===aiut}))S.players.forEach(function(q){if(q.x.bomba===S.tn)pesca(q,'p',1)});
    if(S.ph==='bad')fineScontro();return}
  _fai4(a);
};

/* ---------- giocare una carta ---------- */
var COMBATTE=[87,90,92,97,99,137,145,146,154,159,160,166,167,178,188,189];
function perche(p,c){
  var k=CARDS[c].k,mio=cur()===p,sc=S.ph==='combat';
  if(S.ph==='bad')return'Aspetta la fine della fuga';
  if(sc&&S.fight.mons.some(function(m){return m.c===2||m.c===3}))return'Contro il Basulisco non si giocano carte';
  if(has(LIVELLO,c)){if(p.lv>=9)return'Non può dare il livello vincente';if(c===174&&p.x.aiutato!==S.tn)return'Solo dopo aver aiutato a vincere';return''}
  if(has([87,90,92,99,145,146,159,160,166,167,178,188,189],c)){if(!sc)return'Si gioca durante uno scontro';
    if(has([87,90,99,188],c)&&!has(combattenti(),p))return'Solo se stai combattendo';
    if(S.fight.mons.some(function(m){return m.c===37})&&usoSingolo(c))return'Contro lo Zoccolone le carte a uso singolo non hanno effetto';
    if(S.fight.mons.some(function(m){return m.c===44})&&usoSingolo(c)&&has(combattenti(),p))return'Contro Neo non puoi usare oggetti a uso singolo';
    return''}
  if(c===91)return mio&&S.ph==='door'?'':'Si usa all’inizio del tuo turno';
  if(c===95)return mio&&S.ph==='door'?'':'Si usa prima di sfondare la porta';
  if(c===93)return mio&&!sc?'':'Solo nel tuo turno, fuori dagli scontri';
  if(c===96)return sc?'Fuori dal combattimento':'';
  if(c===97)return sc||mongo(p)?'':'Serve un mostro o un tuo Mongo';
  if(c===94)return p.hand.length>=3?'':'Devi scartare 2 carte';
  if(c===137)return sc||S.ph==='run'?'':'Si gioca durante uno scontro';
  if(c===149)return altri(p).length?'':'Serve un altro giocatore';
  if(c===163||c===164)return'Si usa da solo quando fallisci la fuga';
  if(c>=151&&c<=153)return p.curse.length?'':'Si usa quando arriva una maledizione';
  if(c===179)return S.players.every(function(q){return q.lv>=7})&&!S.wish?'':'Servono tutti i giocatori al livello 7';
  if(c===161||c===162)return oggetti(p).length||p.hand.some(isOggetto)?'':'Serve un oggetto';
  if(k==='c')return'';
  if(has(ERRANTE,c))return'Si gioca insieme a un mostro';
  return'';
}
function bonusUso(p,v){var f=S.fight,b=0;if(ha(p,157))b+=3*gemmaX(p);if(comm(p))b+=2;return v+(v>0?b:0)}
function gioca(p,c){
  var f=S.fight,id=p.id;
  var why=perche(p,c);if(why)return why;
  if(!has(p.hand,c))return'';
  function tavolo(){togli(p,c);S.table.push({c:c,by:id})}
  function via(){togli(p,c);scarto(c)}
  function chi(t,poi,lst){chiedi({w:id,k:'giocatore',t:t,chi:lst||altri(p).map(function(q){return q.id}),poi:poi})}
  function plus(v,side){tavolo();f.plus.push({c:c,v:v,side:side,by:id})}
  log(p.name+' gioca «'+nome(c)+'»');
  if(has(LIVELLO,c)){via();su(p,1);if(c===168)chi('Chi sale di livello con te?',['anche',id]);return''}
  switch(c){
    case 87:tavolo();f.x2bonus=true;f.extraLv+=1;break;
    case 90:tavolo();var tr=premio().tr;fineScontro();pesca(cur(),'t',tr);log('Combattimento finito: '+tr+' tesori');break;
    case 99:tavolo();fineScontro();break;
    case 92:tavolo();f.capovolgi=true;break;
    case 137:tavolo();if(!f.fuga)f.fuga={};f.fuga[id]=(f.fuga[id]||0)+2;p.x.bomba=S.tn;break;
    case 145:plus(-10,'m');f.tre-=2;break;
    case 189:plus(-5,'m');f.tre-=1;break;
    case 166:plus(10,'m');f.tre+=2;break;
    case 167:plus(5,'m');f.tre+=1;break;
    case 188:tavolo();f.napoli=cur().id;break;
    case 146:tavolo();f.dbl=cur().id;f.cap=1;break;
    case 159:case 160:case 178:var v=c===159?2:c===160?3:-5;if(c===178&&f.mons.some(function(m){return m.c===19}))v=-10;
      var vv=c===178?v:bonusUso(p,v);tavolo();
      chiedi({w:id,k:'scelta',t:nome(c)+' ('+(vv>0?'+':'')+vv+')',o:c===178?[['Al mostro',['lato_c',id,c,'m',vv]],['Ai giocatori',['lato_c',id,c,'p',vv]]]:[['Ai giocatori',['lato_c',id,c,'p',vv]],['Al mostro',['lato_c',id,c,'m',vv]]]},true);break;
    case 154:tavolo();var mal=S.disc.p.slice().reverse().find(function(x){return CARDS[x].k==='c'});if(mal)maledizione(p,mal);
      var o=[['Recupero 3 anelli dagli scarti',['anello154',id,1]]];
      if(f&&f.mons.some(function(m){return has(NONMORTI,m.c)}))o.unshift(['+10 contro i non morti',['lato_c',id,c,'p',10]]);
      if(f&&f.mons.some(function(m){return m.c===12}))o.unshift(['Sconfiggi Sauron (tesori, niente livelli)',['sauron',id]]);
      altri(p).filter(mongo).forEach(function(q){o.push(['Corrompi il Mongo di '+q.name,['corrompi',id,q.id]])});
      chiedi({w:id,k:'scelta',t:'Unico Anello',o:o});break;
    case 91:via();S.shield=id;break;
    case 93:via();S.noLv=id;pesca(p,'p',2);break;
    case 95:via();var top=S.deck.p[S.deck.p.length-1];if(top&&CARDS[top].k==='m'){S.deck.p.pop();su(p,CARDS[top].u,true);pesca(p,'t',CARDS[top].t);scarto(top);S.ph='end';log(p.name+' vince contro '+nome(top)+' senza combattere')}else log('In cima non c’è un mostro');break;
    case 96:via();S.players.filter(function(q){return !q.dead}).forEach(function(q){chiedi({w:q.id,k:'scelta',t:'Karaoke!',o:[['Canto: salgo di livello',['canta',q.id,'lv']],['Canto: prendo un anello',['canta',q.id,'an']],['Non canto',['nulla',q.id]]]})});break;
    case 86:via();if(altri(p).every(function(q){return q.lv>=p.lv}))altri(p).forEach(function(q){chiedi({w:q.id,k:'dona',a:id,n:1,t:'Compleanno di '+p.name+': regalagli una carta'})});else pesca(p,'t',1);break;
    case 88:via();S.council=id;break;
    case 89:via();chiedi({w:id,k:'giocatore',t:'Chi ha fatto più rumore?',chi:S.players.map(function(q){return q.id}),poi:['rumore']});break;
    case 94:via();chiedi({w:id,k:'scarta',n:2,t:'Upsage: scarta 2 carte',poi:['upsage',id]});break;
    case 97:if(f&&S.ph==='combat'){tavolo();f.mons[0].x2=true}else{via();p.x.digi=S.tn}break;
    case 98:via();sambuco(p);break;
    case 100:via();var hs=S.players.map(function(q){return q.hand});S.players.forEach(function(q,i){q.hand=hs[(i+1)%S.players.length]});break;
    case 147:via();chiedi({w:id,k:'scelta',t:'Seratina al sociale: pesca 2 carte',o:[['2 Porte',['pesca',id,'p',2]],['2 Tesori',['pesca',id,'t',2]],['1 e 1',['pesca11',id]]]});break;
    case 148:via();pesca(p,'t',4);chiedi({w:id,k:'scarta',n:1,t:'Grande pesca: scarta 1 carta'});break;
    case 149:chi('A chi lo metti nello zaino?',['sposa',id]);break;
    case 151:case 152:case 153:via();p.curse=[];p.until={};break;
    case 161:case 162:var ogg=oggetti(p).concat(p.hand.filter(isOggetto)).filter(function(x){return !has(p.cheat,x)});tavolo();chiedi({w:id,k:'carte',n:1,l:ogg,poi:['baro',id,c],t:'Baro: su quale oggetto?'});break;
    case 165:via();var sei=0;S.players.filter(function(q){return !q.dead}).forEach(function(q){var d=tiro(q);log(q.name+' tira '+d);if(d===6){sei++;pesca(q,'p',1)}});
      if(sei>=3){var tre=S.disc.p.slice().reverse().filter(function(x){return CARDS[x].k==='m'}).slice(0,3);S.players.forEach(function(q){tre.forEach(function(m){if(!q.dead&&tiro(q)<5)brutte(q,m)})})}break;
    case 179:via();S.wish=true;chiedi({w:id,k:'scelta',t:'Il Drago esaudisce un desiderio',o:[['+2 livelli',['su',id,2]],['5 tesori',['pesca',id,'t',5]],['Un altro giocatore scende a 1',['drago',id]]]});break;
    case 183:via();['p','t'].forEach(function(d){var D=shuffle(S.disc[d].slice()).slice(0,4);D.forEach(function(x){S.disc[d].splice(S.disc[d].indexOf(x),1);S.deck[d].push(x)});shuffle(S.deck[d])});
      S.players.filter(function(q){return !q.dead}).forEach(function(q){chiedi({w:q.id,k:'scelta',t:'Addio al celibato: pesca una carta',o:[['Porta',['pesca',q.id,'p',1]],['Tesoro',['pesca',q.id,'t',1]]]})});break;
    default:tavolo();break;
  }
  return'';
}
var _fai5=fai;
fai=function(a){
  if(!a)return;var p=find(a[1]);
  switch(a[0]){
    case 'lato_c':var f=S.fight;if(!f)return;var side=a[3],v=a[4];if(a[2]===178)f.tamango=side;f.plus.push({c:a[2],v:v,side:side,by:a[1]});return;
    case 'sauron':if(S.fight){var t=S.fight.mons.find(function(m){return m.c===12}).c;fineScontro();pesca(cur(),'t',CARDS[t].t)}return;
    case 'upsage':chiedi({w:p.id,k:'giocatore',t:'A chi rubi il livello?',chi:altri(p).filter(function(q){return q.lv>1}).map(function(q){return q.id}),poi:['livello_altrui',p.id]},true);return;
    case 'drago':chiedi({w:p.id,k:'giocatore',t:'Chi scende a livello 1?',chi:altri(p).map(function(q){return q.id}),poi:['azzera',p.id]},true);return;
    case 'azzera':find(a[2]).lv=1;return;
    case 'pesca11':pesca(p,'p',1);pesca(p,'t',1);return;
    case 'baro':var item=a[3];if(has(p.cheat,item))return;if(has(p.hand,item)){togli(p,item);p.play.push(item)}else if(!has(p.play,item))return;togli(p,a[2]);var o=p.off.indexOf(item);if(o>=0)p.off.splice(o,1);p.cheat.push(item);p.x['baro'+item]=a[2];return;
  }
  _fai5(a);
};

/* ---------- abilità (bottoni) ---------- */
function abilita(p){
  var A=[],mio=cur()===p,sc=S.ph==='combat',libero=mio&&S.ph!=='combat'&&S.ph!=='bad';
  var una=function(k){return !p.used[k]};
  if(infl(p)&&mio&&S.ph==='door'&&una('infl')&&p.hand.length&&altri(p).length)A.push(['infl','Influencer: scarta e prova a rubare']);
  if(avv(p)&&mio&&una('avv')&&p.hand.length&&!sc)A.push(['avv','Avvocato: cambia una carta']);
  if(mini(p)&&mio&&S.ph==='door'&&una('mini')&&p.hand.length>1)A.push(['mini','Ministro: equipaggia contro le regole']);
  if(ha(p,150)&&mio&&S.ph==='door'&&una('inf'))A.push(['infamia','Anello dell’infamia: pesca da un altro']);
  if(ha(p,122)&&una('sand')&&(S.disc.p.length+S.disc.t.length))A.push(['sandali','Sandali: tira per l’ultima carta scartata']);
  if(ha(p,126)&&mio&&S.ph==='door')A.push(['sbircia','Zaino: guarda la porta']);
  if(comm(p)&&sc&&has(combattenti(),p)&&oggetti(p).filter(function(c){return valore(c)>=800}).length>=2&&oggetti(p).some(function(c){return valore(c)<400}))A.push(['comm','Commercialista: sacrifica un oggetto']);
  if(ha(p,133)&&sc&&mio&&!S.fight.cosmo)A.push(['cosmo','Zodiaco: lancia il dado del cosmo']);
  if(ha(p,113)&&sc&&has(combattenti(),p)&&una('racc')&&S.fight.plus.some(function(x){return x.side==='m'&&x.by!==p.id}))A.push(['racc','Racchetta: annulla la carta contro di te']);
  if(ha(p,132)&&ha(p,118)&&mongo(p)&&sc&&has(combattenti(),p))A.push(['giraffa','Giraffa: +10 al Mongo']);
  if(maled(p,49)&&libero&&oggetti(p).reduce(function(t,c){return t+valore(c)},0)>=1000)A.push(['cfu','Ultimo CFU: paga 1000']);
  if(sc){
    var ids=S.fight.mons.map(function(m){return m.c});
    if(has(ids,34))A.push(['francia',S.fight.francia?'Hai gridato «Vive la France» ✓':'Grido «Vive la France»']);
    if(has(ids,39))A.push(['bevuto',S.fight.bevuto?'Hai bevuto ✓':'Bevo']);
    if(vamp(p)&&has(combattenti(),p))A.push(['zitto',p.tog.zitto?'Sto zitto ✓':'Sto zitto (+2)']);
  }
  if(p.nedo&&sc&&has(combattenti(),p)&&una('nedo')&&p.hand.length&&S.disc.p.some(function(c){return CARDS[c].k==='m'}))A.push(['nedo','Nedomante: scarta ed evoca un mostro']);
  attive(p).forEach(function(c){
    if(c===105||c===113||c===129)A.push(['two'+c,nome(c)+(p.tog['two'+c]?': a due mani ✓':': usa a due mani')]);
    if(c===110||c===111||c===112)A.push(['fede'+c,nome(c)+(p.tog['fede'+c]?': è la mia fede ✓':': è la mia fede (+1)')]);
    if(c===130)A.push(['birra',p.tog.birra?'Birra bevuta ✓':'Bevo una birra (Criniera ×2)']);
  });
  if(maled(p,51))A.push(['muto','Non ho gridato: scarto una carta']);
  return A;
}
function usaAbilita(p,k){
  if(!abilita(p).some(function(a){return a[0]===k}))return;
  var id=p.id,chi=function(t,poi){chiedi({w:id,k:'giocatore',t:t,chi:altri(p).map(function(q){return q.id}),poi:poi})};
  if(/^(two|fede)|^(birra|zitto)$/.test(k)){
    var prima=p.tog[k];p.tog[k]=!prima;
    if(/^two/.test(k)&&!prima&&maniUsate(p)>2&&!has(p.cheat,+k.slice(3))){p.tog[k]=false;return'Serve l’altra mano libera'}
    return;
  }
  switch(k){
    case 'nedo':p.used.nedo=1;chiedi({w:id,k:'scarta',n:1,t:'Nedomante: scarta una carta',poi:['evoca',id]});break;
    case 'francia':S.fight.francia=!S.fight.francia;break;
    case 'bevuto':S.fight.bevuto=!S.fight.bevuto;break;
    case 'infl':p.used.infl=1;chiedi({w:id,k:'scarta',n:1,t:'Scarta una carta',poi:['infl2',id]});break;
    case 'avv':p.used.avv=1;chiedi({w:id,k:'carte',n:1,l:p.hand.slice(),poi:['cambia',id],t:'Quale carta cambi?'});break;
    case 'mini':p.used.mini=1;chiedi({w:id,k:'scarta',n:1,t:'Scarta una carta',poi:['mini2',id]});break;
    case 'infamia':p.used.inf=1;chi('Da chi peschi?',['pescamano',id]);S.ph='end';break;
    case 'sandali':p.used.sand=1;var d=dado();log(p.name+' tira '+d+' per i Sandali');if(d===6||(d===5&&mini(p))){var D=S.disc.t.length?S.disc.t:S.disc.p;p.hand.push(D.pop())}break;
    case 'sbircia':var top=S.deck.p[S.deck.p.length-1];if(top)chiedi({w:id,k:'scelta',t:'In cima alle Porte c’è «'+nome(top)+'»',o:[['Ok',['nulla',id]]]});break;
    case 'comm':chiedi({w:id,k:'carte',n:1,l:oggetti(p).filter(function(c){return valore(c)<400}),poi:['sacrificio',id],t:'Quale oggetto usi?'});break;
    case 'cosmo':var x=dado();S.fight.cosmo=x;S.fight.plus.push({c:133,v:x,side:'p',by:id});log('Cosmo: +'+x);break;
    case 'racc':p.used.racc=1;var i=S.fight.plus.findIndex(function(y){return y.side==='m'&&y.by!==id});if(i>=0)S.fight.plus.splice(i,1);break;
    case 'giraffa':fai(['giraffa',id]);break;
    case 'cfu':var s=0;oggetti(p).sort(function(a,b){return valore(b)-valore(a)}).forEach(function(c){if(s<1000){s+=valore(c);butta(p,c)}});p.curse.splice(p.curse.indexOf(49),1);break;
    case 'muto':if(p.hand.length)chiedi({w:id,k:'scarta',n:1,t:'Scarta una carta'});break;
  }
}
var _fai6=fai;
fai=function(a){
  if(!a)return;var p=find(a[1]);
  switch(a[0]){
    case 'evoca':var em=S.disc.p.slice().reverse().find(function(c){return CARDS[c].k==='m'});if(em&&S.fight)S.fight.plus.push({c:em,v:CARDS[em].l,side:'p',by:p.id});return;
    case 'infl2':var d=dado();log(p.name+' tira '+d);if(d>=5||(d===4&&mini(p)))chiedi({w:p.id,k:'giocatore',t:'A chi rubi?',chi:altri(p).filter(function(q){return oggetti(q).length}).map(function(q){return q.id}),poi:['ruba',p.id]},true);return;
    case 'cambia':var c=a[2];if(togli(p,c)){scarto(c);pesca(p,CARDS[c].d,1)}return;
    case 'mini2':chiedi({w:p.id,k:'carte',n:1,l:p.hand.filter(isOggetto),poi:['minieq',p.id],t:'Quale oggetto equipaggi?'},true);return;
    case 'minieq':if(has(p.hand,a[2])){togli(p,a[2]);p.play.push(a[2]);p.cheat.push(a[2])}return;
    case 'sacrificio':var it=a[2],v=(BASE[it]||0)+2;if(S.fight){butta(p,it);S.fight.plus.push({c:it,v:v,side:'p',by:p.id})}return;
  }
  _fai6(a);
};

/* ---------- equipaggiare ---------- */
function equipaggia(p,c){
  var why=limite(p,c);if(why)return why;
  var nuovo=has(p.hand,c);
  if(nuovo){togli(p,c);p.play.push(c)}else{var o=p.off.indexOf(c);if(o<0)return'';p.off.splice(o,1)}
  if(!nuovo)return'';
  var id=p.id;
  if(c===128||c===129||c===156)chiedi({w:id,k:'scarta',n:2,t:nome(c)+': scarta 2 carte'});
  if(c===155||c===157||c===158)giu(p,1);
  if(c>=155&&c<=158){var base=attive(p).find(isOggetto);p.on[c]=base}
  if(c===128){var a=vicino(p,-1),b=vicino(p,1);if(a!==b)chiedi({w:id,k:'scelta',t:'Tiara: di chi conti le carte?',o:[[a.name,['lato',id,-1]],[b.name,['lato',id,1]]]});else p.x.lato=1}
  if(c===133||c===134){var altro=oggetti(p).filter(function(x){return x!==c&&p.off.indexOf(x)<0});if(altro.length>1)chiedi({w:id,k:'perdi',n:altro.length-1,f:'equip_altri',t:'Puoi tenere un solo altro oggetto'});
    var extra=altro.length-1;if(extra>0){S.q.pop();altro.sort(function(x,y){return(BASE[y]||0)-(BASE[x]||0)}).slice(1).forEach(function(x){butta(p,x)})}}
  if(c===134)p.lv=Math.ceil(p.lv/2);
  if(c===135){oggetti(p).filter(function(x){return x!==c&&p.off.indexOf(x)<0}).forEach(function(x){butta(p,x)});chiedi({w:id,k:'giocatore',t:'Di chi copi il bonus?',chi:altri(p).map(function(q){return q.id}),poi:['specchio',id]})}
  return'';
}

/* chi può aiutare chi */
function noAiuto(w,h){
  if(maled(w,55))return'Con la Dissenteria niente aiuti';
  if(S.fight&&S.fight.mons.some(function(m){return m.c===44}))return'Contro Neo non si può chiedere aiuto';
  if(maled(w,50)&&w.sex!==h.sex)return'Maledizione: niente aiuto da chi è di sesso opposto';
  return'';
}
function aiuta(w,h){
  var an=S.players.find(function(q){return q.play.indexOf(149)>=0});
  if(an&&(an===h||an.x.sposo===h.id)&&an!==w&&an.x.sposo!==w.id){butta(an,149);S.players.forEach(function(q){delete q.x.sposo});log('L’anello di fidanzamento si rompe')}
  S.help=h.id;S.ask=[];
}
function puoMandare(p,c){
  if(c===8)return false;
  return c===23||(S.fight.mons.some(function(m){return m.c===36})&&p===vicino(cur(),-1))||p.hand.some(function(x){return ERRANTE.indexOf(x)>=0});
}
