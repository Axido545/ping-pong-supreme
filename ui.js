'use strict';
const SCREENS=['home','cups','tour','chests','skins','pass'],nf=n=>n.toLocaleString('fr-FR').replace(/\s/g,'\u00a0');
// bloc noir en perspective, veines dorées et éclats
const blockSVG=open=>`<svg viewBox="0 0 200 180" role="img" aria-label="Coffre en netherite"><defs><radialGradient id="nh"><stop offset="0" stop-color="#ffd23a" stop-opacity=".85"/><stop offset="1" stop-color="#ffd23a" stop-opacity="0"/></radialGradient></defs><ellipse cx="100" cy="94" rx="100" ry="88" fill="url(#nh)"/>
<path d="M34 54 100 84V166L34 134Z" fill="#2b262c"/><path d="M166 54 100 84V166L166 134Z" fill="#151217"/>
${open?`<path d="M34 54 100 26 166 54 100 84Z" fill="#fff6c4"/><path d="M34 54 100 84 166 54 192 0H8Z" fill="#ffe88a" opacity=".8"/>`:`<path d="M34 54 100 26 166 54 100 84Z" fill="#4a424c"/><path d="M58 54 100 36 142 54 100 73Z" fill="#38313a"/><path d="M58 54 100 36 104 38 64 56Z" fill="#a597a8"/>`}
<path d="M34 54 100 84 166 54M100 84V166" fill="none" stroke="#ffd23a" stroke-width="4" stroke-linejoin="round"/><path d="M34 54V134L100 166 166 134V54" fill="none" stroke="#5d525f" stroke-width="3" stroke-linejoin="round"/>
<path d="M46 72 60 78V92L74 98V114M50 122 64 128V112M154 76 140 82V100L124 108M148 124 132 131V120" fill="none" stroke="#6d616f" stroke-width="5"/><path d="M42 64 50 68V108L42 104Z" fill="#fff" opacity=".28"/>
<path d="M100 98 114 110 100 128 86 110Z" fill="#ffd23a"/><path d="M100 98V128L86 110Z" fill="#fff3b0"/>
<g fill="#fff"><path class="tw" d="M50 30 53 39 62 42 53 45 50 54 47 45 38 42 47 39Z"/><path class="tw b" d="M158 86 161 96 171 99 161 102 158 112 155 102 145 99 155 96Z"/><path class="tw c" d="M78 132 80 139 87 141 80 143 78 150 76 143 69 141 76 139Z"/></g></svg>`;
const chestSVG=(k,open)=>{if(k==='netherite')return blockSVG(open);const[c,d,l]=CHESTS[k].c;return`<svg viewBox="0 0 200 180" role="img" aria-label="${CHESTS[k].n}"><ellipse cx="100" cy="166" rx="84" ry="10" fill="#03183866"/>
${open?`<path d="M30 74 40 22Q100 2 160 22L170 74Z" fill="${d}"/><path d="M44 70 50 34Q100 18 150 34L156 70Z" fill="#2a1206"/><path d="M50 82 20 0H180L150 82Z" fill="#fff3b0" opacity=".75"/>`:`<path d="M22 84V66Q22 22 66 22H134Q178 22 178 66V84Z" fill="${c}"/><path d="M134 22Q178 22 178 66V84H150V60Q150 30 128 22Z" fill="${d}"/><path d="M40 40Q50 30 66 30H112" fill="none" stroke="${l}" stroke-width="6" stroke-linecap="round"/>`}
<path d="M22 84H178V150Q178 164 164 164H36Q22 164 22 150Z" fill="${c}"/><path d="M150 84H178V150Q178 164 164 164H150Z" fill="${d}"/>
<path d="M22 84H178V96H22Z" fill="${l}"/><path d="M44 96H58V164H44ZM142 96H156V164H142Z" fill="${l}"/>${open?'':`<path d="M44 26 58 22V84H44ZM142 22 156 27V84H142Z" fill="${l}"/>`}
<rect x="82" y="76" width="36" height="42" rx="8" fill="${l}"/><circle cx="100" cy="93" r="7" fill="#2a1206"/><path d="M97 95H103L105 109H95Z" fill="#2a1206"/></svg>`};
const nbSkins=()=>Object.keys(S.skins).length,totalC=()=>S.chests.bronze+S.chests.argent+S.chests.or+S.chests.diamant+S.chests.netherite;
const cf=n=>n<1e5?nf(n):n.toLocaleString('fr-FR',{notation:'compact',maximumFractionDigits:1});
function sync(){
  capCoins();
  document.querySelectorAll('[data-coins]').forEach(e=>e.textContent=S.inf?'Infini':nf(S.coins));
  $('nbC').textContent=cf(totalC());$('nbC').hidden=!totalC();$('nbS').textContent=`${nbSkins()}/${Object.keys(SKINS).length}`;
  const pc=allClaim();$('nbP').textContent=pc;$('nbP').hidden=!pc;
  $('mute').textContent=S.mute?'Son coupé':'Son activé';
  $('homeArt').innerHTML=`<img src="${paddle(S.eq).url()}" alt=""><h3>${SKINS[S.eq].n}</h3><p>${POWERS[SKINS[S.eq].p].n}</p>`;save();
}
function go(id){
  if(id==='cups'&&S.tour)id='tour';if(id==='tour'&&!S.tour)id='cups';
  $('hud').hidden=true;$('pause').hidden=true;G.on=false;SCREENS.forEach(s=>$(s).hidden=s!==id);({cups:cupsUI,tour:tourUI,chests:chestsUI,skins:skinsUI,pass:passUI}[id]||(()=>{}))();sync();$(id).scrollTop=0;
}
document.addEventListener('click',e=>{wake();const g=e.target.closest('[data-go]');if(g)go(g.dataset.go)});

