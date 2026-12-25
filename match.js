'use strict';
// ---------- monde : x largeur, y hauteur (0 = plateau), z profondeur (joueur vers +) ----------
const W=.7625,L=1.37,NET=.1525,BR=.02,GR=9.8,PZ=1.5,REACH=.24;
const cv=$('game'),cx=cv.getContext('2d',{alpha:false});
let VW=0,VH=0,F=1,CY,CZ,SA,CA,OY,layers=null;
function proj(x,y,z){const d=(CY-y)*SA+(CZ-z)*CA,u=(y-CY)*CA+(CZ-z)*SA;return[VW/2+F*x/d,OY-F*u/d,F/d]}
let pixels=900000,fN=0,fS=0; // baisse la finesse toute seule sur les PC lents
function resize(){
  const w=innerWidth,h=innerHeight,k=Math.min(devicePixelRatio||1,Math.sqrt(pixels/(w*h)));
  VW=cv.width=Math.max(1,Math.round(w*k));VH=cv.height=Math.max(1,Math.round(h*k));
  const tall=clamp((VH/VW-.7)/.9,0,1);CY=lerp(1.35,2,tall);CZ=lerp(3.3,3.1,tall);
  const a=Math.atan(CY/(CZ+.2));SA=Math.sin(a);CA=Math.cos(a);F=Math.min(VH*1.12,VW*1.12);OY=VH*lerp(.55,.52,tall);
  if(G.on)layers=paintArena(G.arena,VW,VH);
}

