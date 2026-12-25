'use strict';
// ---------- outils ----------
const $=i=>document.getElementById(i),TAU=Math.PI*2;
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const seeded=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const disc=(c,x,y,r,f)=>{c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
const oval=(c,x,y,a,b,f,rot=0)=>{c.fillStyle=f;c.beginPath();c.ellipse(x,y,a,b,rot,0,TAU);c.fill()};
const poly=(c,pts,f)=>{c.fillStyle=f;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill()};
const line=(c,pts,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()};
const bg=(c,a,b=a)=>{const g=c.createLinearGradient(-70,-100,70,100);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(-110,-110,220,220)};
const star=(c,x,y,r,f,n=5,k=.45)=>poly(c,Array.from({length:n*2},(_,i)=>{const a=i*Math.PI/n-Math.PI/2,q=i%2?r*k:r;return[x+Math.cos(a)*q,y+Math.sin(a)*q]}),f);

// ---------- super coups ----------
const POWERS={
  smash:{n:'Super smash',d:'Un smash très rapide'},
  feu:{n:'Boule de feu',d:'La balle la plus rapide du jeu'},
  gel:{n:'Coup de gel',d:'Ralentit l’adversaire'},
  zigzag:{n:'Éclair zigzag',d:'La balle zigzague dans l’air'},
  fantome:{n:'Balle fantôme',d:'La balle devient presque invisible'},
  courbe:{n:'Trou noir',d:'La balle tourne en plein vol'},
  or:{n:'Smash en or',d:'Super smash qui rapporte 15 pièces'},
  diamant:{n:'Éclat de diamant',d:'Une balle ultra rapide qui zigzague'},
  ultime:{n:'Coup ultime',d:'Ultra rapide, ralentit l’adversaire et rapporte 1 000 pièces'},
  tsunami:{n:'Tsunami',d:'Une vague ultra rapide qui tourne et ralentit l’adversaire'}
};
// ---------- raquettes : rareté, pouvoir, couleurs de traînée, motif (cercle de rayon 100) ----------
const RAR={commun:'Commune',rare:'Rare',epique:'Épique',legendaire:'Légendaire',pass:'Pass',diamant:'Diamant',ultime:'Ultime',champion:'Champion'};
const dots=(c,n,r,cols,seed=7)=>{const q=seeded(seed);for(let i=0;i<n;i++)disc(c,q()*200-100,q()*200-100,r*(.6+q()*.7),cols[i%cols.length])};
const tent=(c,a,b,e,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...b,...e);c.stroke()}; // tentacule
// facettes taillées : t = teintes claire, moyenne, foncée, ombre
const gem=(c,[a,m,d,o])=>{bg(c,m,o);const P=(r,i,k=0)=>{const g=(i+k)*TAU/8-TAU/16-Math.PI/2;return[Math.cos(g)*r,Math.sin(g)*r]},sh=[a,'#ffffff',a,m,d,o,d,m];
  for(let i=0;i<8;i++){poly(c,[P(112,i),P(112,i+1),P(74,i,.5)],sh[i]);poly(c,[P(112,i+1),P(74,i,.5),P(74,i,1.5)],sh[(i+3)%8]);poly(c,[P(74,i,.5),P(74,i,1.5),P(44,i+1)],sh[(i+1)%8]);poly(c,[P(74,i,.5),P(44,i),P(44,i+1)],sh[(i+6)%8])}
  poly(c,[0,1,2,3,4,5,6,7].map(i=>P(44,i)),a);poly(c,[P(44,6),P(44,7),P(44,0),P(44,1)],'#ffffffb0');
  for(let i=0;i<8;i++){line(c,[P(44,i),P(44,i+1)],'#ffffffcc',2);line(c,[P(74,i,.5),P(74,i,1.5)],'#ffffff80',2)}star(c,-42,-46,32,'#fff',4,.14);star(c,50,34,22,'#fff',4,.14);star(c,20,-70,14,'#fff',4,.14)};