// ---------- tournoi ----------
let cupImgs;
function cupsUI(){
  if(!cupImgs){const o=[VW,VH,F,CY,CZ,SA,CA,OY];VW=480;VH=300;CY=1.35;CZ=3.3;const a=Math.atan(CY/3.5);SA=Math.sin(a);CA=Math.cos(a);F=336;OY=165;
    cupImgs=CUPS.map((_,i)=>{const l=paintArena(i,VW,VH),c=l.b.getContext('2d');c.drawImage(l.t,0,0);c.drawImage(l.f,0,0);return l.b.toDataURL('image/jpeg',.85)});[VW,VH,F,CY,CZ,SA,CA,OY]=o}
  $('cupList').innerHTML=CUPS.map((c,i)=>{const lock=i>S.cup,sk=Object.keys(SKINS).find(k=>SKINS[k].cup===i);return`<div class="cup ${lock?'lock':''}"><img src="${cupImgs[i]}" alt=""><div><h3>${c.n}</h3><p>${lock?`Gagne d’abord la ${CUPS[i-1].n}.`:c.d}</p>
  <p class="row"><img src="${paddle(sk).url()}" alt="" style="width:52px;height:52px;flex:none;filter:none"><span style="flex:1">${S.skins[sk]?`Coupe gagnée ${S.won[i]} fois`:`À gagner : ${SKINS[sk].n}${i===3?S.won[3]?' et un coffre en netherite':' et un coffre en diamant':''}`}</span></p>
  <button class="main" data-cup="${i}" ${lock?'disabled':''}>${lock?'Verrouillée':'Jouer cette coupe'}</button></div></div>`}).join('');
}
$('cupList').onclick=e=>{const i=e.target.dataset.cup;if(i===undefined)return;const n=+i,boss=CUPS[n].boss,ids=Object.keys(CH).filter(k=>k!==boss).sort(()=>Math.random()-.5);
  // les plus faibles d'abord dans ta moitié de tableau, le champion de la coupe dans l'autre
  const reg=ids.filter(k=>CH[k].boss===undefined||CH[k].boss<n).slice(0,14),rest=ids.filter(k=>!reg.includes(k));while(reg.length<14)reg.push(rest.pop());
  reg.sort((a,z)=>CH[a].f-CH[z].f);const first=reg.splice(Math.floor(rnd(3)),1)[0];reg.sort(()=>Math.random()-.5);
  S.tour={cup:n,round:0,r:[['me',first,...reg,boss]],retry:true};go('tour')};