// ---------- décors (peints une seule fois) ----------
function paintArena(n,w,h){
  const b=mk(w,h),c=b.getContext('2d'),by=proj(0,-.76,-4.6)[1],q=seeded(41+n),g=(y0,y1,...s)=>{const r=c.createLinearGradient(0,y0,0,y1);s.forEach((k,i)=>r.addColorStop(i/(s.length-1),k));return r};
  const T=[{f:['#d98b4a','#b5622c'],l:'#8f4a1f',t:'#1267d8',t2:'#0a4aa3'},{f:['#ffdc9a','#eab062'],l:'#d99a4c',t:'#0fa79b',t2:'#077a78'},{f:['#4a1a1c','#1f090f'],l:'#ff5a1f',t:'#c22a1c',t2:'#8c1716'},{f:['#3a2a8c','#160c45'],l:'#5df0ff',t:'#7a35e0',t2:'#4f1cae'}][n],u=Math.min(w/100,by/62);
  if(n===0){ // gymnase et tribunes
    c.fillStyle=g(0,by,'#f4b942','#e0912c');c.fillRect(0,0,w,by);
    for(let i=0;i<4;i++){const y=by-(4-i)*9*u;c.fillStyle=i&1?'#a3321f':'#c0432a';c.fillRect(0,y,w,9*u);
      for(let x=q()*5*u;x<w;x+=6.4*u){const p=['#f0b98d','#8d5a3a','#f5cfae','#c98a5b'][Math.floor(q()*4)],Y=y+2*u+q()*u;c.fillStyle=['#fff','#1267d8','#ffd21f','#2f9e44','#23233a'][Math.floor(q()*5)];c.beginPath();c.roundRect(x-2.4*u,Y+1.6*u,4.8*u,6*u,2*u);c.fill();disc(c,x,Y,2*u,p)}}
    c.fillStyle='#0a3f8f';c.fillRect(0,by-5*u,w,5*u);c.fillStyle='#fff';c.fillRect(0,by-5*u,w,.6*u);
    for(let x=w/2%(26*u);x<w;x+=26*u)star(c,x,by-2.1*u,1.7*u,'#ffd21f');
  }
  if(n===1){ // plage au couchant
    c.fillStyle=g(0,by,'#5a3f9e','#f0567a','#ffb35c');c.fillRect(0,0,w,by);
    disc(c,w*.5,by-7*u,19*u,'#ffe08a');disc(c,w*.5,by-7*u,15*u,'#fff3c4');
    c.fillStyle=g(by-9*u,by,'#c9506f','#127f93');c.fillRect(0,by-9*u,w,9*u);
    for(let i=0;i<26;i++){c.fillStyle='#ffe9b0a0';c.fillRect(w*.5+(q()-.5)*34*u,by-8.5*u+q()*8*u,(2+q()*7)*u,.5*u)}
    [[.1,1],[.9,-1],[.2,.7]].forEach(([x,s])=>{const X=w*x,k=Math.abs(s),H=44*u*k,S=Math.sign(s);c.strokeStyle='#4a2036';c.lineWidth=2.6*u*k;c.lineCap='round';c.beginPath();c.moveTo(X,by+2*u);c.quadraticCurveTo(X-3*u*S,by-H*.5,X+7*u*S,by-H);c.stroke();
      for(let i=0;i<7;i++){const a=-Math.PI+i*Math.PI/6*1.0,l=17*u*k,px=X+7*u*S,py=by-H;c.fillStyle=i&1?'#143f3f':'#1f5a4a';c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+Math.cos(a)*l*.6,py+Math.sin(a)*l*.6-5*u,px+Math.cos(a)*l,py+Math.sin(a)*l*.5+6*u);c.quadraticCurveTo(px+Math.cos(a)*l*.5,py+Math.sin(a)*l*.4,px,py);c.fill()}});
  }
  if(n===2){ // volcan
    c.fillStyle=g(0,by,'#1c0614','#6e1420','#e8501f');c.fillRect(0,0,w,by);
    for(let i=0;i<9;i++)oval(c,w*.5+(q()-.5)*46*u,by-56*u-q()*16*u,(10+q()*12)*u,(5+q()*5)*u,i&1?'#3b0f1c':'#54182a');
    poly(c,[[w*.5-72*u,by],[w*.5-13*u,by-46*u],[w*.5+13*u,by-46*u],[w*.5+72*u,by]],'#2b0a14');
    poly(c,[[w*.5+4*u,by-46*u],[w*.5+13*u,by-46*u],[w*.5+72*u,by],[w*.5+26*u,by]],'#1b050d');
    poly(c,[[w*.5-13*u,by-46*u],[w*.5+13*u,by-46*u],[w*.5+9*u,by-34*u],[w*.5+11*u,by-12*u],[w*.5+5*u,by-24*u],[w*.5+1*u,by],[w*.5-4*u,by-26*u],[w*.5-8*u,by-14*u],[w*.5-8*u,by-36*u]],'#ff7a1f');
    poly(c,[[w*.5-9*u,by-46*u],[w*.5+9*u,by-46*u],[w*.5+3*u,by-26*u],[w*.5-3*u,by-32*u]],'#ffe14d');
    for(let i=0;i<40;i++)disc(c,q()*w,q()*by,(.2+q()*.5)*u,'#ffb11f');
    poly(c,[[0,by],[0,by-22*u],[14*u,by-28*u],[24*u,by-9*u],[36*u,by]],'#14040a');poly(c,[[w,by],[w,by-26*u],[w-12*u,by-20*u],[w-26*u,by-12*u],[w-34*u,by]],'#14040a');
  }
  if(n===3){ // espace
    c.fillStyle=g(0,by,'#050216','#1a0d4d','#4a1f8c');c.fillRect(0,0,w,by);
    for(let i=0;i<150;i++)disc(c,q()*w,q()*by,(.15+q()*.4)*u,q()>.8?'#ffe88a':'#fff');
    disc(c,w*.5-34*u,by-34*u,17*u,'#ff7a5c');c.save();c.beginPath();c.arc(w*.5-34*u,by-34*u,17*u,0,TAU);c.clip();for(let i=0;i<4;i++){c.fillStyle=i&1?'#ffb27a':'#d94f4f';c.fillRect(w*.5-54*u,by-50*u+i*9*u,40*u,4*u)}disc(c,w*.5-22*u,by-26*u,20*u,'#2a0d3a55');c.restore();
    c.strokeStyle='#ffe0a8';c.lineWidth=1.6*u;c.beginPath();c.ellipse(w*.5-34*u,by-34*u,27*u,6*u,-.3,-.25,Math.PI+.25);c.stroke();
    disc(c,w*.5+38*u,by-20*u,8*u,'#5df0ff');disc(c,w*.5+41*u,by-18*u,7*u,'#2aa6d1');
  }
  c.fillStyle=g(by,h,...T.f);c.fillRect(0,by,w,h-by);
  c.globalAlpha=n===2?.55:.35;
  for(let x=-9;x<=9;x++){const p=proj(x*.8,-.76,-4.6),r=proj(x*.8,-.76,1.9);line(c,[[p[0],p[1]],[r[0],r[1]]],T.l,.4*u)}
  if(n!==1)for(let z=-4;z<2;z+=1){const y=proj(0,-.76,z)[1];line(c,[[0,y],[w,y]],T.l,.4*u)}
  c.globalAlpha=1;
  const sh=[[-W-.1,-.76,-L],[W+.25,-.76,-L],[W+.25,-.76,L],[-W-.1,-.76,L]].map(p=>proj(...p));poly(c,sh,'#00000038');
  // table
  const t=mk(w,h),d=t.getContext('2d'),Q=(x0,z0,x1,z1,f,y=0)=>poly(d,[proj(x0,y,z0),proj(x1,y,z0),proj(x1,y,z1),proj(x0,y,z1)],f);
  [[-.6,-1.1],[.6,-1.1],[-.62,1.15],[.62,1.15]].forEach(p=>{const a=proj(p[0],0,p[1]),e=proj(p[0],-.76,p[1]);line(d,[a,e],'#20242e',Math.max(2,a[2]*.05))});
  poly(d,[proj(-W,0,L),proj(W,0,L),proj(W,-.07,L),proj(-W,-.07,L)],'#10151f');
  Q(-W,-L,W,L,T.t);Q(-W,0,W,L,T.t);const gl=d.createLinearGradient(0,proj(0,0,-L)[1],0,proj(0,0,L)[1]);gl.addColorStop(0,T.t2);gl.addColorStop(1,T.t);Q(-W,-L,W,L,gl);
  const e=.022;Q(-W,-L,-W+e,L,'#fff');Q(W-e,-L,W,L,'#fff');Q(-W,-L,W,-L+e*1.4,'#fff');Q(-W,L-e*1.2,W,L,'#fff');Q(-.004,-L,.004,L,'#ffffffcc');
  // filet
  const f=mk(w,h),m=f.getContext('2d'),X=W+.12,a=proj(-X,NET,0),o=proj(X,0,0);m.fillStyle='#0b101c70';m.fillRect(a[0],a[1],o[0]-a[0],o[1]-a[1]);
  m.strokeStyle='#ffffff50';m.lineWidth=1;m.beginPath();for(let i=1;i<70;i++){const xx=lerp(a[0],o[0],i/70);m.moveTo(xx,a[1]);m.lineTo(xx,o[1])}for(let i=1;i<6;i++){const y=lerp(a[1],o[1],i/6);m.moveTo(a[0],y);m.lineTo(o[0],y)}m.stroke();
  m.fillStyle='#fff';m.fillRect(a[0],a[1]-1,o[0]-a[0],Math.max(3,a[2]*.018));[a[0],o[0]].forEach(x=>{m.fillStyle='#20242e';m.fillRect(x-a[2]*.012,a[1]-2,a[2]*.024,o[1]-a[1]+a[2]*.05)});
  return{b,t,f,ny:Math.floor(a[1])-3,nh:Math.ceil(o[1]-a[1]+a[2]*.06)+5};
}