const SKINS={
  classique:{n:'Classique',r:'commun',p:'smash',t:['#fff'],d:c=>bg(c,'#ee3a4c','#c0152b')},
  ocean:{n:'Océan',r:'commun',p:'smash',t:['#7fd4ff'],d:c=>{bg(c,'#38b6ff','#0a57b8');for(let y=-70;y<110;y+=38)for(let x=-110;x<110;x+=44){c.strokeStyle='#ffffffb0';c.lineWidth=7;c.beginPath();c.arc(x+22,y,22,Math.PI,0);c.stroke()}}},
  citron:{n:'Citron',r:'commun',p:'smash',t:['#ffe53b'],d:c=>{bg(c,'#ffe53b','#f7c600');disc(c,0,0,84,'#fff8c9');for(let i=0;i<8;i++){c.save();c.rotate(i*TAU/8);poly(c,[[0,-8],[25,-66],[0,-76],[-25,-66]],'#ffdc1f');c.restore()}}},
  pasteque:{n:'Pastèque',r:'commun',p:'smash',t:['#ff5a6e','#3fbf57'],d:c=>{bg(c,'#1f9440');disc(c,0,0,86,'#d9f7c0');disc(c,0,0,77,'#ff4d63');for(let i=0;i<14;i++){const a=i*2.4,r=18+i*3.6;oval(c,Math.cos(a)*r,Math.sin(a)*r,4,8,'#2b1216',a+1.57)}}},
  damier:{n:'Damier',r:'commun',p:'smash',t:['#fff','#222'],d:c=>{bg(c,'#fff');c.fillStyle='#17181c';for(let x=-4;x<4;x++)for(let y=-4;y<4;y++)if((x+y)&1)c.fillRect(x*28,y*28,28,28)}},
  foot:{n:'Ballon',r:'commun',p:'smash',t:['#fff'],d:c=>{bg(c,'#fff','#d5dce6');const P=(x,y,r,o)=>poly(c,[0,1,2,3,4].map(i=>[x+Math.cos(i*TAU/5+o)*r,y+Math.sin(i*TAU/5+o)*r]),'#17181c');P(0,0,33,-1.57);for(let i=0;i<5;i++){const a=i*TAU/5-1.57;line(c,[[Math.cos(a)*33,Math.sin(a)*33],[Math.cos(a)*66,Math.sin(a)*66]],'#17181c',5);P(Math.cos(a)*94,Math.sin(a)*94,32,a+3.14)}}},
  donut:{n:'Donut',r:'rare',p:'smash',t:['#ff8fc7','#ffe14d','#6fe3ff'],d:c=>{bg(c,'#e8a75a','#c47d32');disc(c,0,0,88,'#ff7fbf');const q=seeded(11);for(let i=0;i<34;i++){const a=q()*TAU,r=38+q()*44;c.save();c.translate(Math.cos(a)*r,Math.sin(a)*r);c.rotate(q()*6);c.fillStyle=['#fff','#ffe14d','#6fe3ff','#8b5cf6'][i%4];c.fillRect(-7,-2.5,14,5);c.restore()}disc(c,0,0,28,'#c47d32');disc(c,0,3,22,'#7a4514')}},
  pizza:{n:'Pizza',r:'rare',p:'gel',t:['#ffcf4a','#e23b2e'],d:c=>{bg(c,'#d98a3a','#b5651d');disc(c,0,0,85,'#ffcf4a');for(let i=0;i<4;i++)line(c,[[Math.cos(i*.785)*-86,Math.sin(i*.785)*-86],[Math.cos(i*.785)*86,Math.sin(i*.785)*86]],'#e0a020',4);[[-35,-42],[38,-38],[2,8],[-48,24],[46,34],[-6,62]].forEach(p=>{disc(c,p[0],p[1],18,'#c92a22');disc(c,p[0]-4,p[1]-4,9,'#e8554a')});[[-10,-60],[62,0],[20,42],[-66,-12]].forEach(p=>oval(c,p[0],p[1],10,5,'#2f8f3d',p[0]))}},
  cookie:{n:'Cookie',r:'rare',p:'smash',t:['#d79a55','#5a3015'],d:c=>{bg(c,'#e0a660','#b97836');dots(c,26,5,['#c98a45'],3);[[-40,-50],[25,-60],[60,-10],[0,-8],[-62,10],[-22,45],[38,45],[10,80]].forEach((p,i)=>{oval(c,p[0],p[1],16,13,'#4a2510',i);oval(c,p[0]-4,p[1]-4,5,3,'#8a5230',i)})}},
  disco:{n:'Disco',r:'rare',p:'zigzag',t:['#ff4fd8','#4fe3ff','#fff04f'],d:c=>{const q=seeded(5);for(let x=-5;x<5;x++)for(let y=-5;y<5;y++){c.fillStyle=`hsl(${190+q()*150} 85% ${50+q()*35}%)`;c.fillRect(x*22,y*22,20,20)}star(c,-38,-42,30,'#fff',4,.15);star(c,42,30,20,'#fff',4,.15)}},
  camo:{n:'Camouflage',r:'rare',p:'fantome',t:['#7c9a4e','#3f5a2b'],d:c=>{bg(c,'#7c9a4e');const q=seeded(21);for(let i=0;i<22;i++)oval(c,q()*200-100,q()*200-100,34*q()+14,18*q()+9,['#3f5a2b','#a9b36a','#59452c'][i%3],q()*3)}},
  arcenciel:{n:'Arc-en-ciel',r:'rare',p:'smash',t:['#ff4d4d','#ffb020','#ffe53b','#4cd964','#38b6ff','#a55eea'],d:c=>{bg(c,'#aee6ff');['#ff4d4d','#ff9a2e','#ffe53b','#4cd964','#38b6ff','#a55eea'].forEach((k,i)=>disc(c,0,75,150-i*19,k));disc(c,0,75,36,'#aee6ff');[[-60,72],[-35,62],[60,72],[36,62]].forEach(p=>disc(c,p[0],p[1],24,'#fff'))}},
  glace:{n:'Banquise',r:'epique',p:'gel',t:['#dff7ff','#7fdcff'],d:c=>{bg(c,'#c9f3ff','#3aa7e8');poly(c,[[-100,-20],[-20,-90],[10,0],[-60,60]],'#ffffff66');poly(c,[[20,100],[100,-30],[60,-60],[10,10]],'#ffffff40');for(let i=0;i<6;i++){c.save();c.rotate(i*TAU/6);line(c,[[0,0],[0,-74]],'#fff',9);line(c,[[-18,-62],[0,-44],[18,-62]],'#fff',8);c.restore()}}},
  eclair:{n:'Tonnerre',r:'epique',p:'zigzag',t:['#fff36b','#6ea8ff'],d:c=>{bg(c,'#4b3fd1','#1c1466');line(c,[[-90,-30],[-62,-46],[-55,-10],[-78,24]],'#8fb7ff',4);line(c,[[90,20],[66,34],[60,0],[80,-34]],'#8fb7ff',4);poly(c,[[22,-92],[-44,14],[-6,14],[-24,92],[48,-22],[8,-22]],'#ffe53b')}},
  fantome:{n:'Revenant',r:'epique',p:'fantome',t:['#d8c9ff','#8e7bd6'],d:c=>{bg(c,'#6b52c8','#2a1c63');c.fillStyle='#f4efff';c.beginPath();c.arc(0,-14,52,Math.PI,0);c.lineTo(52,62);[34,17,0,-17,-34,-52].forEach((x,i)=>c.lineTo(x,i%2?66:46));c.closePath();c.fill();oval(c,-18,-14,9,14,'#2a1c63');oval(c,18,-14,9,14,'#2a1c63');oval(c,0,18,10,12,'#2a1c63')}},
  robot:{n:'Robot',r:'epique',p:'smash',t:['#5dffb0','#b7c4d1'],d:c=>{bg(c,'#c3ced9','#7f8ea0');c.fillStyle='#223140';c.beginPath();c.roundRect(-66,-46,132,66,18);c.fill();disc(c,-30,-13,17,'#5dffb0');disc(c,30,-13,17,'#5dffb0');disc(c,-30,-13,7,'#fff');disc(c,30,-13,7,'#fff');for(let i=-2;i<3;i++){c.fillStyle='#223140';c.fillRect(i*18-6,40,12,22)}[[-62,-66],[62,-66],[-74,44],[74,44]].forEach(p=>disc(c,p[0],p[1],7,'#5d6b7b'))}},
  requin:{n:'Requin',r:'epique',p:'courbe',t:['#7fd4ff','#fff'],d:c=>{bg(c,'#5f83a3','#3d5c78');oval(c,0,62,88,62,'#e6eef5');c.fillStyle='#7c1226';c.beginPath();c.ellipse(0,46,62,38,0,0,TAU);c.fill();for(let i=-3;i<=3;i++){poly(c,[[i*17-9,14+i*i*1.3],[i*17+9,14+i*i*1.3],[i*17,36]],'#fff');poly(c,[[i*17-9,79-i*i*1.3],[i*17+9,79-i*i*1.3],[i*17,58]],'#fff')}disc(c,-46,-30,11,'#10202e');disc(c,46,-30,11,'#10202e');disc(c,-43,-34,4,'#fff');disc(c,49,-34,4,'#fff')}},
  lave:{n:'Volcan',r:'legendaire',p:'feu',t:['#ffe14d','#ff8a1f','#ff3b1f'],d:c=>{bg(c,'#ffb11f','#ff3b1f');const q=seeded(33);for(let x=-2;x<3;x++)for(let y=-2;y<3;y++){const X=x*46+(y&1?22:0),Y=y*42,n=6;poly(c,Array.from({length:n},(_,i)=>{const r=17+q()*7;return[X+Math.cos(i*TAU/n)*r,Y+Math.sin(i*TAU/n)*r]}),'#2a1013')}poly(c,[[-30,70],[-44,10],[-20,24],[-8,-62],[20,-4],[34,-22],[40,40],[24,74]],'#ff8a1f');poly(c,[[-12,72],[-20,34],[-4,40],[4,-8],[18,34],[14,72]],'#ffe97a')}},
  galaxie:{n:'Galaxie',r:'legendaire',p:'courbe',t:['#c77bff','#5df0ff','#fff'],d:c=>{bg(c,'#241066','#0a0526');for(let i=0;i<150;i++){const a=i*.11,r=i*.62;[0,Math.PI].forEach(o=>disc(c,Math.cos(a+o)*r,Math.sin(a+o)*r*.8,7-i*.03,`hsl(${270+i*.6} 90% ${74-i*.16}%)`))}disc(c,0,0,15,'#fff');const q=seeded(9);for(let i=0;i<40;i++)disc(c,q()*200-100,q()*200-100,1+q()*2.4,'#fff')}},
  dragon:{n:'Dragon',r:'legendaire',p:'feu',t:['#54f08a','#ffe14d'],d:c=>{bg(c,'#0c5a3a');for(let y=-5;y<6;y++)for(let x=-5;x<6;x++){const X=x*36+(y&1?18:0),Y=-y*22;disc(c,X,Y,20,'#083f29');disc(c,X,Y-3,17,(x+y)%3?'#1fae67':'#35d17f')}oval(c,0,0,48,30,'#ffdc3b');oval(c,0,0,10,29,'#1a1206');oval(c,-5,-12,4,7,'#fff')}},
  or:{n:'Or royal',r:'legendaire',p:'or',t:['#ffe88a','#ffb020'],d:c=>{bg(c,'#fff0a0','#d98a00');poly(c,[[-100,20],[20,-100],[60,-100],[-100,60]],'#ffffff70');poly(c,[[-58,44],[-66,-34],[-30,0],[0,-56],[30,0],[66,-34],[58,44]],'#a85f00');poly(c,[[-50,36],[-57,-20],[-29,8],[0,-42],[29,8],[57,-20],[50,36]],'#ffd84a');disc(c,0,16,9,'#e3243b');disc(c,-32,20,6,'#38b6ff');disc(c,32,20,6,'#38b6ff')}},
  diamant:{n:'Diamant',r:'diamant',p:'diamant',t:['#fff','#9ff0ff','#4fc8ff'],d:c=>gem(c,['#d6faff','#86e4ff','#3db4ee','#1c7fc4'])},
  diamantrose:{n:'Diamant rose',r:'diamant',p:'diamant',t:['#fff','#ffc2e6','#ff6fbe'],d:c=>gem(c,['#ffe3f4','#ffa6d9','#f45fae','#b92f80'])},
  diamantnoir:{n:'Diamant noir',r:'diamant',p:'diamant',t:['#fff','#9aa6c4','#3a4260'],d:c=>gem(c,['#aab5d2','#5c6788','#2c3350','#10142a'])},
  ultime:{n:'L’Ultime en or',r:'ultime',p:'ultime',gold:1,t:['#fff','#ffe88a','#ffb020'],d:c=>{bg(c,'#fff3b0','#d98a00');for(let i=0;i<16;i++){c.save();c.rotate(i*TAU/16);poly(c,[[0,0],[-11,-150],[11,-150]],i%2?'#fff6c4':'#f0a818');c.restore()}
    disc(c,0,0,67,'#a86400');disc(c,0,0,62,'#1d1a20');for(let i=0;i<8;i++){const a=i*TAU/8+.39;disc(c,Math.cos(a)*53,Math.sin(a)*53,5,'#ffd84a')}star(c,0,3,46,'#b87400');star(c,0,0,45,'#ffd23a');poly(c,[[0,-45],[-11,-14],[0,0]],'#fff3b0');poly(c,[[0,0],[-43,-14],[-17,6]],'#fff3b0');star(c,0,0,15,'#fff');star(c,-50,-54,30,'#fff',4,.14);star(c,58,46,24,'#fff',4,.14)}},
  cassette:{n:'Cassette rétro',r:'pass',p:'zigzag',t:['#ff7a3d','#ffe14d','#19b5a5'],d:c=>{bg(c,'#19b5a5','#0d7f86');['#ffe14d','#ff9a3d','#e3243b'].forEach((k,i)=>{c.fillStyle=k;c.fillRect(-110,48+i*14,220,14)});c.fillStyle='#22252e';c.beginPath();c.roundRect(-72,-52,144,92,12);c.fill();c.fillStyle='#fff4d6';c.beginPath();c.roundRect(-60,-42,120,54,7);c.fill();c.fillStyle='#ff7a3d';c.fillRect(-60,-34,120,9);c.fillStyle='#22252e';c.beginPath();c.roundRect(-46,-20,92,28,14);c.fill();[-30,30].forEach(x=>{disc(c,x,-6,11,'#fff');star(c,x,-6,9,'#22252e',6,.5)});poly(c,[[-38,40],[-30,20],[30,20],[38,40]],'#4a4f5e')}},
  neon:{n:'Néon',r:'pass',p:'smash',t:['#ff3df0','#3dfcff'],d:c=>{bg(c,'#1b1030','#090512');for(let i=-5;i<6;i++){line(c,[[i*22,-110],[i*22,110]],'#5a2a8c',2);line(c,[[-110,i*22],[110,i*22]],'#5a2a8c',2)}const T=[[0,-62],[58,42],[-58,42],[0,-62]];line(c,T,'#ff3df055',22);line(c,T,'#ff3df0',10);line(c,T,'#ffd6fb',3);c.lineWidth=16;c.strokeStyle='#3dfcff55';c.beginPath();c.arc(0,8,24,0,TAU);c.stroke();c.lineWidth=7;c.strokeStyle='#3dfcff';c.stroke();c.lineWidth=2;c.strokeStyle='#fff';c.stroke()}},
  licorne:{n:'Licorne',r:'pass',p:'courbe',t:['#ff9ad5','#ffe88a','#8fe3ff','#c9a5ff'],d:c=>{bg(c,'#ffd1ec','#b9a4ff');star(c,-66,-48,13,'#fff');star(c,68,38,11,'#fff');star(c,60,-58,8,'#fff');['#ff6fb5','#ffb347','#5dd6e8','#9b6bff'].forEach((k,i)=>oval(c,38-i*3,-40+i*28,30,22,k,.5));poly(c,[[-16,-46],[-34,-100],[8,-56]],'#ffc93a');line(c,[[-22,-64],[-2,-66]],'#d98a00',4);poly(c,[[14,-54],[30,-82],[36,-46]],'#fff');oval(c,2,-8,40,50,'#fff');oval(c,-26,26,34,25,'#fff',.35);oval(c,24,46,30,48,'#fff',-.2);oval(c,-36,32,20,15,'#ffc2dc',.35);disc(c,-46,28,4,'#8c4a6b');disc(c,-10,-14,9,'#3a2350');disc(c,-13,-18,3,'#fff');['#ff6fb5','#5dd6e8'].forEach((k,i)=>oval(c,2+i*18,-50+i*4,17,12,k,.3))}},
  phenix:{n:'Phénix',r:'pass',p:'feu',t:['#fff3b0','#ffb11f','#ff4a1f'],d:c=>{bg(c,'#7a0f1f','#2c0512');[[1.05,'#ff4a1f'],[.82,'#ff9a1f'],[.55,'#ffe14d']].forEach(([k,f])=>{[-1,1].forEach(s=>poly(c,[[0,30*k],[s*30*k,10*k],[s*52*k,30*k],[s*58*k,2*k],[s*84*k,10*k],[s*80*k,-22*k],[s*98*k,-30*k],[s*78*k,-78*k],[s*44*k,-40*k],[s*14*k,-22*k],[0,-10*k]],f));poly(c,[[-14*k,10*k],[-26*k,78*k],[-8*k,60*k],[0,96*k],[8*k,60*k],[26*k,78*k],[14*k,10*k]],f)});oval(c,0,0,15,30,'#ffe14d');disc(c,0,-34,16,'#ffe14d');poly(c,[[-5,-46],[-12,-74],[0,-58],[4,-82],[8,-46]],'#ff9a1f');poly(c,[[-6,-30],[6,-30],[0,-16]],'#e3243b');disc(c,-6,-37,3.4,'#2c0512');disc(c,6,-37,3.4,'#2c0512')}},
  pieuvre:{n:'Pieuvre',r:'pass',p:'gel',t:['#ff9ec4','#ffd6e6'],d:c=>{bg(c,'#2fc4d6','#0c6f9c');for(let i=0;i<6;i++){const x=-60+i*24,s=i<3?-1:1;tent(c,[x*.6,20],[x+s*8,60],[x+s*22,88-Math.abs(x)*.3],16,'#e8508c')}oval(c,0,-14,54,52,'#ff7fae');oval(c,-16,-34,20,12,'#ffb5d0',-.5);disc(c,-20,-6,14,'#fff');disc(c,20,-6,14,'#fff');disc(c,-17,-4,7,'#2a1030');disc(c,23,-4,7,'#2a1030');c.strokeStyle='#8c2352';c.lineWidth=5;c.beginPath();c.arc(1,12,12,.3,2.8);c.stroke();[[-74,-50,8],[70,-60,6],[78,-30,4]].forEach(p=>{c.strokeStyle='#ffffffb0';c.lineWidth=3;c.beginPath();c.arc(...p,0,TAU);c.stroke()})}},
  carte:{n:'Carte au trésor',r:'pass',p:'or',t:['#f3d08a','#e3243b'],d:c=>{bg(c,'#f6dca0','#d9a95a');poly(c,[[-110,-110],[-20,-110],[-44,-66],[-86,-40],[-110,-52]],'#8fc7b0');poly(c,[[110,20],[62,34],[48,72],[74,110],[110,110]],'#8fc7b0');c.setLineDash([13,12]);c.strokeStyle='#7a4a1c';c.lineWidth=7;c.beginPath();c.moveTo(-66,58);c.bezierCurveTo(-60,-10,0,60,8,4);c.bezierCurveTo(12,-24,26,-30,38,-36);c.stroke();c.setLineDash([]);line(c,[[30,-62],[62,-30]],'#e3243b',13);line(c,[[62,-62],[30,-30]],'#e3243b',13);disc(c,-46,2,19,'#7a4a1c');disc(c,-46,2,15,'#fbeac2');poly(c,[[-46,-12],[-41,2],[-51,2]],'#e3243b');poly(c,[[-46,16],[-41,2],[-51,2]],'#7a4a1c');disc(c,-66,60,7,'#7a4a1c')}},
  coquillage:{n:'Coquillage nacré',r:'pass',p:'courbe',t:['#ffe3f0','#c8f4ff','#fff3c4'],d:c=>{bg(c,'#5fd0c8','#1f8fa8');const n=9,A=i=>-Math.PI/2+(i-n/2)*.3;for(let i=0;i<n;i++){const m=(A(i)+A(i+1))/2;poly(c,[[0,64],[Math.cos(A(i))*118,64+Math.sin(A(i))*118],[Math.cos(A(i+1))*118,64+Math.sin(A(i+1))*118]],i%2?'#ffd9ea':'#fff3f8');disc(c,Math.cos(m)*118,64+Math.sin(m)*118,18,i%2?'#ffd9ea':'#fff3f8')}for(let i=1;i<n;i++)line(c,[[0,64],[Math.cos(A(i))*116,64+Math.sin(A(i))*116]],'#e79ac0',3);oval(c,0,62,30,16,'#ffc2dc');disc(c,0,38,18,'#d9e6f5');disc(c,-2,36,15,'#fff');disc(c,5,43,5,'#c8d8ee')}},
  corsaire:{n:'Corsaire',r:'pass',p:'feu',t:['#fff','#e3243b','#22222c'],d:c=>{bg(c,'#2b2b38','#0e0e16');[[-1],[1]].forEach(([s])=>{line(c,[[-62*s,-10],[58*s,72]],'#c9d2de',11);line(c,[[40*s,78],[66*s,50]],'#ffb020',9);line(c,[[56*s,70],[70*s,84]],'#8a4b1f',11)});oval(c,0,-4,46,42,'#fff');c.fillStyle='#fff';c.beginPath();c.roundRect(-26,20,52,34,9);c.fill();oval(c,-18,2,13,14,'#17171f');oval(c,18,2,13,14,'#17171f');poly(c,[[0,14],[-7,27],[7,27]],'#17171f');[-13,0,13].forEach(x=>line(c,[[x,38],[x,52]],'#17171f',4));c.fillStyle='#e3243b';c.beginPath();c.ellipse(0,-14,48,40,0,Math.PI,0);c.fill();c.fillRect(-48,-20,96,10);poly(c,[[46,-20],[82,-34],[72,-14],[84,2]],'#e3243b');[[-22,-34],[4,-42],[26,-30]].forEach(p=>disc(c,p[0],p[1],5,'#fff'))}},
  kraken:{n:'Kraken',r:'pass',p:'tsunami',t:['#7dffe0','#1fb8b0','#fff'],d:c=>{bg(c,'#0b4a5c','#031420');[[[-90,100],[-104,-20],[-40,-74]],[[90,100],[104,-20],[40,-74]],[[-48,110],[-84,30],[-88,-34]],[[48,110],[84,30],[88,-34]]].forEach(([a,b,e],i)=>{tent(c,a,b,e,i<2?26:20,i<2?'#1b8f8a':'#147370');for(let t=.12;t<.95;t+=.14){const u=1-t;disc(c,u*u*a[0]+2*u*t*b[0]+t*t*e[0],u*u*a[1]+2*u*t*b[1]+t*t*e[1],5,'#9ff5dc')}});oval(c,0,16,46,58,'#22a89f');oval(c,0,6,36,24,'#02161c');oval(c,0,6,32,20,'#d8ff5a');oval(c,0,6,8,19,'#02161c');disc(c,-10,-2,4,'#fff');[[-20,48],[0,56],[20,48]].forEach(p=>poly(c,[[p[0]-8,p[1]-8],[p[0]+8,p[1]-8],[p[0],p[1]+10]],'#fff'))}},
  quartier:{n:'Star du quartier',r:'champion',p:'smash',t:['#fff','#e3243b'],cup:0,d:c=>{bg(c,'#1267d8','#073a80');star(c,0,2,78,'#fff');star(c,0,2,56,'#e3243b')}},
  plage:{n:'Roi de la plage',r:'champion',p:'gel',t:['#ffb36b','#4fe0d2'],cup:1,d:c=>{bg(c,'#ff6b8a','#ffb347');disc(c,0,12,46,'#fff0b0');c.fillStyle='#12a89d';c.fillRect(-110,28,220,90);for(let x=-90;x<110;x+=40)line(c,[[x,48],[x+14,42],[x+28,48]],'#fff',5);line(c,[[62,40],[52,-10],[34,-42]],'#5a2d16',9);for(let i=0;i<5;i++)oval(c,34+Math.cos(i*1.25-.4)*24,-44+Math.sin(i*1.25-.4)*14,26,7,'#0d6e3f',i*1.25-.4)}},
  brasier:{n:'Maître du volcan',r:'champion',p:'feu',t:['#ff3b1f','#111','#ffe14d'],cup:2,d:c=>{bg(c,'#38090f','#12040a');poly(c,[[-100,90],[-28,-28],[28,-28],[100,90]],'#6b1a1c');poly(c,[[-28,-28],[-16,20],[-6,-4],[4,48],[14,0],[28,-28]],'#ffb11f');star(c,0,-58,30,'#ffe14d',8,.5)}},
  supreme:{n:'La Suprême',r:'champion',p:'courbe',t:['#5df0ff','#ff5de0','#ffe14d'],cup:3,d:c=>{for(let i=0;i<24;i++){c.save();c.rotate(i*TAU/24);poly(c,[[0,0],[-20,-150],[20,-150]],`hsl(${i*15} 90% 60%)`);c.restore()}disc(c,0,0,58,'#0d0733');star(c,0,2,46,'#fff');star(c,0,2,26,'#ffb020')}}
};
const CHESTS={
  bronze:{n:'Coffre en bois',c:['#a8622a','#7a421a','#d9a25a'],price:100,coins:[15,40],o:{commun:70,rare:24,epique:5,legendaire:1}},
  argent:{n:'Coffre en argent',c:['#9fb3c8','#6d8299','#eef5fb'],price:250,coins:[40,90],o:{commun:40,rare:40,epique:16,legendaire:4}},
  or:{n:'Coffre en or',c:['#f7b41c','#c67c00','#fff0a0'],price:600,coins:[100,220],o:{commun:0,rare:45,epique:38,legendaire:17}},
  diamant:{n:'Coffre en diamant',c:['#7fe3ff','#2d9fdc','#ffffff'],price:5000000,coins:[50000,150000],o:{diamant:100}},
  netherite:{n:'Coffre en netherite',price:1000000000,coins:[1000000,5000000],o:{ultime:100}}
};
const DUP={commun:20,rare:50,epique:120,legendaire:300,diamant:1000000,ultime:500000000};
// ---------- pass : 30 cases de 100 jetons, une ligne gratuite et une ligne Plus (achetée en pièces du jeu) ----------
const PASS={name:'Saison 1',hero:'phenix',n:30,step:100,price:1500,extra:300,free:[],plus:[]};
for(let i=1;i<=PASS.n;i++){
  PASS.free.push(i===15?{s:'cassette'}:i===30?{k:'diamant',n:1}:i%10===0?{k:'or',n:1}:i%5===0?{k:'argent',n:i>20?2:1}:i%2?{c:80+i*20}:{k:'bronze',n:1+(i>15)});
  PASS.plus.push(i===10?{s:'neon'}:i===20?{s:'licorne'}:i===30?{s:'phenix'}:i===25?{k:'diamant',n:1}:i%5===0?{k:'or',n:2}:i%2?{c:200+i*50}:{k:'argent',n:1+(i>15)});
}
// saison 2 : 40 cases
const PASS2={name:'Saison 2 : les mers',hero:'kraken',n:40,step:100,price:3000,extra:300,free:[],plus:[]};
for(let i=1;i<=PASS2.n;i++){
  PASS2.free.push(i===20?{s:'pieuvre'}:i===40?{k:'diamant',n:2}:i%10===0?{k:'or',n:2}:i%5===0?{k:'argent',n:2}:i%2?{c:150+i*25}:{k:'bronze',n:i>20?3:2});
  PASS2.plus.push(i===10?{s:'carte'}:i===20?{s:'coquillage'}:i===30?{s:'corsaire'}:i===40?{s:'kraken'}:i===35?{k:'netherite',n:1}:i%5===0?{k:i>20?'diamant':'or',n:i>20?1:3}:i%2?{c:400+i*60}:{k:'argent',n:i>20?3:2});
}
const PASSES=[PASS,PASS2];
const QUESTS=[{t:'win',m:2,x:80,d:'Gagne 2 matchs'},{t:'pts',m:15,x:60,d:'Marque 15 points'},{t:'perf',m:10,x:60,d:'Fais 10 frappes parfaites'},{t:'sup',m:3,x:60,d:'Lance 3 super coups'},{t:'rally',m:10,x:80,max:1,d:'Réussis un échange de 10 coups'},{t:'open',m:3,x:50,d:'Ouvre 3 coffres'},{t:'tour',m:2,x:100,d:'Gagne 2 matchs de tournoi'},{t:'pts',m:30,x:120,d:'Marque 30 points'},{t:'rally',m:15,x:120,max:1,d:'Réussis un échange de 15 coups'},{t:'clean',m:1,x:100,d:'Gagne un match en laissant 3 points au plus'}];
// codes secrets : une seule fois par appareil
const CODES={roi:{skins:1,t:'toutes les raquettes du jeu'},pass:{pass:1,t:'pass de la saison 1 terminé, avec le Pass Plus'},merci:{inf:1,t:'argent infini'},ultime:{chests:{netherite:100000000000},t:'100 milliards de coffres en netherite'},aylan:{coins:100000000000000,t:'100 000 000 000 000 pièces'},tennis:{coins:100000000,t:'100 000 000 pièces'},kahil:{chests:{diamant:100},t:'100 coffres en diamant'}};