const nextOpp=()=>S.tour.r[S.tour.round][1];
function tourUI(){
  const T=S.tour;$('tourT').textContent=CUPS[T.cup].n;$('dropT').textContent='Abandonner';
  let h='';for(let c=0;c<5;c++){const n=16>>c,row=T.r[c];h+='<ol>'+Array.from({length:n},(_,i)=>{if(!row)return'<li><i></i></li>';const id=row[i],me=id==='me',out=T.r[c+1]&&!T.r[c+1].includes(id);
    return`<li class="${me?'me':''} ${out?'out':''}"><img src="${me?paddle(S.eq).url():face(id)}" alt="${c?(me?'Toi':CH[id].n):''}">${c?'':`<span>${me?'Toi':CH[id].n}</span>`}</li>`}).join('')+'</ol>'}
  $('brk').innerHTML=h;const o=CH[nextOpp()];
  $('next').innerHTML=`<p>${ROUNDS[T.round]}</p><img src="${face(nextOpp())}" alt=""><h3>${o.n}</h3><p>Son super coup : <b>${POWERS[o.p].n}</b></p><p>Match en ${T.round===3?11:7} points, avec 2 points d’écart.</p><button class="main" id="playT">Jouer le match</button><p>${T.retry?'Tu as droit à une revanche dans ce tournoi.':'Revanche déjà utilisée : pas le droit à l’erreur !'}</p>`;
  $('playT').onclick=()=>play(true);
}
$('dropT').onclick=e=>{if(e.target.textContent==='Abandonner'){e.target.textContent='Sûr ? Touche encore';return}S.tour=null;go('cups')};
function play(tour,again){
  SCREENS.forEach(s=>$(s).hidden=true);$('result').hidden=true;
  const T=S.tour,c=tour?T.cup:Math.min(S.cup,3),opp=tour?nextOpp():again||pick(Object.keys(CH).filter(k=>CH[k].boss===undefined||S.won[CH[k].boss]));
  const[lo,hi]=CUPS[c].lv,lv=tour?lerp(lo,hi,T.round/3):lerp(lo,hi,rnd(.8));
  startMatch({arena:tour?c:Math.floor(rnd(Math.min(4,S.cup+1))),opp,lv,to:tour&&T.round===3?11:7,cb:w=>ended(w,tour,c,opp)});
}
function ended(w,tour,c,opp){
  const T=S.tour,g=CUPS[c].gain;let coins=Math.round(((w?30:8)+G.sp*2)*g)+G.coins,ch=[],title=w?'Victoire !':'Défaite',txt=`${G.sp} à ${G.so} contre ${CH[opp].n}. Plus long échange : ${G.best} coups.`,btn='',art=face(opp,w?'sad':'win'),champ=null;
  if(w){ch.push(tour&&T.round===2?'argent':'bronze')}
  if(tour&&w){
    // les autres matchs du tour : le champion de la coupe gagne toujours les siens
    const cur=T.r[T.round],boss=CUPS[c].boss,nx=['me'];for(let i=2;i<cur.length;i+=2){const a=cur[i],z=cur[i+1];nx.push(a===boss||z===boss?boss:Math.random()<CH[a].f/(CH[a].f+CH[z].f)?a:z)}
    T.r.push(nx);T.round++;
    if(T.round===4){ch=c<3?['or']:S.won[3]?['netherite']:['diamant'];coins+=Math.round(150*g);S.won[c]++;S.cup=Math.max(S.cup,Math.min(3,c+1));champ=Object.keys(SKINS).find(k=>SKINS[k].cup===c);const neu=!S.skins[champ];S.skins[champ]=1;
      title='Champion !';txt=`Tu gagnes la ${CUPS[c].n} !`+(neu?` Nouvelle raquette : ${SKINS[champ].n}.`:'')+(neu&&c<3?` La ${CUPS[c+1].n} est ouverte.`:'');art=paddle(champ).url();S.tour=null;btn=neu?`<button data-eq="${champ}">L’équiper</button>`:''}
    else btn='<button class="main" data-go="tour">Voir le tableau</button>';
  }else if(tour){if(T.retry){T.retry=false;btn='<button class="main" data-re="t">Prendre ma revanche</button>';txt+=' Tu as droit à une revanche.'}else{S.tour=null;txt+=' Tu es éliminé du tournoi.';btn='<button class="main" data-go="cups">Nouveau tournoi</button>'}}
  else btn=`<button class="main" data-re="q">${w?'Nouveau match':'Revanche'}</button>`;
  const J=(w?60:20)+G.sp*5+(tour?15:0),Q=[];addXp(J);[['win',+w],['pts',G.sp],['perf',G.perf],['sup',G.sups],['rally',G.best],['tour',+(w&&tour)],['clean',+(w&&G.so<=3)]].forEach(q=>Q.push(...quest(...q)));
  S.coins+=coins;ch.forEach(k=>S.chests[k]++);$('hud').hidden=true;go('home');
  $('resBox').innerHTML=`<h2>${title}</h2><img src="${art}" alt="" width="150" height="150"><p>${txt}</p><div class="row"><span class="coin">+${nf(coins)}</span><span class="tok">+${J} jetons</span>${ch.map(k=>`<span class="row" style="gap:6px"><span style="width:56px;display:block">${chestSVG(k)}</span><b>${CHESTS[k].n}</b></span>`).join('')}</div>${Q.length?`<p>Quête réussie : ${Q.map(q=>`${q.d.toLowerCase()} (+${q.x} jetons)`).join(', ')}</p>`:''}<div class="row">${btn}${ch.length?`<button data-op="${ch[0]}">Ouvrir le coffre</button>`:''}<button class="dark" data-go="home">Accueil</button></div>`;
  $('resBox').onclick=e=>{const d=e.target.dataset;if(d.re)play(d.re==='t',w?0:opp);if(d.op){$('result').hidden=true;go(tour&&S.tour?'tour':'chests');openChest(d.op)}if(d.go)$('result').hidden=true;if(d.eq){S.eq=d.eq;sync();e.target.textContent='Équipée !';e.target.disabled=true}};
  $('result').hidden=false;
}
$('quick').onclick=()=>play(false);$('quit').onclick=()=>go(S.tour&&$('nO').textContent===CH[nextOpp()].n?'tour':'home');