// ---------- état du match ----------
const G={on:false,paused:false,arena:0,opp:'tonton',lv:0,to:7,sp:0,so:0,state:'',t:0,time:0,rally:0,best:0,coins:0,parts:[],trail:[],shake:0};
const b={x:0,y:.3,z:PZ,vx:0,vy:0,vz:0,ax:0,on:false};
const me={x:0,tx:0,y:.2,v:0,up:0,sw:0,gauge:0,armed:false,slow:0,key:0,keyUp:false};
const ai={x:0,tx:0,y:.2,sw:0,wait:0,slow:0,spd:1,noise:0,mood:'ok'};
let cfg={};
function startMatch(o){
  Object.assign(G,{on:true,paused:false,arena:o.arena,opp:o.opp,lv:o.lv,to:o.to,cb:o.cb,sp:0,so:0,time:0,rally:0,best:0,coins:0,perf:0,sups:0,parts:[],trail:[],first:Math.random()<.5?'p':'o'});
  const v=o.lv;cfg={spd:.8+1.55*v,react:.3-.2*v,err:.12-.085*v,noise:.14-.09*v,tempo:.74+.36*v,wide:.3+.33*v,smart:.35+.45*v,T:.68-.12*v,spec:.06+.2*v};
  Object.assign(me,{x:0,tx:0,gauge:0,armed:false,slow:0,v:0,up:0});Object.assign(ai,{x:0,tx:0,mood:'ok',slow:0});
  $('nO').textContent=CH[o.opp].n;$('sP').textContent=$('sO').textContent=0;$('superB').title=POWERS[SKINS[S.eq].p].n;
  $('hud').hidden=false;resize();gaugeUI();nextServe();last=0;
}
function say(t){const m=$('msg');m.textContent=t;m.classList.remove('pop');if(t){void m.offsetWidth;m.classList.add('pop')}}
const info=t=>{if($('info').textContent!==t)$('info').textContent=t};
function gaugeUI(){const s=$('superB');s.firstChild.style.height=me.gauge*100+'%';s.className=me.armed?'armed':me.gauge>=1?'full':'';s.lastElementChild.textContent=me.armed?'Prêt !':POWERS[SKINS[S.eq].p].n}
function addGauge(v){if(me.armed)return;const f=me.gauge<1;me.gauge=Math.min(1,me.gauge+v);if(f&&me.gauge>=1){tone(880,.15,.2,'triangle');tone(1175,.2,.2,'triangle',.1)}gaugeUI()}
function arm(){if(G.on&&!G.paused&&me.gauge>=1&&!me.armed){me.armed=true;tone(440,.2,.2,'square',0,880);gaugeUI()}}
function server(){const n=G.sp+G.so,deuce=G.sp>=G.to-1&&G.so>=G.to-1,k=deuce?n:Math.floor(n/2);return (k%2===0)===(G.first==='p')?'p':'o'}
function nextServe(){
  G.state='serve';G.t=0;G.who=server();G.rally=0;ai.mood='ok';ai.tx=0;b.on=true;G.trail=[];
  Object.assign(b,{fx:null,ghost:false,zig:0,ax:0,off:0,next:null});
  const need=Math.max(G.to,Math.min(G.sp,G.so)+2)-1;
  say(G.sp>=need&&G.sp>G.so?'Balle de match !':G.so>=need&&G.so>G.sp?'Attention…':'');
  info(G.who==='p'?'À toi de servir : touche l’écran ou appuie sur Espace':CH[G.opp].n+' sert');
}
// vitesse pour atterrir en (tx,tz) après T secondes, en passant le filet
function aim(tx,tz,T,ax=0,net=true){
  let vz,vy;for(let i=0;i<14;i++){vz=(tz-b.z)/T;vy=(BR-b.y+.5*GR*T*T)/T;const tn=-b.z/vz,yn=b.y+vy*tn-.5*GR*tn*tn;if(!net||yn>NET+.07)break;T*=1.06}
  b.vx=(tx-b.x-.5*ax*T*T)/T;b.vy=vy;b.vz=vz;b.ax=ax;
}
function serve(s){
  G.state='rally';G.t=0;say('');info('');b.last=s;b.n=0;b.serve=true;b.dead=false;b.on=true;
  const g=s==='p'?1:-1,x=s==='p'?me.x:ai.x;b.x=clamp(x,-.6,.6);b.z=g*PZ;b.y=.26;
  const wide=s==='p'?.5:.2+cfg.wide*.6,tx=s==='p'?clamp(b.x*.2+me.v*.13+rnd(-.12,.12),-wide,wide):rnd(-wide,wide);
  aim(lerp(b.x,tx,.25),g*.95,.26,0,false);b.next=[tx,-g*rnd(.75,1),s==='p'?.56:cfg.T*.9];
  (s==='p'?me:ai).sw=1;SFX.hit(.2);if(s==='p')aiThink(.05);
}
function predict(zt){ // où la balle croisera le plan zt
  let {x,y,z,vx,vy,vz,ax}=b,nx=b.next,h=1/60,i=0;
  while(i++<200&&(zt<0?z>zt:z<zt)){x+=vx*h+.5*ax*h*h;vx+=ax*h;y+=vy*h-.5*GR*h*h;vy-=GR*h;z+=vz*h;
    if(y<BR&&vy<0&&Math.abs(x)<W&&Math.abs(z)<L){y=BR;if(nx){const T=nx[2];vx=(nx[0]-x)/T;vz=(nx[1]-z)/T;vy=.5*GR*T;nx=null}else{vy*=-.86;vz*=.88;vx*=.9;ax*=.5}}}
  return[x,Math.max(y,.05)];
}
const gauss=()=>(Math.random()+Math.random()+Math.random()-1.5)*1.4;
function aiThink(extra=0,k=1){ai.wait=cfg.react+extra;ai.spd=cfg.spd*k;ai.noise=gauss()*cfg.noise*(k<1?1.7:1)}
function burst(x,y,z,cols,n,sp=1.6){for(let i=0;i<n&&G.parts.length<90;i++)G.parts.push({x,y,z,vx:rnd(-sp,sp),vy:rnd(0,sp*1.5),vz:rnd(-sp,sp),l:rnd(.3,.7),r:rnd(.012,.03),c:pick(cols)})}
function fx(p,s,cols){ // applique le super coup p joué par s
  b.fx=cols;G.shake=.35;SFX.sup();const r=s==='p'?ai:me,n=POWERS[p].n;say(n+' !');G.msgT=.9;burst(b.x,b.y,b.z,cols,26,2.4);
  if(p==='ultime'){r.slow=1.3;if(s==='p')G.coins+=1000}if(p==='tsunami')r.slow=.9;if(p==='gel')r.slow=1.3;if(p==='fantome')b.ghost=true;if(p==='zigzag'||p==='diamant')b.zig=1;if(p==='or'&&s==='p')G.coins+=15;
  return{T:{feu:.33,smash:.38,or:.38,gel:.46,zigzag:.5,fantome:.5,courbe:.56,diamant:.36,ultime:.33,tsunami:.36}[p]*(s==='o'?1.12:1),ax:p==='courbe'?pick([-4,4]):p==='tsunami'?pick([-6,6]):0};
}
function resetFx(){b.ghost=false;b.zig=0;b.fx=null;b.x+=b.off||0;b.off=0;b.ht=0;b.serve=false;b.n=0}
function hitP(d){
  resetFx();G.rally++;me.sw=1;b.last='p';b.y=clamp(b.y,.06,.5);b.z=PZ;
  const c=Math.abs(d)/REACH,pw=clamp(me.keyUp?.8:me.up,0,1),perfect=c<.3;
  let tx=clamp(d/REACH*.3+clamp(me.v,-4,4)*.17,-.67,.67),tz=-rnd(.78,1.12),T=lerp(.6,.42,pw),ax=0,k=1-.22*pw;
  if(me.armed){const p=SKINS[S.eq].p;me.armed=false;me.gauge=0;G.sups++;gaugeUI();const f=fx(p,'p',SKINS[S.eq].t);T=f.T;ax=f.ax;k=.5;if(ax)tx=Math.sign(ax)*rnd(.1,.35)}
  else{addGauge(perfect?.2:.12);if(perfect){G.perf++;burst(b.x,b.y,b.z,['#fff',...SKINS[S.eq].t],8);G.pf=.5}
    if(c>.88&&Math.random()<.3){tx*=1.5;tz=-1.6}} // touché du bord : risque de sortir
  aim(tx,tz,T,ax);SFX.hit(pw);G.trail=[];aiThink(b.ghost?.12:0,k);
}
function hitO(){
  resetFx();G.rally++;ai.sw=1;b.last='o';b.y=clamp(b.y,.06,.5);b.z=-PZ;
  const far=me.x>0?-1:1,s=Math.random()<cfg.smart?far:-far;let tx=s*rnd(.05,cfg.wide),tz=rnd(.75,1.08),T=cfg.T+rnd(-.04,.05),ax=0;
  const r=Math.random();
  if(r<cfg.err*(1+Math.min(G.rally,20)*.05)){if(Math.random()<.5){aim(tx,tz,T);b.vy*=.35}else aim(tx,1.65,T)}
  else{if(G.rally>2&&Math.random()<cfg.spec){const o=CH[G.opp],f=fx(o.p,'o',SKINS[o.r].t);T=f.T;ax=f.ax;if(ax)tx=Math.sign(ax)*.1}aim(tx,tz,T,ax)}
  SFX.hit(.3);G.trail=[];ai.tx=0;
}
function point(w,why){
  if(G.state!=='rally')return;G.state='pause';G.t=0;b.dead=true;G.best=Math.max(G.best,G.rally);
  if(w==='p'){G.sp++;SFX.win();ai.mood='sad';addGauge(.05);burst(0,.4,-.6,SKINS[S.eq].t,24,2.4)}else{G.so++;SFX.lose();ai.mood='win';addGauge(.15)}
  $('sP').textContent=G.sp;$('sO').textContent=G.so;say(w==='p'?(G.rally>=12?'Quel échange !':'Point pour toi !'):why||'Raté !');
  if(Math.max(G.sp,G.so)>=G.to&&Math.abs(G.sp-G.so)>=2){G.state='end';say(w==='p'?'Victoire !':'Perdu…');if(w==='p'){SFX.fanfare();burst(0,.6,.2,['#ffb020','#fff','#e3243b','#5df0ff'],60,3)}}
}
const other=s=>s==='p'?'o':'p';
function step(h){ // physique, pas fixe
  G.time+=h;G.t+=h;
  // raquette du joueur
  if(me.key)me.tx=clamp(me.tx+me.key*2.7*h,-1.2,1.2);
  const ox=me.x;me.x+=(me.tx-me.x)*Math.min(1,h*(me.slow>0?5:32));me.slow=Math.max(0,me.slow-h);me.v=lerp(me.v,(me.x-ox)/h,Math.min(1,h*18));me.up*=Math.exp(-h*7);
  me.sw=Math.max(0,me.sw-h*5);ai.sw=Math.max(0,ai.sw-h*5);G.shake=Math.max(0,G.shake-h);G.pf=Math.max(0,(G.pf||0)-h);
  if(G.msgT>0&&(G.msgT-=h)<=0&&G.state==='rally')say('');
  let py=.18;if(G.state==='rally'&&b.last==='o'&&!b.dead){if(!(G.pc>0)){G.py=predict(PZ)[1];G.pc=.05}G.pc-=h;py=clamp(G.py,.08,.5)}me.y+=(py-me.y)*Math.min(1,h*12);
  // adversaire
  ai.slow=Math.max(0,ai.slow-h);
  if(G.state==='rally'&&b.last==='p'&&!b.dead){if((ai.wait-=h)<=0){if(!(ai.pc>0)){ai.p=predict(-PZ);ai.pc=.05}ai.pc-=h;ai.tx=ai.p[0]+ai.noise;ai.y+=(clamp(ai.p[1],.08,.5)-ai.y)*Math.min(1,h*12)}}
  else ai.tx=G.state==='serve'?0:ai.tx*(1-h*3);
  const m=ai.spd*(ai.slow>0?.4:1)*h;ai.x+=clamp(ai.tx-ai.x,-m,m);
  for(const p of G.parts){p.x+=p.vx*h;p.y+=p.vy*h;p.z+=p.vz*h;p.vy-=5*h;p.l-=h}if(G.parts.length&&G.parts[0].l<=0)G.parts=G.parts.filter(p=>p.l>0);
  if(G.state==='serve'){const p=G.who==='p';b.x=p?me.x:ai.x;b.z=(p?1:-1)*(PZ-.08);b.y=.3+Math.abs(Math.sin(G.t*4))*.09;b.off=0;if(!p&&G.t>1.1)serve('o');return}
  if(G.state==='pause'&&G.t>1.3){nextServe();return}
  if(G.state==='end'){if(G.t>2.2&&G.on){G.on=false;G.cb(G.sp>G.so)}}
  if(!b.on)return;
  // balle
  const z0=b.z;b.x+=b.vx*h+.5*b.ax*h*h;b.vx+=b.ax*h;b.y+=b.vy*h-.5*GR*h*h;b.vy-=GR*h;b.z+=b.vz*h;
  if(b.zig){b.ht=(b.ht||0)+h;b.off=Math.sin(b.ht*15)*.15*Math.min(1,b.ht*6)}
  if(z0*b.z<=0&&z0!==0&&b.y<NET&&b.y>0&&Math.abs(b.x)<W+.12&&!b.dead){b.z=z0>0?.02:-.02;b.vz*=-.12;b.vx*=.3;b.vy*=.3;SFX.net();point(other(b.last),'Dans le filet !');return}
  if(b.y<BR&&b.vy<0&&b.y>-.09&&Math.abs(b.x)<W+.02&&Math.abs(b.z)<L+.02){
    b.y=BR;const sd=b.z>0?'p':'o';SFX.table();burst(b.x,.02,b.z,['#ffffffb0'],3,.5);
    if(b.next&&!b.dead){const q=b.next;b.next=null;aim(q[0],q[1],q[2]);return}
    b.vy*=-.86;b.vz*=.88;b.vx*=.9;b.ax*=.5;
    if(!b.dead){if(sd===b.last)point(other(b.last),'Filet !');else if(++b.n===2)point(b.last)}
  }
  if(!b.dead&&b.n===1){
    if(b.last==='o'&&z0<PZ&&b.z>=PZ){const d=b.x+b.off-me.x;if(Math.abs(d)<REACH)hitP(d)}
    else if(b.last==='p'&&z0>-PZ&&b.z<=-PZ&&Math.abs(b.x+b.off-ai.x)<.2)hitO();
  }
  if(!b.dead&&(b.y<-.74||Math.abs(b.z)>2.5))point(b.n?b.last:other(b.last),b.n?'Raté !':'Dehors !');
  if(b.y<-.74){b.y=-.74;b.vy=Math.abs(b.vy)*.6;b.vx*=.7;b.vz*=.7}
  if(b.z>2.6)b.on=false;
}