const paddleCache={};
function paddle(id){ // image 320x320, manche vers le bas ; plateau centré en (160,124), rayon 100
  if(paddleCache[id])return paddleCache[id];
  const k=mk(320,320),c=k.getContext('2d'),s=SKINS[id];c.translate(160,124);
  const wood=s.gold?['#b87400','#ffd23a','#fff0a0']:['#8a4b1f','#c98446','#dba062'];c.fillStyle=wood[0];c.beginPath();c.roundRect(-21,70,42,122,12);c.fill();
  c.fillStyle=wood[1];c.beginPath();c.roundRect(-21,70,27,122,12);c.fill();
  c.fillStyle=s.t[s.t.length-1]==='#fff'?'#e3243b':s.t[s.t.length-1];c.fillRect(-21,160,42,9);
  disc(c,0,0,108,wood[0]);disc(c,-2,-2,105,wood[2]);
  c.save();c.beginPath();c.arc(0,0,99,0,TAU);c.clip();s.d(c);
  c.fillStyle=wood[0];c.beginPath();c.moveTo(-60,110);c.quadraticCurveTo(0,62,60,110);c.fill();
  c.restore();
  c.strokeStyle='#ffffff59';c.lineWidth=8;c.beginPath();c.arc(0,0,86,3.4,4.5);c.stroke();
  k.url=()=>k._u||(k._u=k.toDataURL());return paddleCache[id]=k;
}