// ---------- coffres ----------
function roll(k){
  const C=CHESTS[k];S.chests[k]--;const rich='commun'in C.o;if(rich)S.pity++;let q=rnd(100),r='commun';for(const x in C.o){if((q-=C.o[x])<0){r=x;break}}
  if(rich&&S.pity>=10&&(r==='commun'||r==='rare'))r='epique';if(r==='epique'||r==='legendaire')S.pity=0;
  const all=Object.keys(SKINS).filter(i=>SKINS[i].r===r&&i!=='classique'),neu=all.filter(i=>!S.skins[i]),id=neu.length&&Math.random()<.65?pick(neu):pick(all),isNew=!S.skins[id],c=Math.round(rnd(...C.coins))+(isNew?0:DUP[r]);
  S.skins[id]=1;S.coins+=c;quest('open',1);save();return{id,r,isNew,c};
}
function chestsUI(){
  $('openAll').hidden=totalC()<2;$('pity').textContent=`Raquette épique ou légendaire garantie dans ${10-S.pity} coffre${10-S.pity>1?'s':''} au plus.`;
  $('chestList').innerHTML=Object.entries(CHESTS).map(([k,C])=>`<div class="chest ${k}">${chestSVG(k)}<h3>${C.n}</h3><button class="main" data-op="${k}" ${S.chests[k]?'':'disabled'}>${S.chests[k]?`Ouvrir (${nf(S.chests[k])})`:'Aucun'}</button><button data-buy="${k}" ${S.coins<C.price?'disabled':''}>Acheter <span class="coin" style="margin-left:6px">${nf(C.price)}</span></button>
  <div class="odds">${Object.entries(C.o).filter(o=>o[1]).map(o=>`<span>${RAR[o[0]]}<b>${o[1]} %</b></span>`).join('')}</div></div>`).join('');
}
$('chestList').onclick=e=>{const d=e.target.closest('button')?.dataset;if(!d)return;if(d.op)openChest(d.op);if(d.buy&&S.coins>=CHESTS[d.buy].price){S.coins-=CHESTS[d.buy].price;S.chests[d.buy]++;tone(988,.1,.2,'square');tone(1319,.2,.2,'square',.08);chestsUI();sync()}};
const closeOpen=()=>{$('open').hidden=true;if(!$('chests').hidden)chestsUI();if(!$('skins').hidden)skinsUI();sync()};
function openChest(k){
  if(!S.chests[k])return;let n=0;const B=$('openBox');$('open').hidden=false;B.innerHTML=`<h2>${CHESTS[k].n}</h2><button id="chestB" style="background:none;box-shadow:none" aria-label="Ouvrir le coffre">${chestSVG(k)}</button><p>Touche le coffre 3 fois !</p>`;
  $('chestB').onclick=()=>{n++;SFX.knock(n);const s=B.querySelector('svg');s.classList.remove('shake');void s.getBoundingClientRect();s.classList.add('shake');if(n<3)return;$('chestB').disabled=true;$('chestB').style.opacity=1;$('chestB').innerHTML=chestSVG(k,true);
    setTimeout(()=>{const g=roll(k),sk=SKINS[g.id],lv=Math.min(3,Object.keys(RAR).indexOf(g.r));SFX.reveal(lv);if(lv===3)SFX.fanfare();
      B.innerHTML=`<div class="reveal" style="background:var(--${g.r})"><img src="${paddle(g.id).url()}" alt=""></div><span class="tag" style="background:var(--${g.r})">${RAR[g.r]}</span><h2>${sk.n}</h2><p>${POWERS[sk.p].n} : ${POWERS[sk.p].d.toLowerCase()}.</p><p>${g.isNew?'Nouvelle raquette !':'Tu l’as déjà : changée en pièces.'} <span class="coin" style="margin-left:8px">+${nf(g.c)}</span></p>
      <div class="row">${S.eq!==g.id?'<button class="main" id="eqB">Équiper</button>':''}${S.chests[k]?`<button id="moreB">Ouvrir le suivant (${nf(S.chests[k])})</button>`:''}<button class="dark" id="okB">Fermer</button></div>`;
      if($('eqB'))$('eqB').onclick=()=>{S.eq=g.id;closeOpen()};if($('moreB'))$('moreB').onclick=()=>openChest(k);$('okB').onclick=closeOpen;sync()},500)};
}
$('openAll').onclick=()=>{let c=0,nb=0;const got={};for(const k in CHESTS){
    let i=0;while(S.chests[k]&&i++<300){const g=roll(k);c+=g.c;nb++;(got[g.id]=got[g.id]||{n:0,neu:g.isNew}).n++}
    const m=S.chests[k],C=CHESTS[k];if(!m)continue;quest('open',m); // au-delà de 300 : le reste est calculé d'un coup, en moyenne
    let gain=m*(C.coins[0]+C.coins[1])/2;for(const r in C.o){const all=Object.keys(SKINS).filter(s=>SKINS[s].r===r&&s!=='classique'),q=m*C.o[r]/100;gain+=q*DUP[r];
      if(q)all.forEach(s=>{const x=got[s]=got[s]||{n:0,neu:!S.skins[s]};x.n+=Math.round(q/all.length);S.skins[s]=1})}
    S.chests[k]=0;nb+=m;gain=Math.round(gain);c+=gain;S.coins+=gain}
  SFX.reveal(3);const R=Object.keys(RAR);$('open').hidden=false;$('openBox').innerHTML=`<h2>${nf(nb)} coffres ouverts</h2><span class="coin">+${nf(c)}</span>${!S.inf&&S.coins>=MAXC?'<p>Tu as atteint le maximum de pièces du jeu !</p>':''}<div id="allList">${Object.keys(got).sort((a,z)=>R.indexOf(SKINS[z].r)-R.indexOf(SKINS[a].r)).map(i=>`<div style="background:var(--${SKINS[i].r})"><img src="${paddle(i).url()}" alt=""><br>${SKINS[i].n}<br>${got[i].neu?'Nouvelle !':'x'+cf(got[i].n)}</div>`).join('')}</div><button class="main" id="okB">Super !</button>`;$('okB').onclick=closeOpen;sync()};