// ---------- rendu ----------
function shadow(x,z,r){const on=Math.abs(x)<W&&Math.abs(z)<L,p=proj(x,on?0:-.76,z);oval(cx,p[0],p[1],p[2]*r,p[2]*r*.45,'#00000055')}
function drawPad(id,x,y,z,r,rot,sw){const p=proj(x,y,z),k=p[2]*r/105*(1+sw*.12);cx.save();cx.translate(p[0],p[1]);cx.rotate(rot);cx.drawImage(paddle(id),-160*k,-124*k,320*k,320*k);cx.restore();return p}
function ball(){
  if(!b.on)return;const x=b.x+(b.off||0),cols=b.fx||(b.last==='p'?SKINS[S.eq].t:['#fff']);
  if(G.state==='rally'||G.state==='pause'){G.trail.push([x,b.y,b.z]);if(G.trail.length>(b.fx?16:9))G.trail.shift()}
  const al=b.ghost&&!b.dead&&Math.abs(b.z)<1.15?.13:1;
  if(b.z>-9){shadowA(x,al)}
  G.trail.forEach((t,i)=>{const p=proj(...t),q=i/G.trail.length;cx.globalAlpha=q*.6*al;disc(cx,p[0],p[1],p[2]*(b.fx?.05:.03)*q,cols[i%cols.length])});
  const p=proj(x,b.y,b.z),r=p[2]*.034;cx.globalAlpha=al;if(b.fx)disc(cx,p[0],p[1],r*1.6,cols[Math.floor(G.time*20)%cols.length]+'');
  disc(cx,p[0],p[1],r,'#e08a00');disc(cx,p[0]-r*.12,p[1]-r*.14,r*.86,'#ffc04a');disc(cx,p[0]-r*.3,p[1]-r*.35,r*.3,'#fff');cx.globalAlpha=1;
}
function shadowA(x,al){cx.globalAlpha=al;shadow(x,b.z,.035);cx.globalAlpha=1}
const calm=matchMedia('(prefers-reduced-motion: reduce)');
function render(){
  if(!layers)return;const s=calm.matches?0:G.shake*VH*.022;cx.setTransform(1,0,0,1,rnd(-s,s),rnd(-s,s));
  cx.drawImage(layers.b,0,0);
  const o=CH[G.opp],bob=Math.sin(G.time*(ai.mood==='win'?12:4))*(ai.mood==='win'?.05:.012),q=proj(ai.x*.95-.3,.27+bob,-1.85),k=q[2]*1.25/260;
  if(b.on&&b.z<-1.9)ball();
  cx.drawImage(drawCh(G.opp,ai.mood),q[0]-100*k,q[1]-130*k,200*k,260*k);
  if(ai.slow>0){cx.globalAlpha=.45;disc(cx,q[0],q[1]-40*k,72*k,'#bfefff');cx.globalAlpha=1}
  cx.drawImage(layers.t,0,0);
  const hx=ai.x+.03,h0=proj(ai.x*.95-.08,.1+bob,-1.8),h1=proj(hx,ai.y-.12,-PZ);line(cx,[h0,h1],o.b==='#ffffff'?'#e4e8f0':o.b,q[2]*.085);disc(cx,h1[0],h1[1],q[2]*.05,o.s);
  if(b.on&&b.z>=-1.9&&b.z<-PZ)ball();
  drawPad(o.r,ai.x,ai.y+(ai.sw*.03),-PZ,.125,-.25+ai.sw*.7,ai.sw);
  if(b.on&&b.z>=-PZ&&b.z<0)ball();
  cx.drawImage(layers.f,0,layers.ny,VW,layers.nh,0,layers.ny,VW,layers.nh);
  if(b.on&&b.z>=0&&b.z<PZ+.02)ball();
  for(const p of G.parts){const a=proj(p.x,p.y,p.z);if(a[2]>0){cx.globalAlpha=clamp(p.l*2.5,0,1);disc(cx,a[0],a[1],a[2]*p.r,p.c)}}cx.globalAlpha=1;
  const lp=clamp(me.x*.5,-.6,.6)+me.sw*-.5;
  if(me.armed){const p=proj(me.x,me.y,PZ),cl=SKINS[S.eq].t;cx.globalAlpha=.55;disc(cx,p[0],p[1],p[2]*(.21+Math.sin(G.time*14)*.015),cl[Math.floor(G.time*8)%cl.length]);cx.globalAlpha=1}
  if(SKINS[S.eq].gold&&!calm.matches&&Math.random()<.12)burst(me.x+rnd(-.15,.15),me.y+rnd(-.1,.15),PZ,SKINS[S.eq].t,1,.25);
  const p=drawPad(S.eq,me.x,me.y+me.sw*.04,PZ-me.sw*.12,.165,lp,me.sw);
  if(me.slow>0){cx.globalAlpha=.5;disc(cx,p[0],p[1],p[2]*.19,'#bfefff');cx.globalAlpha=1}
  if(G.pf>0){cx.fillStyle='#fff';cx.font=`${Math.round(VH*.032)}px "Bowlby One",Impact,sans-serif`;cx.textAlign='center';cx.fillText('Parfait !',p[0],p[1]-p[2]*.24-(.5-G.pf)*40)}
  if(b.on&&b.z>=PZ+.02)ball();
}
let last=0,acc=0;
function loop(t){requestAnimationFrame(loop);if(!G.on||G.paused){last=0;return}
  const d=last?Math.min(.05,(t-last)/1000):.016;if(last&&(fS+=d,++fN===90)){if(fS/fN>.025&&pixels>350000){pixels*=.62;resize()}fN=fS=0}last=t;acc+=d*cfg.tempo*(1+Math.min(G.rally,25)*.008);
  while(acc>0&&G.on){step(1/120);acc-=1/120}if(G.on)render()}