// ---------- adversaires ----------
const CH={
  tonton:{n:'Tonton Smash',s:'#f0b98d',b:'#2f9e44',h:'#8b8b8b',k:'court',x:['moustache'],r:'cookie',p:'smash',f:.25},
  mamie:{n:'Mamie Turbo',s:'#f3c7a5',b:'#b04fc4',h:'#e9e9ef',k:'chignon',x:['lunettes'],r:'donut',p:'smash',f:.45},
  leo:{n:'Léo la Fusée',s:'#c98a5b',b:'#ff7a1a',h:'#3a2212',k:'crete',x:[],r:'damier',p:'feu',f:.5},
  zoe:{n:'Zoé Zigzag',s:'#8d5a3a',b:'#ffd21f',h:'#1f130c',k:'couettes',x:[],r:'disco',p:'zigzag',f:.5},
  robo:{n:'Robo-Pong',s:'#b7c4d1',b:'#5d6b7b',h:'#e3243b',k:'antenne',x:['robot'],r:'robot',p:'smash',f:.6},
  nori:{n:'Ninja Nori',s:'#efc39a',b:'#23233a',h:'#23233a',k:'ninja',x:[],r:'camo',p:'fantome',f:.65},
  pirate:{n:'Pirate Filet',s:'#dba27a',b:'#8f1d2c',h:'#1c1c24',k:'pirate',x:['bandeau'],r:'requin',p:'courbe',f:.4},
  prof:{n:'Prof Effet',s:'#f5cfae',b:'#f4f6fa',h:'#ff8a3c',k:'fou',x:['lunettes'],r:'eclair',p:'courbe',f:.55},
  zorg:{n:'Zorg',s:'#7be26a',b:'#4b3fd1',h:'#7be26a',k:'alien',x:['trois'],r:'galaxie',p:'zigzag',f:.6},
  boo:{n:'Boo',s:'#eef0ff',b:'#dfe2ff',h:'#eef0ff',k:'drap',x:[],r:'fantome',p:'fantome',f:.5},
  chef:{n:'Chef Pizza',s:'#f2bd95',b:'#ffffff',h:'#fff',k:'toque',x:['moustache'],r:'pizza',p:'smash',f:.3},
  chevalier:{n:'Sire Rebond',s:'#e8b48c',b:'#8fa0b3',h:'#aebccb',k:'casque',x:[],r:'foot',p:'gel',f:.45},
  capitaine:{n:'Capitaine Moustache',s:'#eeb083',b:'#1267d8',h:'#7a3b12',k:'casquette',x:['moustache'],r:'quartier',p:'smash',f:.75,boss:0},
  givree:{n:'Reine Givrée',s:'#cfefff',b:'#3aa7e8',h:'#fff',k:'couronne',x:[],r:'glace',p:'gel',f:.82,boss:1},
  volcanor:{n:'Volcanor',s:'#7a2320',b:'#2a1013',h:'#ff8a1f',k:'flammes',x:['colere'],r:'lave',p:'feu',f:.9,boss:2},
  galaxor:{n:'Empereur Galaxor',s:'#a06bff',b:'#1a0d4d',h:'#ffd84a',k:'couronne',x:['trois','colere'],r:'supreme',p:'courbe',f:1,boss:3}
};
const chCache={};
function drawCh(id,mood='ok'){ // image 200x260 : tête centrée en (100,92)
  const key=id+mood;if(chCache[key])return chCache[key];
  const k=mk(200,260),c=k.getContext('2d'),o=CH[id],X=o.x,shade='#00000026';
  if(o.k==='couettes'){disc(c,38,78,24,o.h);disc(c,162,78,24,o.h)}
  if(o.k==='flammes')poly(c,[[48,90],[40,34],[64,52],[74,6],[98,40],[122,2],[134,50],[160,30],[152,90]],o.h);
  if(o.k==='fou')for(let i=0;i<9;i++)disc(c,100+Math.cos(3.3+i*.35)*54,84+Math.sin(3.3+i*.35)*52,19,o.h);
  // corps
  c.fillStyle=o.b;c.beginPath();c.moveTo(28,260);c.quadraticCurveTo(26,150,72,142);c.lineTo(128,142);c.quadraticCurveTo(174,150,172,260);c.fill();
  c.fillStyle=shade;c.beginPath();c.moveTo(118,142);c.lineTo(128,142);c.quadraticCurveTo(174,150,172,260);c.lineTo(132,260);c.fill();
  c.fillStyle=o.s;c.beginPath();c.roundRect(84,124,32,28,8);c.fill();
  // tête
  if(X.includes('robot')){c.fillStyle=o.s;c.beginPath();c.roundRect(52,46,96,90,20);c.fill();c.fillStyle=shade;c.beginPath();c.roundRect(120,46,28,90,[0,20,20,0]);c.fill()}
  else{if(o.k!=='drap'&&o.k!=='casque'){disc(c,50,96,11,o.s);disc(c,150,96,11,o.s)}
    oval(c,100,92,49,48,o.s);c.save();c.beginPath();c.ellipse(100,92,49,48,0,0,TAU);c.clip();c.fillStyle=shade;c.beginPath();c.arc(78,84,74,0,TAU);c.rect(200,0,-200,200);c.fill('evenodd');c.restore()}
  const cap=(y=78,f=o.h)=>{c.fillStyle=f;c.beginPath();c.ellipse(100,92,51,50,0,Math.PI+.28,-.28);c.quadraticCurveTo(100,y-24,51,y);c.fill()};
  if(o.k==='court'||o.k==='couettes')cap();
  if(o.k==='chignon'){disc(c,100,32,20,o.h);cap(74)}
  if(o.k==='crete'){cap(70);poly(c,[[70,52],[74,18],[88,36],[100,6],[112,36],[128,16],[130,52]],o.h)}
  if(o.k==='antenne'){line(c,[[100,46],[100,20]],'#5d6b7b',6);disc(c,100,16,10,o.h)}
  if(o.k==='alien'){[[70,-1],[130,1]].forEach(p=>{line(c,[[p[0],52],[p[0]+p[1]*14,16]],o.s,7);disc(c,p[0]+p[1]*14,14,10,'#ffe53b')})}
  if(o.k==='ninja'){cap(80);c.fillStyle=o.h;c.fillRect(54,108,92,14);c.beginPath();c.ellipse(100,108,46,34,0,0,Math.PI);c.fill();c.fillStyle='#e3243b';c.fillRect(52,58,96,13);poly(c,[[148,60],[178,48],[172,64],[182,78]],'#e3243b')}
  if(o.k==='pirate'){poly(c,[[34,66],[60,28],[100,14],[140,28],[166,66],[100,52]],o.h);disc(c,100,36,9,'#fff');line(c,[[88,48],[112,48]],'#fff',4)}
  if(o.k==='toque'){c.fillStyle='#fff';c.fillRect(62,34,76,28);disc(c,70,28,20,'#fff');disc(c,100,20,23,'#fff');disc(c,130,28,20,'#fff');c.fillStyle='#d8dee8';c.fillRect(62,54,76,6)}
  if(o.k==='casque'){cap(84);c.fillStyle=o.h;c.fillRect(49,80,12,44);c.fillRect(139,80,12,44);c.fillRect(95,60,10,44);poly(c,[[96,46],[88,4],[128,14],[106,46]],'#e3243b')}
  if(o.k==='casquette'){cap(76,'#e3243b');c.fillStyle='#b0142a';c.beginPath();c.ellipse(100,64,56,10,0,0,TAU);c.fill();star(c,100,46,12,'#fff')}
  if(o.k==='couronne'){if(id==='givree'){oval(c,52,112,12,42,o.h);oval(c,148,112,12,42,o.h);cap(70)}poly(c,[[62,58],[54,14],[80,34],[100,4],[120,34],[146,14],[138,58]],id==='givree'?'#7fdcff':o.h);disc(c,100,42,7,'#e3243b')}
  // visage
  const eye=(x,y=92,r=10)=>{if(mood==='win'){c.strokeStyle='#1c1420';c.lineWidth=5;c.beginPath();c.arc(x,y+3,8,Math.PI,0);c.stroke()}else{disc(c,x,y,r,'#fff');disc(c,x,y+(mood==='sad'?3:1),r*.55,'#1c1420')}};
  if(X.includes('robot')){c.fillStyle='#223140';c.beginPath();c.roundRect(62,74,76,34,12);c.fill();const f=mood==='sad'?'#6ea8ff':'#5dffb0';disc(c,82,91,9,f);disc(c,118,91,9,f)}
  else{eye(80);if(X.includes('bandeau')){disc(c,120,92,13,'#15151c');line(c,[[60,74],[146,100]],'#15151c',4)}else eye(120);if(X.includes('trois'))eye(100,70,9)}
  if(X.includes('lunettes')){c.strokeStyle='#2c2030';c.lineWidth=5;[80,120].forEach(x=>{c.beginPath();c.arc(x,92,16,0,TAU);c.stroke()});line(c,[[95,90],[105,90]],'#2c2030',5)}
  if(X.includes('colere')){line(c,[[66,74],[90,82]],'#120408',6);line(c,[[134,74],[110,82]],'#120408',6)}
  if(o.k!=='ninja'){if(X.includes('moustache')){oval(c,84,112,19,9,o.k==='toque'?'#4a2510':o.h,-.25);oval(c,116,112,19,9,o.k==='toque'?'#4a2510':o.h,.25)}
    const y=X.includes('moustache')?123:116;c.strokeStyle='#3a1218';c.lineWidth=5;c.lineCap='round';c.beginPath();
    if(mood==='win'){c.fillStyle='#7c1226';c.arc(100,y-3,13,0,Math.PI);c.fill()}else if(mood==='sad'){c.arc(100,y+10,11,Math.PI+.4,-.4);c.stroke()}else{c.arc(100,y-9,12,.4,Math.PI-.4);c.stroke()}}
  return chCache[key]=k;
}
const faceCache={};
function face(id,mood='ok'){const q=id+mood;if(faceCache[q])return faceCache[q];const k=mk(160,160);k.getContext('2d').drawImage(drawCh(id,mood),20,0,160,160,0,0,160,160);return faceCache[q]=k.toDataURL()}