// ---------- raquettes ----------
function skinsUI(){$('skinList').innerHTML=Object.entries(SKINS).map(([i,s])=>{const h=S.skins[i];return`<button class="skin ${h?'':'no'} ${S.eq===i?'eq':''}" data-s="${i}" ${h?'':'disabled'} style="opacity:1"><img src="${paddle(i).url()}" alt=""><b>${s.n}</b><span class="tag ${s.r}" style="background:var(--${s.r})">${RAR[s.r]}</span><small>${S.eq===i?'Équipée':h?POWERS[s.p].n:s.cup!==undefined?'Gagne la '+CUPS[s.cup].n:s.r==='pass'?'Dans le Pass, saison '+(PASS2.free.concat(PASS2.plus).some(r=>r.s===i)?2:1):s.r==='diamant'?'Dans le coffre en diamant':s.r==='ultime'?'Dans le coffre en netherite':'Dans les coffres'}</small></button>`}).join('')}
$('skinList').onclick=e=>{const c=e.target.closest('[data-s]');if(c){S.eq=c.dataset.s;SFX.hit(.5);const y=$('skins').scrollTop;skinsUI();sync();$('skins').scrollTop=y}};

$('mute').onclick=()=>{S.mute=!S.mute;wake();sync()};$('helpB').onclick=()=>$('help').hidden=false;$('helpOk').onclick=()=>{$('help').hidden=true;S.help=true;save()};
// ---------- pass ----------
let sea=1; // saison affichée : 0 ou 1
const PS=()=>PASSES[sea],SP=()=>sea?S.pass2:S.pass,addXp=x=>{S.pass.xp+=x;S.pass2.xp+=x}; // les jetons comptent pour les deux saisons
const allClaim=()=>{const k=sea;let n=0;for(sea=0;sea<2;sea++)n+=claimable().length;sea=k;return n};
function quest(t,v){const done=[];S.pass.q.forEach((q,j)=>{const Q=QUESTS[q.i];if(Q.t!==t||!v)return;q.n=Q.max?Math.max(q.n,v):q.n+v;
  if(q.n>=Q.m){done.push(Q);addXp(Q.x);const used=S.pass.q.map(a=>a.i);S.pass.q[j]={i:pick(QUESTS.map((_,i)=>i).filter(i=>!used.includes(i)&&!S.pass.q.some((a,b)=>b!==j&&QUESTS[a.i].t===QUESTS[i].t))),n:0}}});return done}