requestAnimationFrame(loop);

// ---------- commandes ----------
let py0=0,pt0=0;
function track(e){
  const r=cv.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*VW,d=proj(0,.2,PZ)[2];me.tx=clamp((px-VW/2)/d,-1.2,1.2);
  const n=performance.now(),dt=Math.max(4,n-pt0);if(dt<120)me.up=Math.max(me.up,clamp((py0-e.clientY)/innerHeight/(dt/1000)/1.6,0,1));py0=e.clientY;pt0=n;
}
cv.addEventListener('pointermove',track);
cv.addEventListener('pointerdown',e=>{wake();track(e);tapServe()});
function tapServe(){if(G.on&&!G.paused&&G.state==='serve'&&G.who==='p'&&G.t>.25)serve('p')}
addEventListener('keydown',e=>{if(!G.on)return;const k=e.key;
  if(k==='ArrowLeft'||k==='q'){me.key=-1}else if(k==='ArrowRight'||k==='d')me.key=1;else if(k==='ArrowUp'||k==='z')me.keyUp=true;
  else if(k===' '){if(!e.repeat){wake();G.state==='serve'?tapServe():arm()}}else if(k==='Escape'||k==='p')setPause(!G.paused);else return;e.preventDefault()});
addEventListener('keyup',e=>{const k=e.key;if((k==='ArrowLeft'||k==='q')&&me.key<0||(k==='ArrowRight'||k==='d')&&me.key>0)me.key=0;if(k==='ArrowUp'||k==='z')me.keyUp=false});
$('superB').addEventListener('pointerdown',e=>{e.preventDefault();wake();arm()});
function setPause(v){if(!G.on)return;G.paused=v;$('pause').hidden=!v;if(v)$('resume').focus();else document.activeElement?.blur()}
$('pauseB').onclick=()=>setPause(true);$('resume').onclick=()=>setPause(false);
addEventListener('blur',()=>{me.key=0;me.keyUp=false});document.addEventListener('visibilitychange',()=>{if(document.hidden)setPause(true)});
addEventListener('resize',resize);