// ---------- coupes ----------
const CUPS=[
  {n:'Coupe du quartier',d:'Le gymnase. Idéal pour débuter.',boss:'capitaine',lv:[.0,.2],gain:1},
  {n:'Coupe de la plage',d:'Au coucher du soleil, ça se corse.',boss:'givree',lv:[.25,.45],gain:1.6},
  {n:'Coupe du volcan',d:'Chaud devant ! Pour les bons joueurs.',boss:'volcanor',lv:[.5,.7],gain:2.4},
  {n:'Coupe galactique',d:'La plus dure. La Suprême t’attend.',boss:'galaxor',lv:[.75,1],gain:3.5}
];
const ROUNDS=['Huitième de finale','Quart de finale','Demi-finale','Finale'];

// ---------- sauvegarde ----------
const KEY='ping-pong-supreme';
const S={coins:50,chests:{bronze:1,argent:0,or:0},skins:{classique:1},eq:'classique',cup:0,won:[0,0,0,0],tour:null,mute:false,pity:0,pass:null,pass2:null,codes:{},help:false};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
S.chests={bronze:0,argent:0,or:0,diamant:0,netherite:0,...S.chests};
S.pass={xp:0,plus:0,f:[],p:[],extra:0,q:[0,1,2].map(i=>({i,n:0})),...S.pass};
S.pass2={xp:0,plus:0,f:[],p:[],extra:0,...S.pass2};
if(!SKINS[S.eq])S.eq='classique';
const MAXC=9000000000000000; // au-delà, les nombres ne sont plus exacts
const capCoins=()=>S.coins=S.inf?MAXC:Math.min(S.coins,MAXC); // argent infini : la bourse se remplit toute seule
const save=()=>{capCoins();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

// ---------- sons ----------
let AC;
function wake(){if(S.mute)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}}
function tone(f,d=.1,v=.2,type='sine',at=0,f2=f){if(S.mute||!AC)return;const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d)}
let nz;
function noise(d,v,f,at=0){if(S.mute||!AC)return;if(!nz){nz=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const a=nz.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
  const t=AC.currentTime+at,s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nz;q.type='bandpass';q.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+d*.15);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(q).connect(g).connect(AC.destination);s.start(t);s.stop(t+d)}
const SFX={
  hit:p=>{tone(620+p*300,.07,.3,'triangle',0,380);noise(.05,.25,1800)},
  table:()=>tone(1150,.05,.18,'sine',0,820),
  net:()=>noise(.14,.25,500),
  sup:()=>{tone(180,.4,.25,'sawtooth',0,900);noise(.4,.3,900)},
  win:()=>{noise(.9,.35,1100);[523,659,784].forEach((f,i)=>tone(f,.16,.16,'triangle',i*.08))},
  lose:()=>[330,262].forEach((f,i)=>tone(f,.2,.15,'triangle',i*.13)),
  fanfare:()=>{noise(2,.45,1100);[523,523,523,698,880,784,880,1047].forEach((f,i)=>tone(f,.22,.18,'triangle',[0,.13,.26,.4,.62,.84,.97,1.12][i]))},
  knock:n=>{tone(110+n*40,.14,.35,'square',0,70);noise(.1,.3,400)},
  reveal:l=>{[392,494,587,784,988,1175].slice(0,3+l).forEach((f,i)=>tone(f,.3,.16,'triangle',i*.09));noise(.6,.2,3000)}
};