const passLv=()=>Math.min(PS().n,Math.floor(SP().xp/PS().step)),extraN=()=>Math.max(0,Math.floor((SP().xp-PS().n*PS().step)/PS().extra))-SP().extra;
function claimable(){const o=[];for(let i=0;i<passLv();i++){if(!SP().f.includes(i))o.push(['f',i]);if(SP().plus&&!SP().p.includes(i))o.push(['p',i])}return o}
const prize=(l,i)=>(l==='f'?PS().free:PS().plus)[i];
function claim(l,i){const r=prize(l,i);SP()[l].push(i);if(r.c)S.coins+=r.c;if(r.k)S.chests[r.k]+=r.n;if(r.s)S.skins[r.s]=1}
const prizeName=r=>r.c?nf(r.c)+' pièces':r.k?(r.n>1?r.n+' × ':'')+CHESTS[r.k].n:SKINS[r.s].n;
function passUI(keep){
  const P=SP(),lv=passLv(),full=lv>=PS().n,ex=extraN(),cl=claimable().length,x=$('track').scrollLeft,
  into=full?(P.xp-PS().n*PS().step)%PS().extra:P.xp%PS().step,of=full?PS().extra:PS().step;
  $('seasons').innerHTML=[1,0].map(i=>`<button class="${i===sea?'':'dark'}" data-sea="${i}" aria-pressed="${i===sea}">${PASSES[i].name}</button>`).join('');$('pass').classList.toggle('s2',sea===1);
  $('passTop').innerHTML=`<div class="phero"><img src="${paddle(PS().hero).url()}" alt=""><div><h3>${full?'Pass terminé !':`Case ${lv} sur ${PS().n}`}</h3><div class="bar"><i style="width:${into/of*100}%"></i><b>${into} / ${of} jetons</b></div>
    <p>${full?`Tu gagnes maintenant un coffre en or tous les ${PS().extra} jetons.`:`Gagne des jetons à chaque match et avec les quêtes. À la case ${PS().n} du Pass Plus : ${SKINS[PS().hero].n} !`}</p>
    <div class="row">${P.plus?'<b class="tag" style="background:var(--ball)">Pass Plus activé</b>':`<button class="main" id="plusB" ${S.coins<PS().price?'disabled':''}>Activer le Pass Plus <span class="coin" style="margin-left:6px">${nf(PS().price)}</span></button>`}${cl?`<button id="allP">Tout prendre (${cl})</button>`:''}${ex>0?`<button id="exP">Prendre ${ex>1?nf(ex)+' coffres':'le coffre'} en or</button>`:''}</div></div></div>
  <div class="quests">${S.pass.q.map(q=>{const Q=QUESTS[q.i];return`<div><b>${Q.d}</b><span class="tok">+${Q.x}</span><div class="bar"><i style="width:${q.n/Q.m*100}%"></i><b>${q.n} / ${Q.m}</b></div></div>`}).join('')}</div>`;
  const card=(l,i)=>{const r=prize(l,i),got=P[l].includes(i),ok=!got&&i<lv&&(l==='f'||P.plus);return`<button class="pz ${l} ${got?'got':ok?'ok':''} ${r.s?'star':''}" data-l="${l}" data-i="${i}" ${ok?'':'disabled'}>${r.c?'<span class="bigcoin"></span>':r.k?chestSVG(r.k):`<img src="${paddle(r.s).url()}" alt="">`}<span>${prizeName(r)}</span><b>${got?'Pris':ok?'Prendre':l==='p'&&!P.plus&&i<lv?'Pass Plus':''}</b></button>`};
  $('track').innerHTML=PS().free.map((_,i)=>`<div class="pc ${i<lv?'on':''}">${card('p',i)}<em>${i+1}</em>${card('f',i)}</div>`).join('');
  const w=$('track').children[1].offsetLeft-$('track').children[0].offsetLeft,first=claimable()[0];$('track').scrollLeft=keep===true?x:Math.max(0,((first?first[1]:lv)-1)*w);
  if($('plusB'))$('plusB').onclick=()=>{if(S.coins<PS().price)return;S.coins-=PS().price;P.plus=1;SFX.fanfare();passUI(true);sync()};
  if($('allP'))$('allP').onclick=()=>{const L=claimable(),sum={c:0};L.forEach(([l,i])=>{const r=prize(l,i);claim(l,i);if(r.c)sum.c+=r.c;else if(r.k)sum[r.k]=(sum[r.k]||0)+r.n});SFX.reveal(3);
    const sk=L.map(([l,i])=>prize(l,i).s).filter(Boolean);$('open').hidden=false;$('openBox').innerHTML=`<h2>Récompenses du pass</h2>${sk.map(s=>`<div class="reveal" style="background:var(--pass)"><img src="${paddle(s).url()}" alt="" style="width:150px;height:150px"></div><h3>${SKINS[s].n}</h3>`).join('')}<div class="row">${sum.c?`<span class="coin">+${nf(sum.c)}</span>`:''}${Object.keys(sum).filter(k=>k!=='c').map(k=>`<b>${sum[k]} × ${CHESTS[k].n}</b>`).join('')}</div><button class="main" id="okB">Super !</button>`;$('okB').onclick=closeOpen;passUI(true);sync()};
  if($('exP'))$('exP').onclick=()=>{S.chests.or+=ex;P.extra+=ex;SFX.reveal(2);passUI(true);sync()};
}
$('track').onclick=e=>{const c=e.target.closest('.ok');if(!c)return;const l=c.dataset.l,i=+c.dataset.i,r=prize(l,i);claim(l,i);
  if(r.s){SFX.fanfare();$('open').hidden=false;const k=SKINS[r.s];$('openBox').innerHTML=`<div class="reveal" style="background:var(--pass)"><img src="${paddle(r.s).url()}" alt=""></div><h2>${k.n}</h2><p>${POWERS[k.p].n} : ${POWERS[k.p].d.toLowerCase()}.</p><div class="row"><button class="main" id="eqB">Équiper</button><button class="dark" id="okB">Fermer</button></div>`;$('eqB').onclick=()=>{S.eq=r.s;closeOpen()};$('okB').onclick=closeOpen}else SFX.reveal(1);
  passUI(true);sync()};
$('seasons').onclick=e=>{const d=e.target.dataset.sea;if(d!==undefined){sea=+d;passUI()}};
$('trL').onclick=()=>$('track').scrollLeft-=$('track').clientWidth*.8;$('trR').onclick=()=>$('track').scrollLeft+=$('track').clientWidth*.8;

// ---------- codes ----------
$('codeB').onclick=()=>{$('codes').hidden=false;$('codeMsg').textContent='';$('codeI').value='';$('codeI').focus()};$('codeX').onclick=()=>$('codes').hidden=true;
$('codeF').onsubmit=e=>{e.preventDefault();const k=$('codeI').value.trim().toLowerCase(),c=Object.hasOwn(CODES,k)&&CODES[k],m=$('codeMsg');
  if(!c){m.textContent='Ce code n’existe pas.';SFX.lose();return}if(S.codes[k]){m.textContent='Tu as déjà utilisé ce code.';SFX.lose();return}
  S.codes[k]=1;S.coins+=c.coins||0;if(c.inf)S.inf=1;if(c.skins)Object.keys(SKINS).forEach(k=>S.skins[k]=1);if(c.pass){S.pass.xp=Math.max(S.pass.xp,PASSES[0].n*PASSES[0].step);S.pass.plus=1}for(const x in c.chests)S.chests[x]+=c.chests[x];m.textContent=`Bravo ! ${c.pass||c.inf||c.skins?"Tu as : ":"+"}${c.t}`;$('codeI').value='';SFX.fanfare();sync()};
resize();go('home');if(!S.help)$('help').hidden=false;
