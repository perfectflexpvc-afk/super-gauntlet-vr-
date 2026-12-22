{
const PI=Math.PI,TAU=PI*2;
const $=s=>document.querySelector(s);
let RNG=Math.random;const mulberry=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rnd=n=>Math.floor(RNG()*n),rf=(a,b)=>a+RNG()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v;
const wrapA=a=>{while(a>PI)a-=TAU;while(a<-PI)a+=TAU;return a};
const T=4,WALLH=5;
const HEROES={
 barbarian:{name:'Barbarian',col:0x7a4a26,css:'#d08a48',hp:1000,speed:3.6,eye:1.85,rad:.72,rate:.85,sec:'cool',torch:0xffa860,
  tiers:['Iron Crescent','Twin Reaver','Bloodsteel Cleaver','Runed Stormsplitter','Skull Worldbreaker'],tint:[0xb0b0b0,0xffffff,0xffb0a0,0xd0fff8,0xffffff],glow:[0,0,0xff4020,0x40ffe0,0xa8d8ff],
  a1:'Axe Slam',a1cd:10,blurb:'Big, slow, leather and fur. Most health. Throws stunningly powerful double-bladed battle axes without end. His ground slam kills everything around him.'},
 elf:{name:'Elf',col:0x2f7a30,css:'#5cc95f',hp:500,speed:7.2,eye:1.55,rad:.55,rate:.16,sec:'shield',shield:220,torch:0xffd8a0,
  tiers:['Carved Ashwood Bow','Silverstring','Windrunner','Starsong','Moonfire Longbow'],tint:[0xffffff,0xf0f4ff,0xc8ffd8,0xc8e0ff,0xfff0c0],glow:[0,0,0x60ff90,0x80b8ff,0xffd070],
  a1:'Glimmer',a1cd:12,blurb:'Twice as fast as the Barbarian, with lightning arrows from a carved bow. A small shield soaks hits and regrows, and his health heals slowly. Power: Glimmer, an orb that leaves a ghostly copy of him to draw enemies in and shoot them for 6 seconds.'},
 wizard:{name:'Wizard',col:0xd8dbe0,css:'#e3e9f0',hp:650,speed:4.6,eye:1.7,rad:.6,rate:.24,sec:'mana',torch:0xc8dcff,
  tiers:['Spark Bolt','Arc Lance','Frost Lightning','Prism Beam','Starfire'],tint:[0xbfe4ff,0xb88cff,0x7ff0ff,0xff8cf0,0xfff09a],glow:[0x9fd8ff,0xb88cff,0x7ff0ff,0xff8cf0,0xfff09a],
  a1:'Heal',a1cd:1.2,blurb:'Fights with a spiral staff until Weapons of Light lets him cast magic. Heals himself and nearby friends. His shield circle grows with every power level. Kills refill his magic.'},
 valkyrie:{name:'Valkyrie',col:0xb3202e,css:'#e8505d',hp:800,speed:5.2,eye:1.68,rad:.58,rate:.3,sec:'cool',torch:0xffb878,
  tiers:['Ruby Dagger','Swiftsteel','Hawkfang','Spirit Talon','Phoenix Barb'],tint:[0xffffff,0xf0f8ff,0xfff0d0,0xd0f4ff,0xd8f8ff],glow:[0,0,0xffb040,0x80e0ff,0x80e8ff],
  a1:'Blade Fan',a1cd:7,blurb:'A warrior in red and gold. Endless ruby-hilted throwing daggers that fly faster and farther as she grows. More health than the Wizard, less than the Barbarian.'}
};
const HK=Object.keys(HEROES);
const TIERP=[0,420,1050,1800,2700];
const EDEF={
 ghost:{hp:2,speed:3.4,touch:18,pts:10,burst:0xbfd0ff,r:.45,kami:true,eye:[.5,.95,1],ey:1.6,ez:.32,ex:.09,gen:0x7fd8ff},
 lava0:{hp:1,speed:1.25,touch:24,pts:60,burst:0xff5010,r:.95,lavam:0,eye:[1,.7,.1],ey:1.4,ez:.4,ex:.2,gen:0xff5010},
 lava1:{hp:1,speed:1.6,touch:15,pts:30,burst:0xff5010,r:.72,lavam:1,eye:[1,.7,.1],ey:1,ez:.3,ex:.14,gen:0xff5010},
 lava2:{hp:1,speed:2.0,touch:9,pts:15,burst:0xff5010,r:.5,lavam:2,eye:[1,.7,.1],ey:.65,ez:.2,ex:.1,gen:0xff5010},
 lava3:{hp:1,speed:2.5,touch:5,pts:5,burst:0xff5010,r:.34,lavam:3,eye:[1,.7,.1],ey:.4,ez:.13,ex:.06,gen:0xff5010},
 unicorn:{hp:9000,speed:0,touch:30,pts:8000,burst:0xff4010,r:2.0,boss:true,uni:true,eye:[1,.3,.1],ey:3.4,ez:.3,ex:.1,gen:0xff4010},
 tspider:{hp:9000,speed:0,touch:25,pts:5000,burst:0x803020,r:2.2,boss:true,eye:[1,.1,.1],ey:3.4,ez:.3,ex:.1,gen:0xff2020},
 egg:{hp:30,speed:0,touch:0,pts:25,burst:0x9a8060,r:.75,egg:true,eye:[0,0,0],ey:0,ez:0,ex:0,gen:0xd09040},
 ratbat:{hp:6,speed:6.6,touch:6,pts:80,burst:0x5a3a3a,r:.45,rat:true,eye:[1,.5,.1],ey:.8,ez:.2,ex:.06,gen:0xc04848},
 gremlin:{hp:10,speed:4.6,touch:16,pts:75,burst:0x6a8a30,r:.42,eye:[1,.9,.2],ey:1.25,ez:.25,ex:.07,gen:0x9fe060},
 spiderling:{hp:4,speed:5.6,touch:10,pts:15,burst:0x503020,r:.5,eye:[1,.1,.1],ey:.7,ez:.45,ex:.08,gen:0xff2020},
 grunt:{hp:5,speed:3.1,touch:12,pts:20,burst:0x8fa040,r:.5,eye:[1,.2,.1],ey:1.82,ez:.3,ex:.12,gen:0x9fe060},
 demon:{hp:7,speed:2.7,touch:14,pts:30,burst:0xff5030,r:.5,shoots:true,eye:[1,.85,.2],ey:2.1,ez:.3,ex:.13,gen:0xff7030},
 lobber:{hp:4,speed:2.8,touch:6,pts:40,burst:0xb08850,r:.42,lob:true,eye:[1,.6,.1],ey:1.18,ez:.27,ex:.08,gen:0xffb040},
 sorcerer:{hp:6,speed:3.2,touch:12,pts:50,burst:0xb060ff,r:.5,blink:true,eye:[.85,.45,1],ey:1.8,ez:.24,ex:.08,gen:0xc070ff},
 death:{hp:1e9,speed:3.5,touch:0,pts:1000,burst:0x403848,r:.5,death:true,eye:[1,.1,.05],ey:2.08,ez:.2,ex:.08,gen:0xff2030},
 gargoyle:{hp:4,speed:4.2,touch:11,pts:30,burst:0x70ff60,r:.5,eye:[.6,1,.3],ey:2.1,ez:.3,ex:.1,gen:0x80ff60},
 naga:{hp:14,speed:2.3,touch:22,pts:60,burst:0xc8a050,r:.62,eye:[1,.2,.1],ey:2.0,ez:.3,ex:.1,gen:0xd0a050},
 eel:{hp:3,speed:5.4,touch:13,pts:40,burst:0x60ff90,r:.45,water:true,eye:[.5,1,.6],ey:.6,ez:.5,ex:.08,gen:0x60ff90},
 drowned:{hp:6,speed:2.4,touch:14,pts:35,burst:0x8a9a70,r:.5,water:true,eye:[.4,1,1],ey:1.95,ez:.25,ex:.09,gen:0x60c0c0},
 drownbrute:{hp:13,speed:1.9,touch:24,pts:60,burst:0x9a7a50,r:.6,water:true,eye:[1,.5,.2],ey:2.05,ez:.25,ex:.1,gen:0xc08040},
 hdog:{hp:10,speed:5.4,touch:17,pts:100,burst:0xff5010,r:.85,sk3:true,eye:[1,.3,.1],ey:1.1,ez:.5,ex:.08,gen:0xff5a18},
 skelh:{hp:10,speed:3.0,touch:16,pts:70,burst:0xeadfc4,r:.5,sk3:true,rise:2.2,eye:[1,.3,.1],ey:1.9,ez:.2,ex:.07,gen:0xd8c8a8},
 skelw:{hp:12,speed:3.5,touch:18,pts:90,burst:0xeadfc4,r:.55,sk3:true,rise:2.2,eye:[1,.3,.1],ey:1.9,ez:.2,ex:.07,gen:0xc8b090},
 hellhacker:{hp:9000,speed:0,touch:30,pts:12000,burst:0xff3010,r:1.3,boss:true,hh:true,eye:[1,.2,.1],ey:3.6,ez:.3,ex:.1,gen:0xff3010}
};
const N8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
const ICON={
 barbarian:'<svg viewBox="0 0 24 24"><path d="M12 3v18M12 5c-5 0-7 3-7 7 3 0 5-2 7-4M12 5c5 0 7 3 7 7-3 0-5-2-7-4"/></svg>',
 elf:'<svg viewBox="0 0 24 24"><path d="M7 3c8 4 8 14 0 18M7 3v18M3 12h16M16 9l3 3-3 3"/></svg>',
 wizard:'<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="3"/><path d="M12 8v14M9 11l6 3M9 15l6 3"/></svg>',
 valkyrie:'<svg viewBox="0 0 24 24"><path d="M12 2l3 10H9zM7 13h10M12 13v8"/></svg>'
};
const COARSE=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);
let quality=COARSE?'fast':'high';try{const q=localStorage.getItem('sgvr-q');if(q==='fast'||q==='high')quality=q}catch(e){}

// ---------- renderer & scene
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
renderer.setSize(innerWidth,innerHeight);renderer.xr.enabled=true;
$('#stage').appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b0705);scene.fog=new THREE.FogExp2(0x0b0705,.034);
const HEMI=new THREE.HemisphereLight(0x8a6e5a,0x1a100a,.55);scene.add(HEMI);
const menuCam=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.05,120);scene.add(menuCam);
const _v=new THREE.Vector3(),_v2=new THREE.Vector3(),_q=new THREE.Quaternion(),_up=new THREE.Vector3(0,1,0);
const lin=h=>new THREE.Color(h).convertSRGBToLinear();
function std(o){o=o||{};const c=o.color,e=o.emissive;delete o.color;delete o.emissive;const m=new THREE.MeshStandardMaterial(Object.assign({roughness:.75,metalness:0},o));if(c!==undefined)m.color.copy(lin(c));if(e!==undefined)m.emissive.copy(lin(e));return m}
const stdv=o=>std(Object.assign({vertexColors:true},o||{}));

// ---------- procedural PBR surfaces
function surf(w,h,draw,str){
 const mk=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 const A=mk(),Hc=mk(),R=mk();draw(A.getContext('2d'),Hc.getContext('2d'),R.getContext('2d'),w,h);
 const hd=Hc.getContext('2d').getImageData(0,0,w,h).data,N=mk(),nx=N.getContext('2d'),nd=nx.createImageData(w,h);
 const H=(x,y)=>hd[(((y+h)%h)*w+((x+w)%w))*4]/255;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(H(x+1,y)-H(x-1,y))*str,dy=(H(x,y+1)-H(x,y-1))*str,l=Math.sqrt(dx*dx+dy*dy+1),o=(y*w+x)*4;nd.data[o]=(-dx/l*.5+.5)*255;nd.data[o+1]=(dy/l*.5+.5)*255;nd.data[o+2]=(1/l*.5+.5)*255;nd.data[o+3]=255}
 nx.putImageData(nd,0,0);
 const t=c=>{const x=new THREE.CanvasTexture(c);x.wrapS=x.wrapT=THREE.RepeatWrapping;x.anisotropy=8;return x};
 const map=t(A);map.encoding=THREE.sRGBEncoding;return{map,normalMap:t(N),roughnessMap:t(R)};
}
const speck=(c,w,h,n,a)=>{for(let i=0;i<n;i++){c.fillStyle=`rgba(${Math.random()<.5?0:255},${Math.random()<.5?0:255},${Math.random()<.5?0:255},${Math.random()*a})`;c.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2)}};
function stone(a,hc,r,w,h,cracks){
 a.fillStyle='#1a120c';a.fillRect(0,0,w,h);hc.fillStyle='#202020';hc.fillRect(0,0,w,h);r.fillStyle='#f0f0f0';r.fillRect(0,0,w,h);
 let y=0;while(y<h){const rh=58+rnd(26);let x=-rnd(90);while(x<w){const bw=90+rnd(70),m=4;
   a.fillStyle=`hsl(${20+rnd(14)},${10+rnd(14)}%,${24+rnd(14)}%)`;a.fillRect(x+m,y+m,bw-2*m,rh-2*m);
   for(let b=0;b<7;b++){const g=90+b*22;hc.fillStyle=`rgb(${g},${g},${g})`;hc.fillRect(x+m+b,y+m+b,bw-2*m-2*b,rh-2*m-2*b)}
   for(let k=0;k<40;k++){const v=150+rnd(90);hc.fillStyle=`rgba(${v},${v},${v},.5)`;hc.fillRect(x+m+8+Math.random()*(bw-30),y+m+8+Math.random()*(rh-30),3+rnd(9),3+rnd(7))}
   a.fillStyle='rgba(255,220,170,.06)';a.fillRect(x+m,y+m,bw-2*m,6);a.fillStyle='rgba(0,0,0,.25)';a.fillRect(x+m,y+rh-m-6,bw-2*m,6);
   r.fillStyle=`rgb(${200+rnd(40)},${200+rnd(40)},${200+rnd(40)})`;r.fillRect(x+m,y+m,bw-2*m,rh-2*m);x+=bw}y+=rh}
 speck(a,w,h,9000,.12);
 let gr=a.createLinearGradient(0,h*.72,0,h);gr.addColorStop(0,'rgba(30,40,20,0)');gr.addColorStop(1,'rgba(30,40,18,.6)');a.fillStyle=gr;a.fillRect(0,h*.72,w,h*.28);
 gr=a.createLinearGradient(0,0,0,h*.25);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');a.fillStyle=gr;a.fillRect(0,0,w,h*.25);
 if(cracks)for(let k=0;k<7;k++){let px=w*.5+rf(-60,60),py=h*.5+rf(-80,80);a.strokeStyle='rgba(0,0,0,.85)';hc.strokeStyle='#000';a.lineWidth=hc.lineWidth=4-k*.3;a.beginPath();hc.beginPath();a.moveTo(px,py);hc.moveTo(px,py);for(let s=0;s<9;s++){px+=rf(-40,40);py+=rf(-45,45);a.lineTo(px,py);hc.lineTo(px,py)}a.stroke();hc.stroke()}
 if(cracks){a.fillStyle='rgba(255,140,60,.12)';a.fillRect(0,0,w,h)}
}
const WALL=surf(512,640,(a,hc,r,w,h)=>stone(a,hc,r,w,h,false),3.2);
const CRACK=surf(512,640,(a,hc,r,w,h)=>stone(a,hc,r,w,h,true),3.2);
const FLOOR=surf(512,512,(a,hc,r,w,h)=>{
 a.fillStyle='#0e0a07';a.fillRect(0,0,w,h);hc.fillStyle='#181818';hc.fillRect(0,0,w,h);r.fillStyle='#fff';r.fillRect(0,0,w,h);
 for(let j=0;j<2;j++)for(let i=0;i<2;i++){const x=i*256+4+rnd(6),y=j*256+4+rnd(6),s=244-rnd(10);a.fillStyle=`hsl(${22+rnd(10)},${8+rnd(8)}%,${16+rnd(8)}%)`;a.fillRect(x,y,s,s);
  for(let b=0;b<6;b++){const g=110+b*20;hc.fillStyle=`rgb(${g},${g},${g})`;hc.fillRect(x+b,y+b,s-2*b,s-2*b)}r.fillStyle=`rgb(${185+rnd(50)},${185+rnd(50)},${185+rnd(50)})`;r.fillRect(x,y,s,s);
  a.strokeStyle='rgba(0,0,0,.55)';hc.strokeStyle='#202020';a.lineWidth=hc.lineWidth=2;for(let c=0;c<2;c++){a.beginPath();hc.beginPath();let px=x+rnd(s),py=y+rnd(s);a.moveTo(px,py);hc.moveTo(px,py);for(let k=0;k<5;k++){px+=rf(-40,40);py+=rf(-40,40);a.lineTo(px,py);hc.lineTo(px,py)}a.stroke();hc.stroke()}}
 speck(a,w,h,8000,.1);
 for(let k=0;k<3;k++){const x=rnd(w),y=rnd(h),rx=30+rnd(60),ry=20+rnd(40);r.fillStyle='rgb(35,35,35)';r.beginPath();r.ellipse(x,y,rx,ry,Math.random()*3,0,TAU);r.fill();a.fillStyle='rgba(0,0,0,.35)';a.beginPath();a.ellipse(x,y,rx,ry,0,0,TAU);a.fill()}
},2.5);
const WOOD=surf(256,320,(a,hc,r,w,h)=>{
 for(let i=0;i<5;i++){const x=i*51;a.fillStyle=`hsl(${24+rnd(6)},${35+rnd(15)}%,${18+rnd(8)}%)`;a.fillRect(x,0,51,h);hc.fillStyle='#b0b0b0';hc.fillRect(x+2,0,47,h);hc.fillStyle='#303030';hc.fillRect(x,0,2,h);a.fillStyle='rgba(0,0,0,.6)';a.fillRect(x,0,2,h);
  for(let k=0;k<26;k++){a.strokeStyle=`rgba(0,0,0,${Math.random()*.3})`;a.beginPath();const gx=x+4+Math.random()*43;a.moveTo(gx,0);a.bezierCurveTo(gx+rf(-6,6),h*.3,gx+rf(-6,6),h*.7,gx+rf(-4,4),h);a.stroke()}}
 r.fillStyle='#d8d8d8';r.fillRect(0,0,w,h);
 for(const y of [50,250]){a.fillStyle='#2c2a2a';a.fillRect(0,y,w,26);hc.fillStyle='#f0f0f0';hc.fillRect(0,y,w,26);r.fillStyle='#707070';r.fillRect(0,y,w,26);for(let x=12;x<w;x+=40){a.fillStyle='#4a4848';a.beginPath();a.arc(x,y+13,5,0,TAU);a.fill()}}
 speck(a,w,h,2500,.1);
},2.2);
// hero surfaces
function scrolls(ctxs,w,h,n,lw){for(let i=0;i<n;i++){const x=rnd(w),y=rnd(h),R=8+rnd(20),st=Math.random()*TAU,dir=Math.random()<.5?1:-1;for(const [c,col] of ctxs){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();for(let t=0;t<10;t+=.25){const rr=R*(1-t/11),an=st+t*dir;c.lineTo(x+Math.cos(an)*rr,y+Math.sin(an)*rr)}c.stroke()}}}
function knots(ctxs,w,h,lw){for(let y=0;y<h;y+=32)for(let x=0;x<w;x+=32)for(const [c,col] of ctxs){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();c.moveTo(x,y+16);c.bezierCurveTo(x+8,y,x+24,y+32,x+32,y+16);c.moveTo(x,y+16);c.bezierCurveTo(x+8,y+32,x+24,y,x+32,y+16);c.stroke()}}
const TX={
 leather:surf(256,256,(a,hc,r,w,h)=>{a.fillStyle='#4a2414';a.fillRect(0,0,w,h);hc.fillStyle='#808080';hc.fillRect(0,0,w,h);r.fillStyle='#b8b8b8';r.fillRect(0,0,w,h);speck(a,w,h,4000,.12);
  scrolls([[a,'rgba(18,6,2,.55)'],[hc,'#d8d8d8']],w,h,22,3);
  a.fillStyle='rgba(230,200,150,.45)';for(let x=4;x<w;x+=11){a.fillRect(x,10,6,2);a.fillRect(x,h-12,6,2)}
  for(let x=18;x<w;x+=48)for(const y of [26,h-28]){a.fillStyle='#b8b8b0';a.beginPath();a.arc(x,y,6,0,TAU);a.fill();hc.fillStyle='#fff';hc.beginPath();hc.arc(x,y,6,0,TAU);hc.fill();r.fillStyle='#303030';r.beginPath();r.arc(x,y,6,0,TAU);r.fill()}
  a.strokeStyle='rgba(20,10,4,.8)';a.lineWidth=2;for(let x=30;x<w;x+=48){a.beginPath();a.moveTo(x,60);a.lineTo(x+20,90);a.lineTo(x,120);a.lineTo(x+20,150);a.lineTo(x,180);a.stroke()}},3),
 wool:surf(256,256,(a,hc,r,w,h)=>{a.fillStyle='#3a6a2c';a.fillRect(0,0,w,h);hc.fillStyle='#808080';hc.fillRect(0,0,w,h);r.fillStyle='#fff';r.fillRect(0,0,w,h);for(let i=0;i<12000;i++){const x=Math.random()*w,y=Math.random()*h;a.fillStyle=`hsla(${92+rnd(28)},${30+rnd(25)}%,${24+rnd(26)}%,.55)`;a.fillRect(x,y,2,2);const v=rnd(255);hc.fillStyle=`rgba(${v},${v},${v},.5)`;hc.fillRect(x,y,2,2)}},2.2),
 fur:surf(256,256,(a,hc,r,w,h)=>{a.fillStyle='#4a3018';a.fillRect(0,0,w,h);hc.fillStyle='#606060';hc.fillRect(0,0,w,h);r.fillStyle='#fff';r.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const x=Math.random()*w,y=Math.random()*h,l=rf(5,14),an=PI/2+rf(-.6,.6),v=120+rnd(130);a.strokeStyle=`hsla(${24+rnd(12)},${30+rnd(25)}%,${18+rnd(38)}%,.75)`;hc.strokeStyle=`rgba(${v},${v},${v},.6)`;for(const c of [a,hc]){c.lineWidth=1.6;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(an)*l*.5+2,y+Math.sin(an)*l*.5,x+Math.cos(an)*l,y+Math.sin(an)*l);c.stroke()}}},2.6),
 gold:surf(256,256,(a,hc,r,w,h)=>{a.fillStyle='#c0903a';a.fillRect(0,0,w,h);hc.fillStyle='#707070';hc.fillRect(0,0,w,h);r.fillStyle='#606060';r.fillRect(0,0,w,h);knots([[a,'rgba(110,70,15,.75)'],[hc,'#e8e8e8'],[r,'#909090']],w,h,3);speck(a,w,h,2500,.15)},3),
 redgold:surf(256,256,(a,hc,r,w,h)=>{a.fillStyle='#7a1620';a.fillRect(0,0,w,h);hc.fillStyle='#707070';hc.fillRect(0,0,w,h);r.fillStyle='#a0a0a0';r.fillRect(0,0,w,h);speck(a,w,h,2000,.12);scrolls([[a,'#d6aa48'],[hc,'#f0f0f0'],[r,'#404040']],w,h,26,4);
  for(const [c,col] of [[a,'#d6aa48'],[hc,'#f0f0f0'],[r,'#404040']]){c.fillStyle=col;c.fillRect(0,0,w,14);c.fillRect(0,h-14,w,14)}},3),
 bow:surf(512,64,(a,hc,r,w,h)=>{a.fillStyle='#6e4020';a.fillRect(0,0,w,h);hc.fillStyle='#909090';hc.fillRect(0,0,w,h);r.fillStyle='#a8a8a8';r.fillRect(0,0,w,h);
  for(let i=0;i<70;i++){const y=Math.random()*h;a.strokeStyle=`rgba(${rnd(2)?30:140},${rnd(2)?15:80},8,.3)`;a.lineWidth=1;a.beginPath();a.moveTo(0,y);for(let x=0;x<=w;x+=16)a.lineTo(x,y+Math.sin(x*.03+i)*2);a.stroke()}
  for(let x=34;x<w;x+=64){a.fillStyle='rgba(28,12,4,.75)';hc.fillStyle='#2a2a2a';for(const c of [a,hc]){c.beginPath();c.ellipse(x,h/2,24,10,0,0,TAU);c.fill()}a.fillStyle='rgba(150,96,44,.7)';hc.fillStyle='#a0a0a0';for(const c of [a,hc]){c.beginPath();c.ellipse(x,h/2,19,7,0,0,TAU);c.fill()}
   a.strokeStyle='rgba(30,14,4,.85)';a.lineWidth=1.5;a.beginPath();a.moveTo(x-19,h/2);a.lineTo(x+19,h/2);for(let k=-14;k<=12;k+=4){a.moveTo(x+k,h/2);a.lineTo(x+k+5,h/2-5);a.moveTo(x+k,h/2);a.lineTo(x+k+5,h/2+5)}a.stroke()}},3),
 steel:surf(256,256,(a,hc,r,w,h)=>{a.fillStyle='#9a9ea4';a.fillRect(0,0,w,h);hc.fillStyle='#808080';hc.fillRect(0,0,w,h);r.fillStyle='#5a5a5a';r.fillRect(0,0,w,h);
  for(let i=0;i<600;i++){const x=Math.random()*w,y=Math.random()*h,an=Math.random()*PI,l=rf(5,30);a.strokeStyle=`rgba(${rnd(2)?40:230},${rnd(2)?40:230},${rnd(2)?40:230},.13)`;a.beginPath();a.moveTo(x,y);a.lineTo(x+Math.cos(an)*l,y+Math.sin(an)*l);a.stroke()}
  for(let i=0;i<220;i++){const x=Math.random()*w,y=Math.random()*h,s=1+Math.random()*2.5;a.fillStyle='rgba(40,36,32,.45)';hc.fillStyle='#404040';r.fillStyle='#a8a8a8';for(const c of [a,hc,r]){c.beginPath();c.arc(x,y,s,0,TAU);c.fill()}}},2),
 skin:surf(128,128,(a,hc,r,w,h)=>{a.fillStyle='#c98a66';a.fillRect(0,0,w,h);hc.fillStyle='#808080';hc.fillRect(0,0,w,h);r.fillStyle='#b0b0b0';r.fillRect(0,0,w,h);speck(a,w,h,1500,.05);for(let i=0;i<400;i++){const v=110+rnd(40);hc.fillStyle=`rgb(${v},${v},${v})`;hc.fillRect(Math.random()*w,Math.random()*h,2,2)}},1.2),
 hairy:surf(256,256,(a,hc,r,w,h)=>{a.fillStyle='#b27450';a.fillRect(0,0,w,h);hc.fillStyle='#808080';hc.fillRect(0,0,w,h);r.fillStyle='#b8b8b8';r.fillRect(0,0,w,h);speck(a,w,h,3000,.06);
  for(let i=0;i<1600;i++){const x=Math.random()*w,y=Math.random()*h,an=-PI/2+rf(-.5,.5),l=rf(3,8);a.strokeStyle=`rgba(50,26,12,${rf(.25,.6)})`;a.lineWidth=.8;a.beginPath();a.moveTo(x,y);a.lineTo(x+Math.cos(an)*l,y+Math.sin(an)*l);a.stroke()}
  for(let i=0;i<14;i++){const x=rnd(w);hc.strokeStyle='#b0b0b0';hc.lineWidth=5;hc.beginPath();hc.moveTo(x,0);hc.bezierCurveTo(x+rf(-30,30),h*.3,x+rf(-30,30),h*.7,x+rf(-20,20),h);hc.stroke()}},2),
 cloth:surf(256,256,(a,hc,r,w,h)=>{a.fillStyle='#8a1420';a.fillRect(0,0,w,h);hc.fillStyle='#808080';hc.fillRect(0,0,w,h);r.fillStyle='#e0e0e0';r.fillRect(0,0,w,h);for(let y=0;y<h;y+=2){a.fillStyle=`rgba(0,0,0,${Math.random()*.08})`;a.fillRect(0,y,w,1)}for(let i=0;i<10;i++){const x=rnd(w);for(const [c,col] of [[a,'rgba(0,0,0,.22)'],[hc,'#505050']]){c.strokeStyle=col;c.lineWidth=10;c.beginPath();c.moveTo(x,0);c.lineTo(x+rf(-10,10),h);c.stroke()}}
  for(const [c,col] of [[a,'#c89a3a'],[hc,'#d0d0d0']]){c.fillStyle=col;c.fillRect(0,h-26,w,16)}knots([[a,'rgba(90,10,10,.7)']],w,22,2)},2)
};
TX.robe=surf(256,256,(a,hc,r,w,h)=>{a.fillStyle='#dfe1e8';a.fillRect(0,0,w,h);hc.fillStyle='#808080';hc.fillRect(0,0,w,h);r.fillStyle='#b8b8b8';r.fillRect(0,0,w,h);
 scrolls([[a,'rgba(150,155,178,.35)'],[hc,'#a8a8a8']],w,h,34,2);
 for(let i=0;i<9;i++){const x=rnd(w);for(const [c,col] of [[a,'rgba(90,96,125,.16)'],[hc,'#505050']]){c.strokeStyle=col;c.lineWidth=12;c.beginPath();c.moveTo(x,0);c.lineTo(x+rf(-12,12),h);c.stroke()}}
 for(const [c,col] of [[a,'#c8973a'],[hc,'#e8e8e8'],[r,'#4a4a4a']]){c.fillStyle=col;c.fillRect(0,h-44,w,34)}
 for(const c of [a,hc]){c.save();c.translate(0,h-42)}knots([[a,'rgba(105,66,12,.9)'],[hc,'#ffffff']],w,30,2.5);for(const c of [a,hc])c.restore()},2.2);
const RUNECIRCLE=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.translate(128,128);x.strokeStyle='#fff';x.shadowColor='#bfe8ff';x.shadowBlur=8;
 for(const [r,lw] of [[122,3],[100,2],[84,2.5],[46,2]]){x.lineWidth=lw;x.beginPath();x.arc(0,0,r,0,TAU);x.stroke()}
 x.lineWidth=2;for(let k=0;k<24;k++){x.save();x.rotate(k/24*TAU);const g=k%5;x.beginPath();x.moveTo(0,-104);x.lineTo(0,-118);if(g===0){x.moveTo(0,-118);x.lineTo(6,-112)}else if(g===1){x.moveTo(-5,-110);x.lineTo(5,-116)}else if(g===2){x.moveTo(0,-112);x.lineTo(6,-106);x.lineTo(0,-104)}else if(g===3){x.moveTo(-5,-114);x.lineTo(5,-108)}else{x.moveTo(0,-118);x.lineTo(6,-111);x.lineTo(0,-104)}x.stroke();x.restore()}
 x.lineWidth=1.6;for(let k=0;k<6;k++){const a=k/6*TAU,b=(k+2)/6*TAU;x.beginPath();x.moveTo(Math.cos(a)*84,Math.sin(a)*84);x.lineTo(Math.cos(b)*84,Math.sin(b)*84);x.stroke()}
 for(let k=0;k<48;k++){const a=k/48*TAU,o=k%4?90:98;x.beginPath();x.moveTo(Math.cos(a)*84,Math.sin(a)*84);x.lineTo(Math.cos(a)*o,Math.sin(a)*o);x.stroke()}
 return new THREE.CanvasTexture(c)})();
const RUNE=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,256,256);x.strokeStyle='#fff';x.lineWidth=3;
 for(let y=14;y<256;y+=30)for(let i=8;i<248;i+=18){const g=rnd(5);x.beginPath();x.moveTo(i,y);x.lineTo(i,y+18);if(g===0){x.moveTo(i,y);x.lineTo(i+9,y+7)}else if(g===1){x.moveTo(i,y+9);x.lineTo(i+9,y)}else if(g===2){x.moveTo(i,y+5);x.lineTo(i+9,y+12);x.lineTo(i,y+18)}else if(g===3){x.moveTo(i-4,y+6);x.lineTo(i+6,y+12)}else{x.moveTo(i,y);x.lineTo(i+8,y+9);x.lineTo(i,y+18)}x.stroke()}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2.5,2.5);return t})();
const SMOKE=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.shadowColor='#fff';x.shadowBlur=10;
 for(let k=0;k<7;k++){x.strokeStyle=`rgba(255,255,255,${rf(.15,.4)})`;x.lineWidth=rf(2,6);x.beginPath();let px=64+rf(-20,20),py=124;x.moveTo(px,py);for(let s=0;s<6;s++){x.quadraticCurveTo(px+rf(-35,35),py-12,px+rf(-15,15),py-22);px=px+rf(-15,15);py-=22}x.stroke()}
 return new THREE.CanvasTexture(c)})();
const matFrom=(s,o)=>{o=Object.assign({},o||{});const tint=o.tint;delete o.tint;const m=new THREE.MeshStandardMaterial(Object.assign({map:s.map,normalMap:s.normalMap,roughnessMap:s.roughnessMap,roughness:1,metalness:0},o));if(tint!==undefined)m.color.copy(lin(tint));return m};
const MAT={
 leather:matFrom(TX.leather),leatherDark:matFrom(TX.leather,{tint:0x8a7060}),wool:matFrom(TX.wool),woolDark:matFrom(TX.wool,{tint:0x6a8a60}),robe:std({color:0xd8dce2,roughness:.95}),
 fur:matFrom(TX.fur),hair:matFrom(TX.fur,{tint:0xd07040}),hairBlack:matFrom(TX.fur,{tint:0x303030}),hairRed:matFrom(TX.fur,{tint:0xff6040}),
 gold:matFrom(TX.gold,{metalness:.85}),redgold:matFrom(TX.redgold,{metalness:.55}),cloth:matFrom(TX.cloth,{side:THREE.DoubleSide}),
 skin:matFrom(TX.skin),tan:matFrom(TX.hairy,{tint:0xffd8c0}),hairy:matFrom(TX.hairy),
 steel:matFrom(TX.steel,{metalness:.85}),iron:matFrom(TX.steel,{metalness:.8,tint:0x707070}),bowWood:matFrom(TX.bow),wood:matFrom(TX.bow,{tint:0xb08060}),dark:std({color:0x0a0806,roughness:.6}),
 bone:std({color:0xd8c898,roughness:.55,metalness:.2}),ruby:std({color:0xc0101c,roughness:.12,metalness:.4,emissive:0x400004})
};
MAT.robe=matFrom(TX.robe,{side:THREE.DoubleSide});MAT.gem=std({color:0xbfe8ff,roughness:.1,metalness:.2,emissive:0x3a8aff});MAT.beard=std({color:0xe6e6e6,roughness:.95});MAT.silver=std({color:0xe8eaf0,metalness:.9,roughness:.22});
class Ribbon extends THREE.Curve{constructor(ph,rad,turns,y0,y1){super();this.ph=ph;this.rad=rad;this.turns=turns;this.y0=y0;this.y1=y1}getPoint(t,o){o=o||new THREE.Vector3();const a=this.ph+t*TAU*this.turns;return o.set(Math.cos(a)*this.rad,this.y0+t*(this.y1-this.y0),Math.sin(a)*this.rad)}}
function makeStaff(len,below){const g=new THREE.Group(),top=len-below,add=(geo,mat,p,r)=>{const m=new THREE.Mesh(geo,mat);if(p)m.position.set(p[0],p[1],p[2]);if(r)m.rotation.set(r[0],r[1],r[2]);m.castShadow=true;g.add(m);return m};
 add(Cy(.03,.034,len,16),MAT.silver,[0,top-len/2,0]);
 add(new THREE.TubeGeometry(new Ribbon(0,.036,len*2.4,-below,top),Math.round(len*120),.012,6),MAT.gold);add(new THREE.TubeGeometry(new Ribbon(PI,.036,len*2.4,-below,top),Math.round(len*120),.009,6),MAT.silver);
 add(new THREE.TorusGeometry(.045,.016,8,20),MAT.gold,[0,top,0],[PI/2,0,0]);
 add(new THREE.TubeGeometry(new Ribbon(0,.07,1.15,top,top+.28),60,.016,6),MAT.silver);add(new THREE.TubeGeometry(new Ribbon(PI,.07,1.15,top,top+.28),60,.013,6),MAT.gold);
 add(new THREE.TorusGeometry(.14,.02,8,32,PI*1.35),MAT.silver,[0,top+.2,0],[0,0,-PI/2+.3]);add(new THREE.TorusGeometry(.125,.013,8,32,PI*1.25),MAT.gold,[0,top+.2,0],[0,PI/2,PI/2+.5]);
 add(Co(.016,.09,8),MAT.silver,[.09,top+.36,0],[0,0,-.6]);
 const orb=add(Sp(.08,20,14),new THREE.MeshBasicMaterial({color:0xdff4ff}),[0,top+.2,0]);const halo=add(Sp(.17,16,12),ADD({color:0x8fc8ff,opacity:.32}),[0,top+.2,0]);halo.castShadow=orb.castShadow=false;
 return{g,orb,halo}}
const wallMat=new THREE.MeshStandardMaterial(Object.assign({roughness:1,metalness:0},WALL));wallMat.normalScale.set(1.4,1.4);
const crackMat=new THREE.MeshStandardMaterial(Object.assign({roughness:1,metalness:0},CRACK));crackMat.normalScale.set(1.6,1.6);
const floorMat=new THREE.MeshStandardMaterial(Object.assign({roughness:1,metalness:0},FLOOR));floorMat.normalScale.set(1.2,1.2);
const ceilMat=new THREE.MeshStandardMaterial({map:FLOOR.map,normalMap:FLOOR.normalMap,roughness:1,color:lin(0x5a4636)});
const woodMat=new THREE.MeshStandardMaterial(Object.assign({roughness:1,metalness:.1},WOOD));
const wallGeo=new THREE.BoxGeometry(T,WALLH,T);

// merge parts into one vertex-coloured geometry (colours given in sRGB); keeps uvs
function merge(parts){
 const pos=[],nor=[],col=[],uv=[],m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),c=new THREE.Color();
 for(const pt of parts){const g0=pt[0],p=pt[2]||[0,0,0],r=pt[3]||[0,0,0],s=pt[4]||[1,1,1];
  const g=g0.index?g0.toNonIndexed():g0.clone();m.compose(new THREE.Vector3(p[0],p[1],p[2]),q.setFromEuler(e.set(r[0],r[1],r[2])),new THREE.Vector3(s[0],s[1],s[2]));g.applyMatrix4(m);c.setHex(pt[1]).convertSRGBToLinear();
  const P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv;for(let i=0;i<P.count;i++){pos.push(P.getX(i),P.getY(i),P.getZ(i));nor.push(N.getX(i),N.getY(i),N.getZ(i));col.push(c.r,c.g,c.b);uv.push(U?U.getX(i):0,U?U.getY(i):0)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));return g}
const Cy=(a,b,h,n,o,ts,tl)=>new THREE.CylinderGeometry(a,b,h,n||12,1,!!o,ts||0,tl===undefined?TAU:tl);
const Sp=(r,a,b)=>new THREE.SphereGeometry(r,a||14,b||10);
const Hs=(r)=>new THREE.SphereGeometry(r,14,8,0,TAU,0,PI/2);
const Bx=(x,y,z)=>new THREE.BoxGeometry(x,y,z);
const Co=(r,h,n)=>new THREE.ConeGeometry(r,h,n||10);
const V2=(x,y)=>new THREE.Vector2(x,y);
const Oc=r=>new THREE.OctahedronGeometry(r);
const Dd=r=>new THREE.DodecahedronGeometry(r);
const CYL=new THREE.CylinderGeometry(1,1,1,12),CYLT=new THREE.CylinderGeometry(.82,1,1,14),SPH=new THREE.SphereGeometry(1,14,10),BRACER=new THREE.CylinderGeometry(1.08,1.2,1,18,1,true);
const ext=(shape,depth,bev)=>{const g=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:2,curveSegments:18});g.translate(0,0,-depth/2);return g};

// ---------- weapons
const CRESCENT=ext((()=>{const s=new THREE.Shape();s.moveTo(.04,.15);s.quadraticCurveTo(.2,.18,.33,.42);s.quadraticCurveTo(.62,0,.33,-.42);s.quadraticCurveTo(.2,-.18,.04,-.15);s.lineTo(.04,.15);
 for(const [x,y] of [[.19,.06],[.19,-.06],[.27,.12],[.27,-.12]]){const h=new THREE.Path();h.absarc(x,y,.026,0,TAU,true);s.holes.push(h)}return s})(),.03,.012);
const BATWING=ext((()=>{const s=new THREE.Shape();s.moveTo(.1,.16);s.lineTo(.24,.56);s.quadraticCurveTo(.66,.1,.26,-.56);s.lineTo(.2,-.2);s.quadraticCurveTo(.28,-.12,.18,-.07);s.quadraticCurveTo(.27,0,.18,.07);s.quadraticCurveTo(.28,.12,.2,.2);s.lineTo(.1,.16);
 const h=new THREE.Path();h.absellipse(.38,0,.035,.12,0,TAU,true);s.holes.push(h);return s})(),.03,.012);
function axeParts(t){const W=t>=5,bc=[0x9a9ca2,0xd8dce2,0xb06058,0xe0f0f4,0xe8f0f8][t-1],P=[];
 P.push([W?BATWING:CRESCENT,bc,[0,.38,0],[0,0,0],[1,1,1],'blade'],[W?BATWING:CRESCENT,bc,[0,.38,0],[0,PI,0],[1,1,1],'blade']);
 P.push(W?[Cy(.03,.032,1.05,12),0xa8aeb6,[0,-.1,0],0,0,'steel']:[Cy(.034,.038,1.05,12),0x6a4424,[0,-.1,0],0,0,'wood']);
 P.push([Cy(.048,.048,.07,12),0x55555a,[0,.2,0],0,0,'iron'],[Cy(.048,.048,.07,12),0x55555a,[0,.56,0],0,0,'iron'],[Co(.03,.18,8),bc,[0,.7,0],0,0,'blade']);
 if(!W){P.push([Bx(.09,.32,.06),0x55555a,[0,.38,0],0,0,'iron']);for(let y=-.5;y<.15;y+=.13)P.push([Sp(.013,6,4),0xa0a0a0,[0,y,.036],0,0,'iron']);P.push([Sp(.04),0x55555a,[0,-.64,0],0,0,'iron'])}
 else{P.push([new THREE.TorusGeometry(.15,.024,8,28),0x9aa0a8,[0,.38,0],0,0,'steel']);for(let k=0;k<8;k++){const a=k/8*TAU;P.push([Co(.028,.12,6),0x8a9098,[Math.cos(a)*.19,.38+Math.sin(a)*.19,0],[0,0,a-PI/2],0,'steel'])}
  P.push([Sp(.075),0xd8c890,[0,.4,0],0,[1,1.1,.95],'bone'],[Bx(.075,.045,.05),0xd8c890,[0,.32,.012],0,0,'bone'],[Sp(.02),0x101010,[-.027,.41,.062],0,0,'dark'],[Sp(.02),0x101010,[.027,.41,.062],0,0,'dark']);
  for(let y=-.55;y<.1;y+=.06)P.push([Cy(.036,.036,.02,12),0x8a9098,[0,y,0],0,0,'steel']);P.push([Sp(.05),0xd8c890,[0,-.66,0],0,[1,1.1,1],'bone'])}
 return P}
const DAGBLADE=ext((()=>{const s=new THREE.Shape();s.moveTo(0,.42);s.quadraticCurveTo(.058,.24,.044,.07);s.quadraticCurveTo(.052,.012,.03,0);s.lineTo(-.03,0);s.quadraticCurveTo(-.052,.012,-.044,.07);s.quadraticCurveTo(-.058,.24,0,.42);return s})(),.008,.007);
const DAGGUARD=ext((()=>{const s=new THREE.Shape();s.moveTo(-.13,-.04);s.quadraticCurveTo(-.07,.025,0,.018);s.quadraticCurveTo(.07,.025,.13,-.04);s.lineTo(.12,-.055);s.quadraticCurveTo(.06,-.008,0,-.016);s.quadraticCurveTo(-.06,-.008,-.12,-.055);s.lineTo(-.13,-.04);return s})(),.028,.006);
function daggerParts(t){const bc=[0xc8ccd2,0xe0e6ee,0xe8e0d0,0xd8eef8,0xe0f0ff][t-1],P=[[DAGBLADE,bc,[0,0,0],0,0,'blade'],[Bx(.008,.3,.018),0xf0f0f0,[0,.17,0],0,0,'blade'],[DAGGUARD,0xc8983a,[0,0,0],0,0,'gold'],
 [Oc(.022),0xc0101c,[0,.005,.02],0,[1,1.3,.7],'ruby'],[Oc(.022),0xc0101c,[0,.005,-.02],0,[1,1.3,.7],'ruby'],[Cy(.017,.019,.11,12),0x7a1620,[0,-.065,0],0,0,'redgold'],[Sp(.027),0xc8983a,[0,-.135,0],0,0,'gold'],[Co(.014,.04,8),0xc8983a,[0,-.17,0],[PI,0,0],0,'gold']];
 if(t>=5)for(const y of [.1,.17,.24,.31]){const w=.05-y*.06;P.push([Co(.011,.055,5),bc,[w,y,0],[0,0,-2.214],0,'blade'],[Co(.011,.055,5),bc,[-w,y,0],[0,0,2.214],0,'blade'])}
 return P}
function arrowParts(){const P=[[Cy(.011,.011,.82,6),0xc8a878,[0,0,0],[PI/2,0,0]],[Co(.03,.1,4),0xd0d4d8,[0,0,.46],[PI/2,0,0]],[Cy(.014,.012,.04,6),0x3a2a1a,[0,0,.4],[PI/2,0,0]],[Cy(.014,.014,.03,6),0x2a1a10,[0,0,-.41],[PI/2,0,0]]];
 for(let k=0;k<3;k++){const a=k*TAU/3;for(let s=0;s<5;s++)P.push([Bx(.003,.026,.026),s%2?0x6a4a2a:0xf0e6d0,[Math.cos(a)*.026,Math.sin(a)*.026,-.28-s*.026],[0,0,a-PI/2]])}return P}
const strip=P=>P.map(p=>[p[0],p[1],p[2],p[3]||[0,0,0],p[4]||[1,1,1]]);
function buildParts(P,mats){const g=new THREE.Group();for(const p of P){const m=new THREE.Mesh(p[0],mats[p[5]]||MAT.iron);m.position.set(...p[2]);if(p[3])m.rotation.set(...p[3]);if(p[4])m.scale.set(...p[4]);g.add(m)}return g}
function bladeMat(t,glow,base){const m=new THREE.MeshStandardMaterial({map:TX.steel.map,normalMap:TX.steel.normalMap,roughnessMap:TX.steel.roughnessMap,metalness:.9,roughness:1});m.color.copy(lin(base));if(glow&&t>=4){m.emissiveMap=RUNE;m.emissive.copy(lin(glow));m.emissiveIntensity=1.6}else if(glow){m.emissive.copy(lin(glow));m.emissiveIntensity=.08}return m}

// ---------- monsters
const GEO={};
{const tat=[];for(let k=0;k<9;k++){const a=k/9*TAU;tat.push([Co(.13,.45,5),0xc8d0ee,[Math.sin(a)*.58,-.05,Math.cos(a)*.58],[PI,0,0]])}
GEO.ghost=merge([[new THREE.LatheGeometry([V2(.6,.12),V2(.66,.3),V2(.58,.7),V2(.54,1.15),V2(.46,1.48),V2(.3,1.72),V2(.01,1.8)],18),0xdfe6ff],
 [Hs(.36),0xc0c8e8,[0,1.6,-.02],[0,0,0],[1,1.15,1]],[Sp(.24),0x05060c,[0,1.56,.17],[0,0,0],[1,1.1,.8]],
 [Co(.1,.75,6),0xd6dcf8,[-.48,1.18,.3],[1.2,0,.35]],[Co(.1,.75,6),0xd6dcf8,[.48,1.18,.3],[1.2,0,-.35]]].concat(tat))}
GEO.grunt=merge([[Cy(.14,.16,.62),0x4a3826,[-.2,.4,0]],[Cy(.14,.16,.62),0x4a3826,[.2,.4,0]],[Bx(.22,.14,.36),0x2a1c10,[-.2,.07,.05]],[Bx(.22,.14,.36),0x2a1c10,[.2,.07,.05]],
 [Cy(.4,.46,.85,14),0x5a3a20,[0,1.1,0]],[Sp(.42),0x6f8a3a,[0,1.0,.1],[0,0,0],[1,.8,.8]],[Cy(.5,.5,.12,14),0x2a1c10,[0,.75,0]],[Bx(.12,.1,.08),0xc0a040,[0,.75,.48]],
 [Hs(.24),0x8a8f96,[-.5,1.48,0],[0,0,-.4]],[Hs(.24),0x8a8f96,[.5,1.48,0],[0,0,.4]],[Cy(.1,.12,.6),0x6f8a3a,[-.58,1.12,.1],[.3,0,.2]],[Cy(.1,.12,.6),0x6f8a3a,[.58,1.12,.1],[.3,0,-.2]],
 [Sp(.3),0x6f8a3a,[0,1.75,.05]],[Bx(.3,.14,.22),0x5f7a30,[0,1.6,.18]],[Hs(.32),0x6a6e74,[0,1.82,0]],[Co(.06,.3,6),0xe8dcc0,[-.28,2.0,0],[0,0,.9]],[Co(.06,.3,6),0xe8dcc0,[.28,2.0,0],[0,0,-.9]],
 [Co(.035,.14,5),0xf0ead8,[-.09,1.62,.3],[-.4,0,0]],[Co(.035,.14,5),0xf0ead8,[.09,1.62,.3],[-.4,0,0]],
 [Cy(.06,.16,1.0,8),0x5a3a1c,[.62,1.0,.4],[.9,0,-.2]],[Co(.05,.14,4),0xa0a4aa,[.66,1.3,.9],[.9,0,0]],[Co(.05,.14,4),0xa0a4aa,[.55,1.25,.85],[.9,0,.9]],[Co(.05,.14,4),0xa0a4aa,[.75,1.22,.8],[.9,0,-.9]]]);
{const wing=new THREE.Shape();wing.moveTo(0,0);wing.lineTo(1.1,.55);wing.lineTo(1.2,-.1);wing.lineTo(.95,.05);wing.lineTo(.85,-.35);wing.lineTo(.6,-.05);wing.lineTo(.45,-.4);wing.lineTo(.3,-.05);wing.lineTo(0,-.2);
 const wg=new THREE.ShapeGeometry(wing);
 GEO.demon=merge([[Cy(.13,.1,.5),0x5a0f0c,[-.22,.62,-.05],[.35,0,0]],[Cy(.1,.08,.5),0x5a0f0c,[-.22,.22,.08],[-.35,0,0]],[Cy(.13,.1,.5),0x5a0f0c,[.22,.62,-.05],[.35,0,0]],[Cy(.1,.08,.5),0x5a0f0c,[.22,.22,.08],[-.35,0,0]],
  [Cy(.3,.42,.9,14),0x8a1a14,[0,1.25,0]],[Sp(.44),0x9a221a,[0,1.6,.05],[0,0,0],[1.15,.8,.85]],[Bx(.08,.4,.02),0xffa020,[0,1.45,.42]],[Sp(.3),0xa02a1e,[0,2.08,.04]],[Bx(.3,.12,.2),0x7a120e,[0,1.96,.22]],
  [Co(.08,.5,8),0xe0d0a0,[-.22,2.42,-.05],[-.4,0,.55]],[Co(.08,.5,8),0xe0d0a0,[.22,2.42,-.05],[-.4,0,-.55]],
  [Cy(.1,.12,.65),0x8a1a14,[-.6,1.4,.15],[.5,0,.4]],[Cy(.1,.12,.65),0x8a1a14,[.6,1.4,.15],[.5,0,-.4]],[Co(.04,.12,4),0x111111,[-.7,1.1,.45],[1.5,0,0]],[Co(.04,.12,4),0x111111,[.7,1.1,.45],[1.5,0,0]],
  [wg,0x3a0806,[.25,1.75,-.32],[0,-.5,0],[1.3,1.3,1]],[wg,0x3a0806,[-.25,1.75,-.32],[0,PI+.5,0],[1.3,1.3,1]],[Co(.06,.9,6),0x6a100c,[0,.85,-.55],[-1.9,0,0]],[Co(.08,.2,4),0x6a100c,[0,.55,-.95],[-1.9,0,0]]])}
GEO.lobber=merge([[Cy(.1,.1,.4),0x4a3020,[-.14,.22,0]],[Cy(.1,.1,.4),0x4a3020,[.14,.22,0]],[Sp(.34),0x8a6a40,[0,.72,.05],[0,0,0],[1,1.1,.9]],[Sp(.36),0x6a5030,[0,.9,-.32]],[Cy(.03,.03,.5,5),0x3a2a1a,[0,1.1,-.2],[.6,0,0]],
 [Sp(.24),0x9a8050,[0,1.12,.12]],[Co(.1,.32,6),0x9a8050,[-.26,1.2,.08],[0,0,1.2]],[Co(.1,.32,6),0x9a8050,[.26,1.2,.08],[0,0,-1.2]],[Co(.05,.14,5),0xb09060,[0,1.1,.36],[1.4,0,0]],[Dd(.16),0x777068,[.32,1.05,.25]],[Cy(.07,.08,.4),0x8a6a40,[.3,.85,.2],[.6,0,-.3]]]);
GEO.sorcerer=merge([[Co(.62,1.7,16),0x4a1a6a,[0,.85,0]],[Cy(.36,.5,.5,14),0x5a2280,[0,1.5,0]],[Co(.36,.7,14),0x4a1a6a,[0,2.0,-.05]],[Sp(.22),0x0a0412,[0,1.82,.12]],[Cy(.3,.32,.08,14),0xd0a040,[0,1.32,0]],
 [Cy(.09,.12,.6),0x5a2280,[-.45,1.4,.15],[.6,0,.4]],[Cy(.09,.12,.6),0x5a2280,[.45,1.4,.15],[.6,0,-.4]],[Cy(.03,.03,2.1,6),0x2a1a10,[.6,1.05,.3]],[Oc(.14),0xd890ff,[.6,2.2,.3],[0,0,0],[1,1.6,1]]]);
GEO.death=merge([[Co(.62,2.0,18),0x121014,[0,1.0,0]],[Cy(.4,.5,.4,14),0x181418,[0,1.75,0]],[Co(.42,.9,14),0x101012,[0,2.3,-.08]],[Sp(.2),0xd8d0c0,[0,2.02,.12],[0,0,0],[.9,1.1,.9]],[Bx(.24,.12,.06),0x1a1612,[0,1.94,.29]],
 [Cy(.1,.13,.7),0x121014,[-.5,1.55,.2],[.7,0,.4]],[Cy(.1,.13,.7),0x121014,[.5,1.55,.2],[.7,0,-.4]],[Cy(.035,.035,2.6,6),0x3a2a1a,[.7,1.4,.35],[0,0,.15]],
 [new THREE.TorusGeometry(.6,.035,4,20,PI*.7),0xc8ccd2,[.55,2.55,.05],[PI/2,0,.4],[1,1,.3]]]);
GEO.axe=merge(strip(axeParts(2))).translate(0,-.1,0);GEO.axe5=merge(strip(axeParts(5))).translate(0,-.1,0);
GEO.knife=merge(strip(daggerParts(2))).translate(0,-.1,0);GEO.knife5=merge(strip(daggerParts(5))).translate(0,-.1,0);
GEO.arrow=merge(arrowParts());
const ITEMGEO={
 food:merge([[Cy(.5,.45,.06,20),0xd8d0c0,[0,.03,0]],[Sp(.3),0x8a3a1c,[0,.3,0],[0,0,0],[1.35,.9,1]],[Sp(.22),0xa8522a,[.05,.38,.05],[0,0,0],[1.2,.6,.9]],[Cy(.05,.05,.5,6),0xf0ead8,[.45,.33,0],[0,0,PI/2]],[Sp(.08),0xf0ead8,[.7,.36,.04]],[Sp(.08),0xf0ead8,[.7,.3,-.04]],[Sp(.1),0x40a030,[-.3,.1,.2]]]),
 potion:merge([[Sp(.3,16,12),0x2f6bff,[0,.32,0]],[Cy(.08,.1,.24,10),0x8fb0ff,[0,.66,0]],[Cy(.09,.08,.1,8),0x8a5a30,[0,.82,0]]]),
 charm:merge([[new THREE.TorusGeometry(.3,.06,10,24),0xf0c040,[0,.7,0]],[Oc(.17),0xff3070,[0,.7,0]],[Cy(.02,.02,.4,4),0xf0c040,[0,1.1,0]]]),
 key:merge([[new THREE.TorusGeometry(.17,.055,8,16),0xf2c94c,[-.32,.6,0]],[Bx(.62,.08,.08),0xf2c94c,[.12,.6,0]],[Bx(.08,.2,.08),0xf2c94c,[.36,.48,0]],[Bx(.08,.15,.08),0xf2c94c,[.22,.5,0]]]),
 treasure:merge([[Co(.5,.42,14),0xd8a830,[0,.21,0]],[Cy(.13,.13,.04,12),0xffd24a,[.35,.05,.2]],[Cy(.13,.13,.04,12),0xffd24a,[-.3,.05,.3]],[Cy(.13,.13,.04,12),0xffd24a,[0,.45,0]],[Oc(.12),0xff2a40,[.15,.38,.15]],[Oc(.1),0x2aff80,[-.18,.32,.1]],[Oc(.1),0x40a0ff,[0,.3,-.25]]]),
 chest:merge([[Bx(1.1,.6,.72),0x6b4422,[0,.3,0]],[Cy(.36,.36,1.1,14,false,0,PI),0x7a4e28,[0,.6,0],[0,0,PI/2]],[Bx(.08,.64,.76),0xd0a040,[-.4,.3,0]],[Bx(.08,.64,.76),0xd0a040,[.4,.3,0]],[Bx(.16,.18,.06),0xe8c050,[0,.56,.37]]])
};
const IMAT={food:stdv({roughness:.55}),potion:stdv({roughness:.08,metalness:.1,transparent:true,opacity:.85,emissive:0x0a1a60}),charm:stdv({roughness:.25,metalness:.9}),key:stdv({roughness:.3,metalness:.95}),treasure:stdv({roughness:.28,metalness:.9}),chest:stdv({roughness:.7,metalness:.2})};
const GENGEO=merge([[Cy(1.0,1.15,.4,8),0x4a423a,[0,.2,0]],[Cy(.85,1.0,.3,8),0x5a5048,[0,.5,0]],[Cy(.55,.55,.08,16),0x050202,[0,.66,0]],[Sp(.22),0xe8e0c8,[.6,.75,.35]],[Sp(.22),0xe8e0c8,[-.55,.72,-.35]],[Sp(.2),0xe8e0c8,[.35,.72,-.6]],[Sp(.2),0xe8e0c8,[-.3,.75,.6]],
 [Cy(.06,.06,.9,6),0xe8e0c8,[-.3,.68,.65],[0,0,1.2]],[Cy(.06,.06,.9,6),0xe8e0c8,[.7,.62,0],[1.3,0,.2]],[Sp(.07),0x000000,[.55,.8,.54]],[Sp(.07),0x000000,[.68,.8,.48]],[Co(.12,.5,6),0x3a342e,[.9,.6,-.6]],[Co(.12,.6,6),0x3a342e,[-.9,.6,.5]]]);
const genMat=stdv({roughness:.85});
const DOORGEO=new THREE.BoxGeometry(T,WALLH*.94,T*.5);
const SCONCE=merge([[Bx(.3,.45,.06),0x2a2826,[0,0,.03]],[Bx(.06,.06,.42),0x2a2826,[0,-.08,.22]],[Cy(.13,.07,.18,10),0x353230,[0,.04,.42]],[Cy(.04,.05,.42,6),0x4a3018,[0,.2,.42]]]);
const DECOR=merge([[Dd(.22),0x4a423a,[0,.1,0]],[Dd(.14),0x3a342e,[.35,.06,.15]],[Dd(.1),0x5a5048,[-.25,.05,.25]],[Cy(.035,.035,.5,5),0xd8d0c0,[.1,.04,-.25],[0,.6,PI/2]],[Sp(.13),0xd8d0c0,[-.15,.12,-.2]],[Cy(.03,.03,.35,5),0xd8d0c0,[-.3,.03,-.1],[0,-.4,PI/2]]]);
const decorMat=stdv({roughness:.9});

// ---------- glows
function glowTex(fn){const c=document.createElement('canvas');c.width=c.height=64;fn(c.getContext('2d'));return new THREE.CanvasTexture(c)}
const SOFT=glowTex(x=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)});
const FLAME=glowTex(x=>{x.save();x.translate(32,40);x.scale(1,1.6);const g=x.createRadialGradient(0,0,0,0,0,20);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(.3,'rgba(255,200,90,.9)');g.addColorStop(.65,'rgba(255,90,20,.45)');g.addColorStop(1,'rgba(120,20,0,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,20,0,TAU);x.fill();x.restore()});
class Glow{constructor(tex,size,max){this.max=max;this.n=0;this.size=size;this.pos=new Float32Array(max*3);this.col=new Float32Array(max*3);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(this.pos,3));g.setAttribute('color',new THREE.BufferAttribute(this.col,3));g.attributes.position.setUsage(THREE.DynamicDrawUsage);g.attributes.color.setUsage(THREE.DynamicDrawUsage);
 this.mat=new THREE.PointsMaterial({size,map:tex,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,sizeAttenuation:true});this.pts=new THREE.Points(g,this.mat);this.pts.frustumCulled=false;this.g=g;scene.add(this.pts)}
 add(x,y,z,r,g,b){if(this.n>=this.max)return;const i=this.n*3;this.pos[i]=x;this.pos[i+1]=y;this.pos[i+2]=z;this.col[i]=r;this.col[i+1]=g;this.col[i+2]=b;this.n++}
 end(){this.g.setDrawRange(0,this.n);this.g.attributes.position.needsUpdate=true;this.g.attributes.color.needsUpdate=true}scale(s){this.mat.size=this.size*s}}
const LAVAM={state:0,geo:null,mat:null,m:null,max:220,H:[2.3,1.55,1.05,.62],HITS:[[10,20],[5,10],[3,5],[1,1]],uT:{value:0}};
const UNI={state:0,data:null,mesh:null,q1:null,q2:null,ringM:[],warnM:[],corpse:null};
const GL={flame:new Glow(FLAME,1.7,400),halo:new Glow(SOFT,3.2,300),orb:new Glow(SOFT,1.2,900),eye:new Glow(SOFT,.3,1200),spark:new Glow(SOFT,.32,1800)};
const RGB=h=>[(h>>16&255)/255,(h>>8&255)/255,(h&255)/255];

// ---------- instanced pools
class Pool{constructor(geo,mat,max){this.m=new THREE.InstancedMesh(geo,mat,max);this.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);this.m.frustumCulled=false;this.max=max;this.n=0;this.m.setColorAt(0,new THREE.Color(1,1,1));this.m.count=0;scene.add(this.m)}}
const ADD=o=>new THREE.MeshBasicMaterial(Object.assign({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending},o||{}));
const POOLS={
 ghost:new Pool(GEO.ghost,stdv({transparent:true,opacity:.7,emissive:0x3a4a8a,roughness:.4,side:THREE.DoubleSide,depthWrite:false}),420),
 grunt:new Pool(GEO.grunt,stdv({roughness:.75,metalness:.15}),420),
 demon:new Pool(GEO.demon,stdv({roughness:.45,emissive:0x2a0402,side:THREE.DoubleSide}),420),
 lobber:new Pool(GEO.lobber,stdv({roughness:.85}),300),
 sorcerer:new Pool(GEO.sorcerer,stdv({roughness:.55,emissive:0x14061e}),300),
 gargoyle:new Pool(GEO.demon,stdv({roughness:.5,emissive:0x0a2004,side:THREE.DoubleSide}),420),naga:new Pool(GEO.grunt,stdv({roughness:.6}),300),eel:new Pool(GEO.ghost,stdv({roughness:.3,emissive:0x0a3a14}),200),drowned:new Pool(GEO.grunt,stdv({roughness:.8}),300),gremlin:new Pool(GEO.grunt,stdv({roughness:.7}),120),drownbrute:new Pool(GEO.grunt,stdv({roughness:.8}),200),
 death:new Pool(GEO.death,stdv({roughness:.95,metalness:.1,side:THREE.DoubleSide}),20),
 axe:new Pool(GEO.axe,stdv({metalness:.85,roughness:.32}),150),haxe:new Pool(new THREE.BoxGeometry(.001,.001,.001),stdv({metalness:.55,roughness:.35,emissive:0x302818}),80),naxe:new Pool(new THREE.BoxGeometry(.001,.001,.001),stdv({metalness:.25,roughness:.6}),150),axe5:new Pool(GEO.axe5,stdv({metalness:.85,roughness:.32,emissive:0x203040}),150),
 arrow:new Pool(GEO.arrow,stdv({roughness:.6}),400),
 knife:new Pool(GEO.knife,stdv({metalness:.85,roughness:.3}),400),knife5:new Pool(GEO.knife5,stdv({metalness:.85,roughness:.3,emissive:0x103040}),400),
 rock:new Pool(Dd(.22),std({color:0x7a7068,roughness:.95}),80),
 bolt:new Pool(new THREE.SphereGeometry(.16,10,8),ADD(),400),
 fire:new Pool(new THREE.SphereGeometry(.26,10,8),ADD(),200),
 part:new Pool(new THREE.BoxGeometry(.12,.12,.12),std({roughness:.8}),600)
};
const D=new THREE.Object3D();D.rotation.order='YXZ';const TC=new THREE.Color();

// ---------- sound
const BUILD='20261221143123',V=u=>u+(u.indexOf('?')<0?'?':'&')+'v='+BUILD;
let AC=null,musicOn=true,musicT=0,step=0,nb=null;const lastS={};
function initAudio(){try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();const b=AC.createBuffer(1,AC.sampleRate,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;nb=b}if(AC.state==='suspended')AC.resume()}catch(e){AC=null}}
let SFXK=1;/* sounds made for someone else's shot play quieter */
function tone(f,d,type,v,f2,at){if(!AC)return;v*=SFXK;const t=at||AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v||.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02)}
function noise(d,v,f){if(!AC||!nb)return;v*=SFXK;const t=AC.currentTime,s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nb;fl.type='lowpass';fl.frequency.value=f||800;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(g);g.connect(AC.destination);s.start(t);s.stop(t+d)}
function sfx(name){const n=performance.now();if(lastS[name]&&n-lastS[name]<45)return;lastS[name]=n;const at=AC?AC.currentTime:0;switch(name){
 case 'axe':break;case 'swish':noise(.2,.1,2600);noise(.12,.05,6000);tone(520,.1,'sine',.015,180);break;case 'arrow':tone(900,.06,'triangle',.05,1700);noise(.05,.04,3000);break;case 'magic':tone(1300,.12,'sine',.05,380);tone(2600,.08,'sine',.02,900);break;case 'knife':break;
 case 'ascend':[523,659,784,1047,1319].forEach((f,i)=>tone(f,3.2,'sine',.028,f*1.06,at+i*.12));noise(1.2,.03,7000);break;
 case 'hit':tone(240,.05,'square',.03,110);break;case 'kill':tone(140,.09,'sawtooth',.04,55);break;case 'hurt':tone(160,.1,'square',.05,70);break;case 'clang':tone(1800,.15,'square',.03,1600);break;
 case 'zap':noise(.05,.05,5200);tone(1400+Math.random()*1200,.04,'sawtooth',.02,300+Math.random()*600);break;case 'fizzle':noise(.35,.06,2200);tone(600,.3,'sine',.03,90);break;case 'charged':tone(440,.5,'sine',.06,880);tone(1320,.4,'triangle',.03,1760,at+.1);noise(.3,.05,6000);break;case 'shock':noise(.9,.4,900);tone(160,.8,'sawtooth',.12,40);tone(1200,.35,'sine',.05,200);noise(.4,.2,5000);break;
 case 'food':tone(520,.1,'triangle',.08,880);tone(880,.12,'triangle',.06,0,at+.08);break;case 'gold':tone(1200,.08,'square',.04);tone(1600,.1,'square',.04,0,at+.07);break;
 case 'key':tone(1000,.15,'triangle',.06,1500);break;case 'door':noise(.4,.2,300);tone(90,.3,'sawtooth',.06,50);break;case 'wood':noise(.1,.1,900);break;case 'crumble':noise(.8,.35,350);tone(60,.5,'sawtooth',.08,30);break;
 case 'slam':noise(.7,.5,260);tone(70,.6,'sawtooth',.18,28);break;case 'potion':noise(.8,.35,1400);tone(200,.7,'square',.08,1400);break;
 case 'heal':tone(600,.35,'sine',.08,1300);break;case 'dash':tone(300,.14,'triangle',.05,1000);break;case 'swing':noise(.15,.15,1800);break;case 'drain':tone(90,.2,'sawtooth',.05,60);break;
 case 'up':[523,659,784,1047].forEach((f,i)=>tone(f,.14,'square',.05,0,at+i*.08));break;case 'gen':noise(.5,.3,600);tone(120,.4,'square',.06,40);break;case 'fireball':tone(300,.25,'sawtooth',.03,120);break;case 'lob':tone(260,.2,'triangle',.04,520);break;case 'thud':noise(.25,.2,400);break;
 case 'lavarise':noise(1.3,.22,220);tone(50,1.1,'sawtooth',.06,95);for(let i=0;i<6;i++)tone(140+Math.random()*120,.09,'sine',.045,380+Math.random()*200,at+.15+i*.13);break;
 case 'lavahit':noise(.16,.09,2600);tone(150,.07,'sine',.035,70);break;
 case 'lavasplit':tone(130,.28,'sine',.13,42);noise(.35,.22,650);tone(260,.16,'sine',.06,900,at+.06);tone(200,.12,'sine',.05,700,at+.14);break;
 case 'lavadie':noise(.55,.14,3800);tone(420,.3,'sine',.03,90);break;
 case 'whoosh':noise(1.6,.22,500);tone(300,1.5,'sine',.05,60);break;
 case 'lavablub':tone(90+Math.random()*70,.1,'sine',.025,220+Math.random()*120);break;}}
const RIFF=[40,40,52,40,43,43,55,43,38,38,50,38,45,47,48,47];
// your "Dungeon Master" soundtrack: one part per level, at 40% volume so the sound effects stay clear
const SONGS=[1,2,3,4].map(n=>`music/dungeon-master-${n}.mp3`),BGM=new Audio();BGM.loop=true;BGM.preload='auto';BGM.volume=.2;let bgmSrc='',bgmT=-9999;
const songFor=()=>G.treasure?G.level%SONGS.length:(G.level-1)%SONGS.length;
// angel levels play "Healing Waters" instead, faint far away and loud by her spring, and from her direction
const ANGEL_SONG='music/healing-waters.mp3',GLEN_SONG='music/glen-theme.mp3';
// level 1 Dungeon Master, level 2 Dungeon Love, level 3 Dung Eater, then they take turns (angel, flood and treasure levels have their own; Dig Down past 15)
const ROT=['music/dungeon-master-1.mp3','music/dungeon-love.mp3','music/dung-eater.mp3'],TREASURE_SONG='music/treasure-room-run.mp3';
// recorded voice lines, played over the music on every device (phones and headsets ignore the browser's speech voice)
const VO={},VON=['treasure','run-go','strength'];let duckUntil=0;
function voPreload(){if(!AC||VO._p)return;VO._p=1;for(const n of VON)fetch(V('music/vo-'+n+'.mp3')).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>{const q=AC.decodeAudioData(b,ok,no);if(q&&q.then)q.then(ok,no)})).then(buf=>{VO[n]=buf}).catch(()=>{})}
function voice(n,duck,tries){const n0=n;let vol=n==='strength'||n==='treasure'?.15:1;if(n==='strength2'){n='strength';vol=.55}if(!tries&&window.__vlog)window.__vlog.push(n+(duck?'(duck)':''));if(!AC||G&&G.demo)return;voPreload();const b=VO[n];if(!b){if((tries||0)<12)setTimeout(()=>voice(n0,duck,(tries||0)+1),250);return}
 try{const s=AC.createBufferSource(),g=AC.createGain();g.gain.value=vol;s.buffer=b;s.connect(g);g.connect(AC.destination);s.start();if(duck)duckUntil=performance.now()+b.duration*1000+300}catch(e){}}let BGMR=null;const _ad=new THREE.Vector3();
function bgmRoute(){if(BGMR!==null||!AC)return;try{const s=AC.createMediaElementSource(BGM),g=AC.createGain(),pan=AC.createStereoPanner?AC.createStereoPanner():null;if(pan){s.connect(pan);pan.connect(g)}else s.connect(g);g.connect(AC.destination);g.gain.value=.14;BGM.volume=1;BGMR={g,pan}}catch(e){BGMR=false}}
function musicMix(){const base=CINE.on?(CINE.playing?.16:.35):G&&G.glen?.35:G&&G.treasure?.2:.14;let vol=base,pan=0;const me0=players.find(p=>p.local)||players[0],pl=G&&G.pools&&G.pools[0]&&!(me0&&inMarket(me0))?G.pools[0]:null;
 if(pl){let best=null,bd=1e9;for(const p of players)if(p.local&&p.alive){const d=Math.hypot(p.x-pl.x,p.z-pl.z);if(d<bd){bd=d;best=p}}
  if(best){const k=clamp((30-bd)/24,0,1);vol=base*(1-.94*Math.pow(k,.8));const now=performance.now();
   // she speaks: the music all but stops, then her song starts again from the top
   if(G.angelTalk){if(now<G.angelTalk)vol=.008;else{G.angelTalk=0;try{BGM.currentTime=0}catch(e){}const g=BGMR&&BGMR.g;if(g)g.gain.value=vol}}try{best.cam.getWorldDirection(_ad);const fx=_ad.x,fz=_ad.z,fl=Math.hypot(fx,fz)||1,ux=(pl.x-best.x)/(bd||1),uz=(pl.z-best.z)/(bd||1);pan=bd>2.5?clamp((ux*(-fz/fl)+uz*(fx/fl))*.85,-.85,.85):0}catch(e){}}else vol=base}
 bgmRoute();if(BGMR){const g=BGMR.g.gain;g.value+=(vol-g.value)*.06;if(BGMR.pan){const pp=BGMR.pan.pan;pp.value+=(pan-pp.value)*.1}}else BGM.volume=clamp(BGM.volume+(vol-BGM.volume)*.06,0,1)}
// the menu's looping "ahh": starts after the warning screen, gapless, fades out when the dungeon music begins
let BOOTDONE=!document.getElementById('boot');const MENU={buf:null,src:null,g:null,loading:false};
function menuLoopTick(){if(!AC)return;const want=musicOn&&BOOTDONE&&!$('#menu').hidden;
 if(want&&!MENU.buf&&!MENU.loading){MENU.loading=true;fetch(V('music/menu-loop.wav')).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>{const p=AC.decodeAudioData(b,ok,no);if(p&&p.then)p.then(ok,no)})).then(buf=>{MENU.buf=buf}).catch(()=>{MENU.loading=false})}
 if(want&&MENU.buf&&!MENU.src){if(!MENU.g){MENU.g=AC.createGain();MENU.g.gain.value=0;MENU.g.connect(AC.destination)}const s=AC.createBufferSource();s.buffer=MENU.buf;s.loop=true;s.loopStart=3.0;s.loopEnd=MENU.buf.duration;s.connect(MENU.g);s.start();MENU.src=s}
 if(MENU.g){const t=want?.1375:0;MENU.g.gain.value+=(t-MENU.g.gain.value)*(want?.04:.08);if(!want&&MENU.src&&MENU.g.gain.value<.01){try{MENU.src.stop()}catch(e){}MENU.src=null}}}
const MARKET_SONG='music/light-below.mp3';
function music(){menuLoopTick();const want=musicOn&&G&&!G.demo&&(CINE.on||(!G.over&&!G.paused&&!!G.lg));if(!want){if(!BGM.paused)BGM.pause();return}
 musicMix();voPreload();const me=players.find(p=>p.local)||players[0],mk=me&&inMarket(me),lk=G.level+(G.treasure?'t':'')+(G.glen?'g':'');if(G._mlk!==lk){G.mktCarry=G._mlk!==undefined&&!!G.mktHeard;G.mktHeard=false;G._mlk=lk}if(mk)G.mktHeard=true;/* the market song starts soft when you arrive, keeps playing through the portal and carries the whole next level (bosses keep their own music) */const src=CINE.on?GLEN_SONG:mk||(G.mktCarry&&!G.lair&&!G.lava&&!G.glen)?MARKET_SONG:G.glen?GLEN_SONG:G.pools&&G.pools.length?ANGEL_SONG:G.flood?'music/flooded-dungeon.mp3':G.treasure?TREASURE_SONG:G.lava?'music/dark-unicorn.mp3':G.lair?'music/troll-spider-boss.mp3':G.level>15?'music/dig-down.mp3':ROT[(G.level-1)%ROT.length];if(src!==bgmSrc){bgmSrc=src;BGM.src=V(src);bgmT=-9999;BGM._start=src===TREASURE_SONG?30:0}
 if(BGM._start&&BGM.readyState>=1){try{BGM.currentTime=BGM._start}catch(e){}BGM._start=0}
 if(BGM.paused&&performance.now()-bgmT>1500){bgmT=performance.now();try{const r=BGM.play();if(r&&r.catch)r.catch(()=>{})}catch(e){}}}
function unlockMusic(){try{bgmSrc=SONGS[0];BGM.src=V(SONGS[0]);const r=BGM.play();if(r&&r.then)r.then(()=>{if(!G||G.demo)BGM.pause()}).catch(()=>{})}catch(e){}}
let sayT=0;function say(t,force){const n=performance.now();if(!force&&n-sayT<2500)return;sayT=n;try{const u=new SpeechSynthesisUtterance(t);u.rate=.9;u.pitch=.5;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}

// ---------- state
let G=null,players=[];
const humans=()=>players.filter(p=>p.local);
function newState(){return{level:1,treasure:false,time:0,enemies:[],proj:[],eproj:[],rocks:[],items:[],gens:[],chests:[],parts:[],fx:[],embers:[],sconces:[],flash:0,transT:0,paused:false,over:false,passCtr:0,nxt:new Int32Array(2400),flowT:0,bannerT:0,lightT:0,fxq:[],tick:0}}
const SL=[];for(let k=0;k<4;k++){const l=new THREE.PointLight(0xff8a3a,0,15,2);scene.add(l);SL.push(l)}
// lights that ride along with the newest heroes' shots once the angel has blessed the weapons
const SHL=[];for(let k=0;k<3;k++){const l=new THREE.PointLight(0xffe2a8,0,14,2);scene.add(l);SHL.push(l)}
// heavenly light: every heavenly weapon's shots carry light down the halls (as do shots blessed by Weapons of Light)
const litShot=b=>{const o=b.owner;if(!o)return G.net==='client'&&(!!b.alt||!!b.gat||b.tint===0xffd24a);return !!o.holy||(!!o.haxe&&!!b.alt)||(!!o.xbow&&b.kind==='arrow')||(!!o.gat&&!!b.gat)||(!!o.wings&&b.kind==='knife')};
function shotLights(){let k=0;if(G&&G.proj)for(let i=G.proj.length-1;i>=0&&k<SHL.length;i--){const b=G.proj[i];if(b.dead||!litShot(b))continue;const l=SHL[k++];l.position.set(b.x,b.y||1.2,b.z);if(l.color)l.color.setHex(b.glow||(b.kind==='bolt'?0x9fd8ff:0xffe2a8));l.intensity=2.4}
 for(;k<SHL.length;k++)SHL[k].intensity=0}

// ---------- level generation
// flood levels: an easy one at 7, then 22, 29, 36 ...; the angel's spring: every 8th level
const isFlood=l=>(l===7||l>=22&&(l-15)%7===0)&&!(l>=8&&l%8===0),angelLv=l=>l===41||(l>=8&&l%8===0&&l!==40);/* the angel's spring and market: every 8th level (8, 16, 24, 32 ...); level 40 is a boss lair, so that one comes on 41 */
// ---------- stair spires: after level 32, every 3 or 4 levels (never a flood, angel or boss level) has extra floors joined by spire stairwells
// a spire: a round stone stairwell tower. Walk into it and you come out of its partner on the next floor up or down; monsters follow the same way
const floorOfX=x=>G&&G.floors?Math.max(0,Math.min(G.floors.n-1,Math.floor(x/T/(G.floors.w+G.floors.gap)))):0;
function spireOut(s){return{x:s.x+s.dx*2.7,z:s.z+s.dz*2.7}}
function spireMove(o,isP){for(const s of G.spires){const dx=o.x-s.x,dz=o.z-s.z,d=Math.hypot(dx,dz);if(d>2.05)continue;
  // solid stone all round except the doorway
  const inDoor=d<1e-3||(dx*s.dx+dz*s.dz)/d>.6;if(!inDoor){o.x=s.x+dx/d*2.05;o.z=s.z+dz/d*2.05;continue}
  if(d>1.1||(o.spCd||0)>G.time)continue;const t=G.spires[s.to],a=spireOut(t);o.x=a.x+(isP?0:rf(-.4,.4));o.z=a.z+(isP?0:rf(-.4,.4));o.spCd=G.time+(isP?1.2:2.5);
  if(isP){o.yaw=Math.atan2(-t.dx,-t.dz);o.mapFloorAt=G.time;burst(o.x,1.2,o.z,0xffd890,14,3);sfx('door');if(o.local)rumble(o,160,.5);
   if(!o.ai)pmsg(o,(t.up?'Down':'Up')+' to floor '+(t.f+1)+' of '+G.floors.n)}return true}return false}
function spireTick(){if(!G.spires||!G.spires.length)return;for(const p of players){if(!p.alive||p.net)continue;if(G.net==='client'&&!p.local)continue;spireMove(p,true)}
 // a computer ally left alone on another floor catches up with the nearest person
 if(G.net!=='client')for(const a of players){if(!a.ai||!a.alive)continue;const h=humans().filter(q=>q.alive);if(!h.length)continue;const f=floorOfX(a.x);if(h.some(q=>floorOfX(q.x)===f)){a.lonely=0;continue}
  a.lonely=(a.lonely||0)+1/60;if(a.lonely>4){const q=h[0];a.x=q.x+rf(-1,1);a.z=q.z+rf(-1,1);collide(a,a.H.rad);a.lonely=0;burst(a.x,1.2,a.z,0xffd890,14,3)}}}
let SPIREMAT=null;
function makeSpire(s,lg){if(!SPIREMAT)SPIREMAT={st:stdv({color:0x8c7f70,roughness:.85}),dk:new THREE.MeshBasicMaterial({color:0x060403,side:THREE.BackSide}),step:stdv({color:0x6e6256,roughness:.9})};
 const grp=new THREE.Group();grp.position.set(s.x,0,s.z);const a=Math.atan2(s.dx,s.dz),gap=1.15;
 const wall=new THREE.Mesh(new THREE.CylinderGeometry(1.55,1.75,WALLH,24,1,true,a+gap/2,TAU-gap),SPIREMAT.st);wall.position.y=WALLH/2;wall.material.side=THREE.DoubleSide;grp.add(wall);
 const inner=new THREE.Mesh(new THREE.CylinderGeometry(1.45,1.45,WALLH,20,1,true),SPIREMAT.dk);inner.position.y=WALLH/2;grp.add(inner);
 // spiral steps inside, climbing up or sinking down
 for(let n=0;n<12;n++){const an=a+PI+n*.5,h=s.up?.15+n*.36:Math.max(.02,1.6-n*.18);const st=new THREE.Mesh(new THREE.BoxGeometry(1.1,.18,.42),SPIREMAT.step);st.position.set(Math.sin(an)*.75,h,Math.cos(an)*.75);st.rotation.y=an;grp.add(st)}
 const cap=new THREE.Mesh(new THREE.ConeGeometry(2.0,1.6,24),SPIREMAT.st);cap.position.y=WALLH-.2;grp.add(cap);
 const sign=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.55),new THREE.MeshBasicMaterial({map:glowTex(x=>{x.fillStyle='rgba(20,12,6,.85)';x.fillRect(0,14,64,36);x.fillStyle='#ffd27a';x.font='bold 20px sans-serif';x.textAlign='center';x.fillText((s.up?'▲ UP ':'▼ DOWN ')+'',32,40)}),transparent:true,depthWrite:false}));
 sign.position.set(Math.sin(a)*1.8,3.3,Math.cos(a)*1.8);sign.rotation.y=a;grp.add(sign);
 const l=new THREE.PointLight(0xffc070,.9,8,2);l.position.set(Math.sin(a)*1.2,2.2,Math.cos(a)*1.2);grp.add(l);lg.add(grp);s.grp=grp}
function floorsOf(lv){if(lv<33)return 1;let L=34,alt=0;while(L<=lv){while(isFlood(L)||angelLv(L)||L===30)L++;if(L===lv)return lv>=48?3:2;L+=alt?4:3;alt^=1}return 1}
function genSpires(lv,nf){const S=48,GAP=3,F=[];for(let f=0;f<nf;f++)F.push(genLevel(lv,false,{size:S,noExit:f<nf-1}));
 const W2=nf*S+(nf-1)*GAP,H=S,g=new Uint8Array(W2*H).fill(1),rooms=[],webs=[],nests=[],vaults=[],spires=[];
 F.forEach((L,f)=>{const ox=f*(S+GAP);for(let j=0;j<H;j++)for(let i=0;i<S;i++)g[j*W2+i+ox]=L.g[j*S+i];
  const mv=r=>{if(!r||r._m)return;r._m=1;r.x+=ox;r.cx+=ox;r.f=f};L.rooms.forEach(mv);(L.nests||[]).forEach(mv);(L.vaults||[]).forEach(mv);
  rooms.push(...L.rooms);nests.push(...(L.nests||[]));vaults.push(...(L.vaults||[]));for(const [k,a] of L.webs||[])webs.push([Math.floor(k/S)*W2+k%S+ox,a])});
 const doorOf=(r)=>{let best=[0,1],bn=-1;for(const d of [[0,1],[1,0],[0,-1],[-1,0]]){let n=0;for(let s2=1;s2<=2;s2++){const i=r.cx+d[0]*s2,j=r.cy+d[1]*s2;if(i>=0&&j>=0&&i<W2&&j<H&&g[j*W2+i]===0)n++}if(n>bn){bn=n;best=d}}return best};
 for(let f=0;f<nf-1;f++){const a=F[f].ex,b=F[f+1].start,ia=spires.length;
  for(const [r,up,to] of [[a,true,ia+1],[b,false,ia]]){g[r.cy*W2+r.cx]=0;spires.push({i:r.cx,j:r.cy,f:up?f:f+1,up,to,dir:doorOf(r)})}}
 return{W:W2,H,g,start:F[0].start,ex:F[nf-1].ex,rooms,secret:null,webs,nests,vaults,iron:lv>32,floors:{n:nf,w:S,gap:GAP},spires}}
function genGlen(){const W=30,H=30,g=new Uint8Array(W*H).fill(1);for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const d=Math.hypot(i-15,(j-15)*1.08);if(d<11.5+Math.sin(Math.atan2(j-15,i-15)*5)*.9)g[j*W+i]=0}
 const start={x:12,y:21,w:6,h:4,cx:15,cy:23},ex={x:14,y:6,w:3,h:3,cx:15,cy:7};return{W,H,g,rooms:[start,ex],start,ex,glen:true}}
function glenDress(lg,W,H,g){for(const c of lg.children.slice())if(c.isInstancedMesh||(c.material&&(c.material===ceilMat)))c.visible=false;
 const near=k=>{const i=k%W,j=(k/W)|0;for(const [a,b] of N8){const x=i+a,y=j+b;if(x>=0&&y>=0&&x<W&&y<H&&g[y*W+x]!==1)return true}return false};
 const spots=[];for(let k=0;k<W*H;k++)if(g[k]===1&&(near(k)||RNG()<.36))spots.push([(k%W)*T+T/2+rf(-.9,.9),((k/W)|0)*T+T/2+rf(-.9,.9),rf(.8,1.35)]);
 const trunk=new THREE.InstancedMesh(Cy(.22,.34,4.4,7),stdv({color:0x4a3626,roughness:.95}),spots.length*1),leaf=new THREE.InstancedMesh(new THREE.ConeGeometry(1.9,3.4,8),stdv({color:0x1f3d27,roughness:.9,emissive:0x050c06}),spots.length*3),mm=new THREE.Matrix4(),q=new THREE.Quaternion();
 spots.forEach((s,n)=>{q.setFromAxisAngle(_up,Math.random()*TAU);mm.compose(new THREE.Vector3(s[0],2.2*s[2],s[1]),q,new THREE.Vector3(s[2],s[2],s[2]));trunk.setMatrixAt(n,mm);for(let t=0;t<3;t++){mm.compose(new THREE.Vector3(s[0],(3.4+t*1.55)*s[2],s[1]),q,new THREE.Vector3(s[2]*(1-t*.22),s[2],s[2]*(1-t*.22)));leaf.setMatrixAt(n*3+t,mm)}});
 trunk.castShadow=leaf.castShadow=true;lg.add(trunk,leaf);
 // drifting fireflies
 const n=60,pos=new Float32Array(n*3);for(let k=0;k<n;k++){pos[k*3]=15*T+rf(-22,22);pos[k*3+1]=rf(.6,3.5);pos[k*3+2]=15*T+rf(-22,22)}const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(pos,3));
 const ff=new THREE.Points(fg,new THREE.PointsMaterial({size:.22,map:haloTex(),color:0xd8ffb0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));ff.frustumCulled=false;lg.add(ff);G.glenFF=ff;
 const moon=new THREE.PointLight(0xa8c8ff,.5,90,1.6);moon.position.set(15*T,14,15*T);lg.add(moon);glenSky(lg);glenHole(lg,W,H)}
// ---------- the Glen's drive-in screen: an old outdoor movie screen standing up over the treetops behind where you wake, facing the angel,
// so you only see it when you turn round. It plays the angel's music video, silent, locked to the Glen song you hear.
// Beyond the 80 m view distance it slides in along your line of sight and shrinks to match, so it looks the same from anywhere in the Glen.
const GMV={v:null,tex:null};
// TEMP (for a look-over): the new 3D angel hovering in the Glen beside the hole (right side; the sprite angel stands on the left), facing the way you come in.
// Fixed pose for now: arms a little down and forward, leaning about 15 degrees into flight, with a slow hover bob and sway.
const ANG3D={g:null};
// her model is loaded once and shared by the Glen and the flood levels
const ANGM={geo:null,mat:null,wait:[]};
function angelModel(cb){if(ANGM.geo){cb(ANGM);return}ANGM.wait.push(cb);if(ANGM.wait.length>1)return;
 fetch(V('fp/angel3d.txt')).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const geo=wmPart(b64buf(t)).angel;
  const tl=(n,lin)=>{const x=texLoader.load('fp/'+n+'.jpg');if(!lin)x.encoding=THREE.sRGBEncoding;return x},map=tl('angel3d');
  ANGM.mat=new THREE.MeshStandardMaterial({map,normalMap:tl('angel3d_n',1),roughnessMap:tl('angel3d_rm',1),roughness:1,metalness:.15,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.22,side:THREE.DoubleSide});
  const pa=geo.attributes.position.array,lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(let i=0;i<pa.length;i++){const k=i%3;if(pa[i]<lo[k])lo[k]=pa[i];if(pa[i]>hi[k])hi[k]=pa[i]}
  ANGM.geo=geo;ANGM.lo=lo;ANGM.hi=hi;const w=ANGM.wait;ANGM.wait=[];for(const f of w)try{f(ANGM)}catch(e){}}).catch(()=>{ANGM.wait=[]})}
// a body for her, h metres tall, feet at the group's origin, leaning forward on an inner pivot
function angelBody(h){const g=new THREE.Group(),tilt=new THREE.Group();g.add(tilt);g.userData.tilt=tilt;
 angelModel(M=>{const s=h/(M.hi[1]-M.lo[1]),m=new THREE.Mesh(M.geo,M.mat);m.scale.setScalar(s);m.position.set(-(M.hi[0]+M.lo[0])/2*s,-M.lo[1]*s,-(M.hi[2]+M.lo[2])/2*s);m.frustumCulled=false;tilt.add(m)});return g}

// ---------- The Angel joins the fight: on every flood level after the Dark Unicorn (43, 50, 57 ...) she appears beside you,
// shoots bolts of golden light at whatever she can see, and when it's quiet flies ahead along the way out, leaving a trail
// of gold sparkles. She waits if you fall behind, comes back if you wander off, and always keeps above the water.
const ALLY={reach:15,cd:.45,ahead:3,leash:16};
const allyOn=()=>!!(G&&G.flood&&!G.treasure&&!G.glen&&!G.demo&&G.level>40);
function allyLeaders(){return players.filter(p=>!p.ai&&p.alive)}
// distance (in tiles) to the exit through anything but solid rock, so she can lead you to the doors you still have to open
function allyExitField(){const W=G.W,H=G.H,g=G.g,d=new Uint16Array(W*H).fill(65535),q=new Int32Array(W*H);if(!G.exit)return d;
 const i0=Math.floor(G.exit.x/T),j0=Math.floor(G.exit.z/T);let h=0,t=0;d[j0*W+i0]=0;q[t++]=j0*W+i0;
 const SL=G.spireLink&&G.spireLink.size?G.spireLink:null;
 while(h<t){const k=q[h++],i=k%W,j=(k/W)|0,v=d[k]+1;if(SL){const o=SL.get(k);if(o!==undefined&&d[o]>v){d[o]=v;q[t++]=o}}for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const ni=i+a,nj=j+b;if(ni<0||nj<0||ni>=W||nj>=H)continue;const n=nj*W+ni;if(g[n]===1||d[n]<=v)continue;d[n]=v;q[t++]=n}}return d}
function allyCellD(x,z){const i=Math.floor(x/T),j=Math.floor(z/T);return(i<0||j<0||i>=G.W||j>=G.H||!G.agd)?65535:G.agd[j*G.W+i]}
// the next tile centre downhill on a field, from (x,z)
function allyStep(f,x,z){const W=G.W,i=Math.floor(x/T),j=Math.floor(z/T);if(!f||i<0||j<0||i>=W||j>=G.H)return null;let best=f[j*W+i],bi=-1,bj=-1;
 const SL=G.spireLink&&G.spireLink.size?G.spireLink:null,o=SL?SL.get(j*W+i):undefined;if(o!==undefined&&f[o]<best)return{x:(o%W)*T+T/2,z:((o/W)|0)*T+T/2,jump:1};
 for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const ni=i+a,nj=j+b;if(ni<0||nj<0||ni>=W||nj>=G.H)continue;if(a&&b&&(G.g[j*W+ni]===1||G.g[nj*W+i]===1))continue;const v=f[nj*W+ni];if(v<best){best=v;bi=ni;bj=nj}}
 return bi<0?null:{x:bi*T+T/2,z:bj*T+T/2}}
function allySpawn(){const L=allyLeaders();if(!L.length)return;const p=L[0];let x=p.x,z=p.z;
 for(const [ox,oz] of [[1.8,1.2],[-1.8,1.2],[1.8,-1.2],[-1.8,-1.2],[0,1.8]]){if(!blockedAt(p.x+ox,p.z+oz,.4)){x=p.x+ox;z=p.z+oz;break}}
 G.agd=allyExitField();G.ally={x,z,y:1.4,yaw:p.yaw||0,lean:0,vx:0,vz:0,cool:1.2,mode:'fight',t:0,arrived:0,tgt:null};
 G.flash=Math.max(G.flash,.45);burst(x,2,z,0xfff0b0,36,5);sfx('up');
 for(const q of players)if(q.local&&!q.ai)pmsg(q,'The Angel has come to fight beside you! Follow her golden light to the way out');say('The Angel is here! Follow her light!',true)}
// host: think and move
function allyThink(dt){const A=G.ally,L=allyLeaders();if(!A||!L.length)return;A.t+=dt;A.cool-=dt;A.wait=0;
 let lead=L[0],ld=1e9;for(const p of L){const d=Math.hypot(p.x-A.x,p.z-A.z);if(d<ld){ld=d;lead=p}}
 // a target: the closest enemy she can see
 let tg=null,td=ALLY.reach;for(const e of G.enemies){if(e.dead||e.hp<=0)continue;const d=Math.hypot(e.x-A.x,e.z-A.z);if(d<td&&los(A.x,A.z,e.x,e.z)){td=d;tg=e}}
 A.tgt=tg;let gx=A.x,gz=A.z,sp=8.5;
 if(tg){A.mode='fight';
  // stay close to her friends, a little to the side, between them and the enemy
  const dx=tg.x-lead.x,dz=tg.z-lead.z,dl=Math.hypot(dx,dz)||1;gx=lead.x+dx/dl*2.2-dz/dl*1.6;gz=lead.z+dz/dl*2.2+dx/dl*1.6;
  if(blockedAt(gx,gz,.4)||!los(lead.x,lead.z,gx,gz)){gx=lead.x-dz/dl*1.6;gz=lead.z+dx/dl*1.6;if(blockedAt(gx,gz,.4)){gx=lead.x;gz=lead.z}}
  if(A.cool<=0){A.cool=ALLY.cd;const hy=A.y+1.25,ex=tg.x-A.x,ez=tg.z-A.z,ey=((tg.y||0)+1)-hy,el=Math.hypot(ex,ey,ez)||1,v=34,lv=G.level;
   G.proj.push({kind:'bolt',x:A.x+ex/el*.5,y:hy,z:A.z+ez/el*.5,vx:ex/el*v,vy:ey/el*v,vz:ez/el*v,owner:lead,hit:null,spin:0,tint:0xfff2c0,glow:0xffe08a,tier:5,speed:v,dmg:6+(lv-40)*.15,pierce:1,life:1.1,r:.6,knock:2,scale:1.5,stun:0,ally:1});
   sfx('magic')}
  A.yaw=Math.atan2(tg.x-A.x,tg.z-A.z)}
 else{
  // quiet: lead the way out, but never more than a few tiles ahead of whoever is furthest along
  const dA=allyCellD(A.x,A.z);let dL=65535;for(const p of L)dL=Math.min(dL,allyCellD(p.x,p.z));
  if(ld>ALLY.leash||dL>=65535){A.mode='return';const st=allyStep(G.hdist,A.x,A.z);if(st&&st.jump){A.x=st.x;A.z=st.z;A.vx=A.vz=0;burst(A.x,2,A.z,0xfff0b0,14,3)}else if(st){gx=st.x;gz=st.z}else{gx=lead.x;gz=lead.z}sp=11}
  else if(dA>dL-ALLY.ahead||dA>=65535){A.mode='lead';const st=allyStep(G.agd,A.x,A.z);if(st&&st.jump){burst(A.x,2,A.z,0xfff0b0,14,3);A.x=st.x;A.z=st.z;A.vx=A.vz=0;burst(A.x,2,A.z,0xfff0b0,14,3)}else if(st){gx=st.x;gz=st.z}}
  else{A.mode='lead';A.wait=1;gx=A.x;gz=A.z;A.yaw+=wrapA(Math.atan2(lead.x-A.x,lead.z-A.z)-A.yaw)*Math.min(1,dt*3)}
  if(dA<=1&&G.exit){gx=G.exit.x;gz=G.exit.z}}
 // steer
 const dx=gx-A.x,dz=gz-A.z,d=Math.hypot(dx,dz),want=d>.4?Math.min(sp,d*2.4):0,tvx=d>1e-3?dx/d*want:0,tvz=d>1e-3?dz/d*want:0,k=Math.min(1,dt*3.2);
 A.vx+=(tvx-A.vx)*k;A.vz+=(tvz-A.vz)*k;let nx=A.x+A.vx*dt,nz=A.z+A.vz*dt;
 const rock=(x,z)=>{const i=Math.floor(x/T),j=Math.floor(z/T);return i<0||j<0||i>=G.W||j>=G.H||G.g[j*G.W+i]===1};
 if(rock(nx,nz)){if(!rock(nx,A.z))nz=A.z;else if(!rock(A.x,nz))nx=A.x;else{nx=A.x;nz=A.z}}
 A.x=nx;A.z=nz;const spd=Math.hypot(A.vx,A.vz);if(!tg&&!A.wait&&spd>.6)A.yaw+=wrapA(Math.atan2(A.vx,A.vz)-A.yaw)*Math.min(1,dt*4);
 A.lean+=((Math.min(.3,spd*.045))-A.lean)*Math.min(1,dt*3);
 // float: above the water, under the ceiling
 const fh=G.flood?G.flood.h:0,base=Math.max(1.4,fh+.45);A.y+=((Math.min(base,WALLH-2.05))-A.y)*Math.min(1,dt*2.5)}
// everyone: draw her, her glow and her sparkle trail
function allyTick(dt){if(!G)return;
 if(G.net!=='client'){if(allyOn()&&!G.ally&&!G.allyGone&&G.time>1.2)allySpawn();if(G.ally&&!allyOn())G.ally=null;if(G.ally)allyThink(dt)}
 const A=G.ally;
 if(!A){if(G.allyM){if(G.allyM.parent)G.allyM.parent.remove(G.allyM);G.allyM=null}return}
 if(A.net&&A.nx!==undefined){const k=Math.min(1,dt*10);A.x+=(A.nx-A.x)*k;A.z+=(A.nz-A.z)*k;A.y+=(A.ny-A.y)*k;A.yaw+=wrapA(A.nyaw-A.yaw)*k;A.lean+=(A.nlean-A.lean)*k}
 if(!G.allyM||G.allyM.parent!==G.lg){if(G.allyM&&G.allyM.parent)G.allyM.parent.remove(G.allyM);const g=angelBody(1.85),Lt=new THREE.PointLight(0xffe6b8,1.3,13,1.6);Lt.position.set(0,1.6,.5);g.add(Lt);G.lg.add(g);G.allyM=g;
  if(G.net==='client'&&!A.arrived){A.arrived=1;burst(A.x,2,A.z,0xfff0b0,30,5);for(const q of players)if(q.local&&!q.ai)pmsg(q,'The Angel has come to fight beside you! Follow her golden light to the way out')}}
 const g=G.allyM,t=G.time||0;g.position.set(A.x,A.y+Math.sin(t*1.6)*.12,A.z);g.rotation.y=A.yaw;const tl=g.userData.tilt;if(tl){tl.rotation.x=A.lean;tl.rotation.z=Math.sin(t*.9)*.035}
 if(A.mode==='lead'&&Math.random()<dt*7)spark(A.x+rf(-.4,.4),A.y+rf(.4,1.6),A.z+rf(-.4,.4),Math.random()<.6?0xffe08a:0xfff8e0,.8);
 if(A.tgt&&Math.random()<dt*4)spark(A.x,A.y+1.3,A.z,0xfff2c0,.5)}

// the 3D Angel (Tripo model): loaded once, shared by the Glen and the healing springs. angel3d(h) gives a group whose 'tilt' child gets her mesh when it arrives.
function angel3dLoad(){if(!ANG3D.p)ANG3D.p=fetch(V('fp/angel3d.txt')).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const geo=wmPart(b64buf(t)).angel;
  const tl=(n,lin)=>{const x=texLoader.load(V('fp/'+n+'.jpg'));if(!lin)x.encoding=THREE.sRGBEncoding;return x},map=tl('angel3d');
  ANG3D.mat=new THREE.MeshStandardMaterial({map,normalMap:tl('angel3d_n',1),roughnessMap:tl('angel3d_rm',1),roughness:1,metalness:.15,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.22,side:THREE.DoubleSide});
  const pa=geo.attributes.position.array,lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(let i=0;i<pa.length;i++){const k=i%3;if(pa[i]<lo[k])lo[k]=pa[i];if(pa[i]>hi[k])hi[k]=pa[i]}
  ANG3D.geo=geo;ANG3D.lo=lo;ANG3D.hi=hi;return ANG3D}).catch(()=>{ANG3D.p=null;return null});return ANG3D.p}
function angel3d(h,lean){const g=new THREE.Group(),tilt=new THREE.Group();tilt.rotation.x=lean===undefined?.26:lean;g.add(tilt);g.userData.tilt=tilt;
 angel3dLoad().then(A=>{if(!A)return;const lo=A.lo,hi=A.hi,s=h/(hi[1]-lo[1]),m=new THREE.Mesh(A.geo,A.mat);m.scale.setScalar(s);m.position.set(-(hi[0]+lo[0])/2*s,-lo[1]*s,-(hi[2]+lo[2])/2*s);m.castShadow=true;tilt.add(m)});return g}
// the Glen's Angel at the pit, where her old picture used to stand: she hovers there facing the way the heroes come in
function glenAngel3d(lg,x,z){const g=angel3d(2.1);g.position.set(x,.3,z);lg.add(g);ANG3D.g=g;ANG3D.tilt=g.userData.tilt;
 const L=new THREE.PointLight(0xffe6c0,.9,9,2);L.position.set(0,2.4,1.4);g.add(L)}
function glenAngel3dTick(){const g=ANG3D.g;if(!g||!G||!G.glen)return;const t=G.time||0;g.position.y=.3+Math.sin(t*1.3)*.1;if(ANG3D.tilt)ANG3D.tilt.rotation.z=Math.sin(t*.7)*.04}
function glenScreen(lg){const ex=G.exit,st=G.start;if(!ex||!st)return;const dx=st.x-ex.x,dz=st.z-ex.z,dl=Math.hypot(dx,dz)||1,ux=dx/dl,uz=dz/dl;
 if(!GMV.v){const v=document.createElement('video');v.src=V('movies/glen_mv.mp4');v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.crossOrigin='anonymous';v.preload='auto';GMV.v=v;
  const t=new THREE.VideoTexture(v);t.encoding=THREE.sRGBEncoding;t.minFilter=THREE.LinearFilter;GMV.tex=t}
 // the first stands behind where you wake (facing the angel); the other three go round the Glen at the same distance from its middle, each facing in
 const mx=G.Wd?G.Wd*T/2:G.W*T/2,mz=G.H*T/2,px=st.x+ux*27,pz=st.z+uz*27,Rr=Math.hypot(px-mx,pz-mz),a0=Math.atan2(px-mx,pz-mz);G.glenScrs=[];
 const scrMat=new THREE.MeshBasicMaterial({map:GMV.tex,color:0xffffff,fog:false,toneMapped:false});
 const paint=new THREE.MeshStandardMaterial({color:0xcfc9b8,roughness:.9,fog:false}),wood=new THREE.MeshStandardMaterial({color:0x3a2c20,roughness:1,fog:false}),back=new THREE.MeshStandardMaterial({color:0x1c1a18,roughness:1,fog:false});
 for(let k=0;k<4;k++){const a=a0+k*PI/2,cx=mx+Math.sin(a)*Rr,cz=mz+Math.cos(a)*Rr,SW=36,SH=SW*9/16,B=12;   // 36 m wide, its bottom edge over the treetops
  const g=new THREE.Group();g.rotation.y=Math.atan2(mx-cx,mz-cz);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(SW,SH),scrMat);scr.position.set(0,B+SH/2,0);g.add(scr);
  // the old screen: weathered white frame, a dark back wall and the timber scaffold it stands on
  const box=(w,h,d,x,y,z,m)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);g.add(b);return b};
  const fw=.9;box(SW+fw*2,fw,.8,0,B-fw/2,-.3,paint);box(SW+fw*2,fw,.8,0,B+SH+fw/2,-.3,paint);box(fw,SH,.8,-SW/2-fw/2,B+SH/2,-.3,paint);box(fw,SH,.8,SW/2+fw/2,B+SH/2,-.3,paint);
  box(SW+fw*2,SH+fw*2,.3,0,B+SH/2,-.75,back);
  for(const x of [-SW/2+1.5,-SW/4,0,SW/4,SW/2-1.5]){box(.7,B+SH,.7,x,(B+SH)/2,-1.6,wood)}
  for(const y of [B*.35,B*.75,B+SH*.5]){box(SW,.35,.35,0,y,-1.6,wood)}
  for(const x of [-SW/2+1.5,SW/2-1.5]){const b=box(.5,B*1.15,.5,x,B*.55,-5,wood);b.rotation.x=-.42}
  g.position.set(cx,0,cz);g.userData.home=new THREE.Vector3(cx,0,cz);g.traverse(c=>{c.frustumCulled=false});lg.add(g);G.glenScrs.push(g)}
 G.glenScr=G.glenScrs[0]}
const _gs=new THREE.Vector3(),_gc=new THREE.Vector3();
function glenScreenTick(){try{glenScreenTick0()}catch(e){if(!GMV.err){GMV.err=1;console.warn('glen screen',e)}}}
function glenScreenTick0(){const v=GMV.v,g=G&&G.glenScr;
 if(!v)return;const on=!!(g&&G.glen&&G.lg&&!G.over);
 // paused, menus, music off or out of the Glen: the film just holds its frame and nothing else is touched
 if(!on||G.paused||!musicOn||bgmSrc!==GLEN_SONG||BGM.paused||CINE.on){if(!v.paused)v.pause();return}
 // keep it inside the view distance (same look from anywhere in the Glen)
 const me=players.find(q=>q.local&&!q.ai)||players[0];if(me&&me.cam){me.cam.getWorldPosition(_gc);for(const sg of (G.glenScrs||[g])){const h=sg.userData.home;_gs.copy(h).sub(_gc);const d=_gs.length(),k=d>70?70/d:1;sg.position.copy(_gc).addScaledVector(_gs,k);sg.scale.setScalar(k)}}
 if(v.paused){const r=v.play();if(r&&r.catch)r.catch(()=>{})}
 // locked to the Glen song: if it drifts more than a few frames, jump to the song's spot (not while a jump is still settling)
 const tgt=BGM.currentTime||0,now=performance.now();if(v.readyState>=2&&!v.seeking&&now-(GMV.seekAt||0)>1000&&Math.abs(v.currentTime-tgt)>.15){GMV.seekAt=now;try{v.currentTime=tgt}catch(e){}}}
// the night sky over the Glen and the mountain ranges ringing it. All of it must stay inside the players' 80 m view distance. They ride along with whichever eye is drawing (like a real
// horizon, you never get closer to them), draw behind everything near, and take no fog: far range hazy and soft, then a mid range, then dark sharp near ridges
let GLENSKY=null,GLENMT=null;
function skyRide(m,y){m.frustumCulled=false;m.onBeforeRender=function(r,sc,cam){const e=cam.matrixWorld.elements,w=this.matrixWorld.elements;w[12]=e[12];w[13]=y;w[14]=e[14]}}
function glenSky(lg){if(!GLENSKY){GLENSKY=texLoader.load(V('sprites/glen_sky3.jpg'));GLENSKY.wrapS=THREE.MirroredRepeatWrapping;GLENSKY.repeat.set(4,1);GLENSKY.encoding=THREE.sRGBEncoding;
  GLENMT={};for(const k of ['far','mid','near']){const t=texLoader.load(V('sprites/glen_mt_'+k+'.webp'));t.encoding=THREE.sRGBEncoding;t.wrapS=THREE.RepeatWrapping;GLENMT[k]=t}}
 const m=new THREE.Mesh(new THREE.SphereGeometry(77,48,24,0,TAU,0,PI*.56),new THREE.MeshBasicMaterial({map:GLENSKY,side:THREE.BackSide,fog:false,depthWrite:false}));m.renderOrder=-10;skyRide(m,0);lg.add(m);G.glenSky=m;
 // each range strip is 4096 px around the circle; its mountains' feet sit 400 px down a 512 px strip, the rest is misty base hiding the gap under the horizon
 [['far',70,-9],['mid',66,-8],['near',62,-7]].forEach(([k,Rr,o],n)=>{const mpp=TAU*Rr/4096,h=512*mpp;
  const c=new THREE.Mesh(new THREE.CylinderGeometry(Rr,Rr,h,128,1,true),new THREE.MeshBasicMaterial({map:GLENMT[k],side:THREE.BackSide,transparent:true,depthWrite:false,fog:false}));
  c.rotation.y=n*2.1;c.renderOrder=o;skyRide(c,h/2-112*mpp-.4);lg.add(c)});
 // the sky lights the meadow: a cool blue wash from the nebula low in the north, and the bright sky above
 const sl=new THREE.DirectionalLight(0x6cc6ff,.2);sl.position.set(15*T+40,22,15*T-60);sl.target.position.set(15*T,0,15*T);lg.add(sl,sl.target)}
const GLENHOLE=2.6;let GLENTEX=null,GLENSTONE=null;
function glenHole(lg,W,H){const ex=G.exit,R=GLENHOLE;for(const c of lg.children)if(c.material===floorMat)c.visible=false;
 if(ex&&ex.g)for(const c of ex.g.children)if(!c.isLight)c.visible=false;else c.intensity=0;
 if(!GLENTEX){GLENTEX=texLoader.load(V('sprites/glen_ground.jpg'));GLENTEX.wrapS=GLENTEX.wrapT=THREE.RepeatWrapping;GLENTEX.repeat.set(1/7,1/7);GLENTEX.encoding=THREE.sRGBEncoding}
 // the meadow floor, with a round hole cut out where the pit is
 const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(W*T,0);sh.lineTo(W*T,-H*T);sh.lineTo(0,-H*T);sh.lineTo(0,0);const ho=new THREE.Path();ho.absarc(ex.x,-ex.z,R,0,TAU,true);sh.holes.push(ho);
 const gm=new THREE.Mesh(new THREE.ShapeGeometry(sh,40),new THREE.MeshStandardMaterial({map:GLENTEX,color:0x9aa890,roughness:1,metalness:0}));gm.rotation.x=-PI/2;gm.position.y=.002;gm.receiveShadow=true;lg.add(gm);
 // like the film: a sinkhole of dark, fractured slate. Jagged columns of rock drop away into black, flat slabs crowd the lip, moss and brush grow around it
 if(!GLENSTONE){const c=document.createElement('canvas');c.width=512;c.height=512;const x=c.getContext('2d');x.fillStyle='#24282d';x.fillRect(0,0,512,512);
  let px=0;while(px<512){const w=rf(14,42),v=34+Math.random()*26|0,g=x.createLinearGradient(px,0,px+w,0);g.addColorStop(0,`rgb(${v+18},${v+20},${v+26})`);g.addColorStop(.55,`rgb(${v},${v+2},${v+7})`);g.addColorStop(1,`rgb(${v-14},${v-12},${v-8})`);x.fillStyle=g;x.fillRect(px,0,w,512);
   // cracks across each column and a dark seam between columns
   x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=1.5;for(let k=0;k<5;k++){const y=rf(0,512);x.beginPath();x.moveTo(px,y);x.lineTo(px+w,y+rf(-10,10));x.stroke()}
   x.fillStyle='rgba(0,0,0,.7)';x.fillRect(px+w-2,0,2.5,512);
   // wet blue-grey glints near the top
   for(let k=0;k<4;k++){x.fillStyle=`rgba(150,175,200,${rf(.08,.22)})`;x.fillRect(px+rf(1,w*.5),rf(0,150),rf(2,6),rf(3,9))}
   px+=w}
  // light at the lip, black by a third of the way down
  const d=x.createLinearGradient(0,0,0,512);d.addColorStop(0,'rgba(0,0,0,0)');d.addColorStop(.12,'rgba(0,0,0,.15)');d.addColorStop(.38,'rgba(0,0,0,.85)');d.addColorStop(.55,'rgba(0,0,0,1)');x.fillStyle=d;x.fillRect(0,0,512,512);
  GLENSTONE=new THREE.CanvasTexture(c);GLENSTONE.wrapS=THREE.RepeatWrapping;GLENSTONE.repeat.set(3,1);GLENSTONE.encoding=THREE.sRGBEncoding}
 const g=new THREE.Group();g.position.set(ex.x,0,ex.z);
 // the wall: a cylinder pushed in and out so the rock columns stick out raggedly
 const wg=Cy(R,R*.82,14,72,true);wg.translate(0,-7,0);{const P=wg.attributes.position,A=P&&P.array?P.array:[],ph=[rf(0,9),rf(0,9),rf(0,9)];for(let k=0;k<A.length/3;k++){const x0=A[k*3],y0=A[k*3+1],z0=A[k*3+2],a=Math.atan2(z0,x0),col=Math.floor((a+PI)/TAU*40),n=1+.07*Math.sin(a*3+ph[0])+.05*Math.sin(a*7+ph[1])+.06*((col*7919%13)/13-.5)+.03*Math.sin(y0*1.7+a*5+ph[2]);A[k*3]=x0*n;A[k*3+2]=z0*n}if(P)P.needsUpdate=true;wg.computeVertexNormals()}
 const wall=new THREE.Mesh(wg,new THREE.MeshStandardMaterial({map:GLENSTONE,color:0xffffff,roughness:.85,metalness:.05,side:THREE.BackSide}));g.add(wall);
 const bot=new THREE.Mesh(new THREE.CircleGeometry(R*.95,32),new THREE.MeshBasicMaterial({color:0x000000}));bot.rotation.x=-PI/2;bot.position.y=-13.9;g.add(bot);
 // inside darkness so it looks bottomless
 for(let k=1;k<7;k++){const m=new THREE.Mesh(new THREE.RingGeometry(0,R*1.25,32),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:k===1?.3:.45,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-PI/2;m.position.y=-k*1.9-.4;g.add(m)}
 // the lip: flat slabs of slate, tipped toward the drop, in two rough rows
 const slate=new THREE.MeshStandardMaterial({color:0x4a5058,roughness:.7,metalness:.08,flatShading:true}),slate2=new THREE.MeshStandardMaterial({color:0x353a41,roughness:.75,metalness:.06,flatShading:true});
 for(const [n,rr,sz,y] of [[30,R+.25,.75,.06],[22,R+1.05,1.05,.02]])for(let k=0;k<n;k++){const a=k/n*TAU+rf(-.08,.08),r=rr+rf(-.15,.2),w=sz*rf(.8,1.4),d=sz*rf(.6,1),h=rf(.18,.42);
  const m=new THREE.Mesh(new THREE.DodecahedronGeometry(1,0),Math.random()<.5?slate:slate2);m.scale.set(w,h,d);m.position.set(Math.cos(a)*r,y+h*.25,Math.sin(a)*r);m.rotation.order='YXZ';m.rotation.set(rf(-.08,.08),-a+PI/2+rf(-.3,.3),rr<R+.5?rf(.12,.3):rf(-.06,.12));m.castShadow=m.receiveShadow=true;g.add(m)}
 // moss and brush around it
 const moss=new THREE.MeshStandardMaterial({color:0x34502a,roughness:1,flatShading:true}),moss2=new THREE.MeshStandardMaterial({color:0x2a4222,roughness:1,flatShading:true});
 for(let k=0;k<34;k++){const a=rf(0,TAU),r=R+rf(1.5,3.4),sz=rf(.35,.8),m=new THREE.Mesh(new THREE.IcosahedronGeometry(sz,0),Math.random()<.5?moss:moss2);m.scale.y=rf(.45,.8);m.position.set(Math.cos(a)*r,sz*.25,Math.sin(a)*r);m.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);g.add(m)}
 lg.add(g);G.glenPit=g;angelBuild(lg)}
// ---------- the angel at the pit. Heaven's light pours down on her; she is what draws the heroes there, and she gives each one their power before they drop.
// She is a picture that turns to face whoever looks at her and shows the right side of her (8 views; the big front picture when you're in front).
let ANGT=null;
function angelBuild(lg){const ex=G.exit;
 const x=ex.x-5.2,z=ex.z+.9;G.blessAll=true;glenAngel3d(lg,x,z);const m=ANG3D.g;
 // she glows: warm light on the grass around her, nothing from the sky
 const fill=new THREE.PointLight(0xffe8c0,2.2,11,1.4);fill.position.set(x,1.8,z+.6);lg.add(fill);
 const pool=new THREE.Mesh(new THREE.CircleGeometry(3.2,40),ADD({color:0xfff2c8,opacity:.16}));pool.rotation.x=-PI/2;pool.position.set(x,.03,z);lg.add(pool);
 G.angel={x,z,m,pool,fill}}
function angelTick(dt){const A=G.angel;if(!A)return;const t=G.time;A.pool.material.opacity=.13+Math.sin(t*1.3)*.04;A.fill.intensity=2+Math.sin(t*2.1)*.25;
 // her glow, and gold dust drifting around her
 GL.halo.add(A.x,1.6,A.z,.62,.56,.4);GL.halo.add(A.x,2.5,A.z,.5,.46,.32);GL.halo.add(A.x,.6,A.z,.3,.27,.18);angelChatTick(dt);
 if(Math.random()<dt*14&&G.parts.length<1300)G.parts.push({x:A.x+rf(-1.3,1.3),y:rf(.4,3.4),z:A.z+rf(-1.3,1.3),vx:rf(-.15,.15),vy:rf(-.3,.35),vz:0,life:rf(1.5,3),c:Math.random()<.5?0xfff2c8:0xffffff,g:true,ng:true});
 if(G.blessAll){G.blessAll=false;for(const q of players)if(!q.ai)q.blessed=false}
 for(const p of players){if(p.blessed!==false||!p.alive)continue;if(!(G.net!=='client'||p.local))continue;if(Math.hypot(p.x-A.x,p.z-A.z)<5.8)bless(p)}}
// she gives each hero their power: Valkyrie's Blade Fan, Barbarian's Axe Slam, Elf's Glimmer, Wizard's Heal
function bless(p){p.blessed=true;const A=G.angel;if(A){for(let k=0;k<26;k++){const f=k/26;G.parts.push({x:A.x+(p.x-A.x)*f,y:2.2+(1.3-2.2)*f+Math.sin(f*PI)*.6,z:A.z+(p.z-A.z)*f,vx:rf(-.3,.3),vy:rf(.2,.8),vz:rf(-.3,.3),life:rf(.6,1.2),c:0xfff2c8,g:true,ng:true})}}
 burst(p.x,1.3,p.z,0xfff2c8,40,3);ring(p.x,p.z,1.6,0xffe8a0);sfx('up');sfx('heal');rumble(p,300,.6);
 const btn=p.ctrl==='touch'?'the '+p.H.a1+' button':p.ctrl&&p.ctrl.startsWith('gp')?'✕':p.i===0&&renderer.xr.isPresenting?'the grip':p.ctrl==='k2'?'M':'Space or right-click';
 if(!(p.local&&humans()[0]===p))pmsg(p,'The angel gives you '+p.H.a1+'! Use it with '+btn);if(p.local){try{showTouch()}catch(e){}angelChat(p,0)}}
// ---------- talking with the angel: a chat box with her portrait. Her gift speech is written for each hero; then she tells them why they go down
const ANGEL_GIFT={
 valkyrie:'Valkyrie, daughter of the sky. I give you the Blade Fan. Call on it and a fan of holy blades flies out ahead of you, cutting through every dark thing in its path. The stronger you grow, the more blades it throws.',
 barbarian:'Barbarian, your strength was made for this hour. I give you the Axe Slam. Bring your axe down and the ground itself breaks; every evil thing around you is thrown down.',
 elf:'Elf of the old woods, swift and true. I give you Glimmer. Send a shining copy of yourself into the fight; it shoots beside you and draws the darkness away from you.',
 wizard:'Wizard, keeper of the light. I give you my healing magic. Spend your magic to mend your wounds, and the wounds of every friend standing near you.'};
const ANGEL_LORE=['Beneath this meadow lies the Hollow, where the darkness has made its home. It takes the lost and feeds on them. It must be put out, every last part of it.',
 'You will not walk alone down there. Heaven is on your side. Look for my market of light in the deep; I will keep it open for you.',
 'Go now, and come back to me whole.'];
const ACHAT={p:null,page:0,t:0,el:null,vr:null,img:null};
function angelKeys(p){const c=p.ctrl||'';const vr=p.i===0&&renderer.xr.isPresenting;
 return{use:c==='touch'?'the '+p.H.a1+' button':c.startsWith('gp')?'✕':vr?'the grip':c==='k2'?'M':'Space or right-click',talk:c==='touch'?'tap Talk to the Angel':c.startsWith('gp')?'press D-pad ↑':vr?'click a thumbstick':'press T'}}
function angelPage(p,n){const k=angelKeys(p);if(n===0)return{t:ANGEL_GIFT[p.hero]||'',s:'Use '+p.H.a1+' with '+k.use+'.  ·  '+k.talk+' to hear more'};const L=ANGEL_LORE[(n-1)%ANGEL_LORE.length];return{t:L,s:k.talk+(n%ANGEL_LORE.length===0?' to hear your gift again':' for more')}}
function angelChat(p,n){if(!p.local)return;if(humans()[0]!==p){const pg=angelPage(p,n);pmsg(p,'Angel: '+pg.t);return}ACHAT.p=p;ACHAT.page=n;ACHAT.t=16;sfx('magic');
 const pg=angelPage(p,n);if(p.i===0&&renderer.xr.isPresenting)angelVRDraw(pg);else{if(!ACHAT.el)ACHAT.el=document.getElementById('angelBox');const e=ACHAT.el;if(!e)return;e.querySelector('#angelTxt').textContent=pg.t;e.querySelector('#angelNext').textContent=pg.s;e.hidden=false;e.classList.remove('in');void e.offsetWidth;e.classList.add('in')}}
function angelTalk(p){if(!p.local||!G.angel||!p.alive)return;if(Math.hypot(p.x-G.angel.x,p.z-G.angel.z)>7){return}
 if(p.blessed===false){bless(p);return}const n=ACHAT.p===p&&ACHAT.t>0?(ACHAT.page+1)%(ANGEL_LORE.length+1):0;angelChat(p,n)}
function angelChatTick(dt){const A=G.angel,me=humans()[0];
 // the hint to talk, when you are close and she isn't already talking
 const near=!!(me&&A&&me.alive&&Math.hypot(me.x-A.x,me.z-A.z)<7);const tb=document.querySelector('#tBtns [data-b=ang]');if(tb)tb.hidden=!near;
 if(near&&!(ACHAT.t>0)&&!me._angHint){me._angHint=1;pmsg(me,'The angel is waiting. '+angelKeys(me).talk[0].toUpperCase()+angelKeys(me).talk.slice(1)+' to talk with her')}
 if(!(ACHAT.t>0))return;ACHAT.t-=dt;const p=ACHAT.p;if(ACHAT.t<=0||!p||!A||Math.hypot(p.x-A.x,p.z-A.z)>9||!G.glen)angelChatClose()}
function angelChatClose(){ACHAT.t=0;if(ACHAT.el)ACHAT.el.hidden=true;if(ACHAT.vr){ACHAT.vr.visible=false;if(ACHAT.vr.parent)ACHAT.vr.parent.remove(ACHAT.vr)}}
// in VR the chat box floats in front of you, lower down
function angelVRDraw(pg){const p=players[0];if(!ACHAT.vr){const c=document.createElement('canvas');c.width=1024;c.height=320;ACHAT.c=c;ACHAT.vr=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.344),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false,fog:false}));ACHAT.vr.renderOrder=1000;ACHAT.vr.frustumCulled=false;ACHAT.img=new Image();ACHAT.img.src=V('sprites/angel_face.jpg');ACHAT.img.onload=()=>{if(ACHAT.last)angelVRDraw(ACHAT.last)}}
 ACHAT.last=pg;const x=ACHAT.c.getContext('2d');x.clearRect(0,0,1024,320);x.fillStyle='rgba(14,9,6,.9)';x.strokeStyle='#ffc35a';x.lineWidth=5;x.beginPath();x.roundRect?x.roundRect(4,4,1016,312,26):x.rect(4,4,1016,312);x.fill();x.stroke();
 x.save();x.beginPath();x.arc(150,160,120,0,TAU);x.clip();if(ACHAT.img.complete&&ACHAT.img.naturalWidth)x.drawImage(ACHAT.img,30,40,240,240);x.restore();x.strokeStyle='#ffe0a0';x.lineWidth=4;x.beginPath();x.arc(150,160,120,0,TAU);x.stroke();
 x.fillStyle='#ffc35a';x.font='bold 38px serif';x.fillText('The Angel',300,62);x.fillStyle='#fff1d0';x.font='29px sans-serif';
 const words=pg.t.split(' ');let line='',y=108;for(const w of words){if(x.measureText(line+w).width>690){x.fillText(line,300,y);y+=37;line=''}line+=w+' '}x.fillText(line,300,y);
 x.fillStyle='#d8b878';x.font='italic 22px sans-serif';x.fillText(pg.s,300,298);ACHAT.vr.material.map.needsUpdate=true;
 p.cam.add(ACHAT.vr);ACHAT.vr.position.set(0,-.32,-1.15);ACHAT.vr.rotation.x=-.25;ACHAT.vr.visible=true}
function genLevel(lv,tr,opt){
 if(!tr&&!opt){const nf=floorsOf(lv);if(nf>1)return genSpires(lv,nf)}
 const W=tr?26:opt&&opt.size?opt.size:Math.min(30+lv*3,64),H=W,g=new Uint8Array(W*H).fill(1),rooms=[];let tries=0;const want=tr?6:Math.min(7+Math.floor(lv*1.5),24);
 while(rooms.length<want&&tries++<1500){const w=3+rnd(8),h=3+rnd(8),x=1+rnd(W-w-2),y=1+rnd(H-h-2);if(rooms.some(r=>x<r.x+r.w+2&&x+w+2>r.x&&y<r.y+r.h+2&&y+h+2>r.y))continue;rooms.push({x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)})}
 if(rooms.length<3)return genLevel(lv,tr,opt);
 for(const r of rooms)for(let j=r.y;j<r.y+r.h;j++)for(let i=r.x;i<r.x+r.w;i++)g[j*W+i]=0;
 const chain=[rooms[0]],left=rooms.slice(1);
 while(left.length){const a=chain[chain.length-1];let bi=0,bd=1e9;left.forEach((r,k)=>{const d=Math.abs(r.cx-a.cx)+Math.abs(r.cy-a.cy);if(d<bd){bd=d;bi=k}});chain.push(left.splice(bi,1)[0])}
 const dig=(i,j,wd)=>{for(let a=0;a<wd;a++)for(let b=0;b<wd;b++){const x=i+a,y=j+b;if(x>0&&y>0&&x<W-1&&y<H-1)g[y*W+x]=0}};
 const corr=(a,b)=>{const wd=RNG()<.35?2:1;let x=a.cx,y=a.cy;if(RNG()<.5){while(x!==b.cx){dig(x,y,wd);x+=Math.sign(b.cx-x)}while(y!==b.cy){dig(x,y,wd);y+=Math.sign(b.cy-y)}}else{while(y!==b.cy){dig(x,y,wd);y+=Math.sign(b.cy-y)}while(x!==b.cx){dig(x,y,wd);x+=Math.sign(b.cx-x)}}dig(x,y,wd)};
 for(let k=0;k<chain.length-1;k++)corr(chain[k],chain[k+1]);
 const extra=2+rnd(3)+Math.floor(lv/3);for(let k=0;k<extra;k++){const a=chain[rnd(chain.length)],b=chain[rnd(chain.length)];if(a!==b)corr(a,b)}
 for(const r of chain.slice(1,-1))if(r.w>=6&&r.h>=6&&RNG()<.6){g[(r.y+2)*W+r.x+2]=1;g[(r.y+r.h-3)*W+r.x+r.w-3]=1}
 const start=chain[0],ex=chain[chain.length-1];
 if(!tr&&!(opt&&opt.noExit))for(let j=ex.y-1;j<=ex.y+ex.h;j++)for(let i=ex.x-1;i<=ex.x+ex.w;i++){if(i>=ex.x&&i<ex.x+ex.w&&j>=ex.y&&j<ex.y+ex.h)continue;if(g[j*W+i]===0)g[j*W+i]=2}
 g[ex.cy*W+ex.cx]=0;
 // cracked walls: single-thickness walls with open floor on both sides
 if(!tr){const cand=[];for(let j=2;j<H-2;j++)for(let i=2;i<W-2;i++){const k=j*W+i;if(g[k]!==1)continue;if((g[k-1]===0&&g[k+1]===0)||(g[k-W]===0&&g[k+W]===0))cand.push(k)}
  for(let n=Math.min(cand.length,6+lv);n>0;n--){const k=cand.splice(rnd(cand.length),1)[0];if(k!==undefined)g[k]=3}}
 let secret=null;
 if(!tr&&!opt&&angelLv(lv)){const mids=chain.slice(1,-1);for(let t=0;t<80&&!secret&&mids.length;t++){const r=mids[rnd(mids.length)],side=rnd(4);let wx,wy,x0,y0;
  if(side===0){wx=r.x+r.w;wy=r.cy;x0=wx+1;y0=wy-1}else if(side===1){wx=r.x-1;wy=r.cy;x0=wx-3;y0=wy-1}else if(side===2){wx=r.cx;wy=r.y+r.h;x0=wx-1;y0=wy+1}else{wx=r.cx;wy=r.y-1;x0=wx-1;y0=wy-3}
  if(x0<2||y0<2||x0+4>W-1||y0+4>H-1||g[wy*W+wx]!==1)continue;let ok=true;
  for(let j=y0-1;j<=y0+3&&ok;j++)for(let i=x0-1;i<=x0+3;i++){if(i===wx&&j===wy)continue;if(g[j*W+i]!==1){ok=false;break}}
  if(!ok)continue;for(let j=y0;j<y0+3;j++)for(let i=x0;i<x0+3;i++)g[j*W+i]=0;g[wy*W+wx]=3;secret={k:wy*W+wx,x:x0,y:y0,cx:x0+1,cy:y0+1}}}
  if(secret){secret.ex=secret.k%W;secret.ey=Math.floor(secret.k/W)}
 // after level 30: a few Troll Spider nests, each room's narrow doorways webbed over
 let nests=[],webs=[];if(!tr&&lv>30){const mids=chain.slice(1,-1).filter(r=>!(secret&&r===secret));for(let n=0;n<2+(lv>40?1:0)&&mids.length;n++)nests.push(mids.splice(rnd(mids.length),1)[0]);
  // every opening into a nest room gets a web across it
  for(const r of nests){let n=0;const side=(i,j,across)=>{const k=j*W+i;if(n<8&&i>0&&j>0&&i<W-1&&j<H-1&&g[k]===0){webs.push([k,across]);n++}};
   for(let i=r.x;i<r.x+r.w;i++){side(i,r.y-1,0);side(i,r.y+r.h,0)}for(let j=r.y;j<r.y+r.h;j++){side(r.x-1,j,1);side(r.x+r.w,j,1)}}
  for(const [k] of webs)g[k]=3}
 let vaults=[];if(!tr&&lv>32){const mids=chain.slice(1,-1).filter(r=>!(secret&&r===secret)&&!nests.includes(r)&&r.w*r.h>=9);
  for(let n=0;n<1+(lv>40?1:0)&&mids.length;n++){const r=mids.splice(rnd(mids.length),1)[0];let open=0;const side=(i,j)=>{const k=j*W+i;if(i>0&&j>0&&i<W-1&&j<H-1&&g[k]===0){g[k]=2;open++}};
   for(let i=r.x;i<r.x+r.w;i++){side(i,r.y-1);side(i,r.y+r.h)}for(let j=r.y;j<r.y+r.h;j++){side(r.x-1,j);side(r.x+r.w,j)}if(open)vaults.push(r)}}
 // the heavenly market: a walled-off patch of sky beside the map, reached only through the angel's portal
 if(secret){const MW=10,MH=12,GAP=40,W2=W+GAP+MW+2,g2=new Uint8Array(W2*H).fill(1);for(let j=0;j<H;j++)for(let i=0;i<W;i++)g2[j*W2+i]=g[j*W+i];
  const fix=k=>Math.floor(k/W)*W2+k%W;for(const w of webs)w[0]=fix(w[0]);secret.k=fix(secret.k);
  const x0=W+GAP,y0=2;for(let j=y0;j<y0+MH;j++)for(let i=x0;i<x0+MW;i++)g2[j*W2+i]=0;
  const cx=x0+MW/2;g2[y0*W2+cx-1]=1;g2[y0*W2+cx]=1;
  return{W:W2,Wd:W,H,g:g2,start,ex,rooms:chain,secret,webs,nests,vaults,iron:lv>32,market:{x0,y0,w:MW,h:MH,cx}}}
 return{W,H,g,start,ex,rooms:chain,secret,webs,nests,vaults,iron:!tr&&lv>32};
}
const blk=(i,j)=>i<0||j<0||i>=G.W||j>=G.H||G.g[j*G.W+i]!==0;
function blk2(g,W,H,i,j){return i<0||j<0||i>=W||j>=H||g[j*W+i]===1||g[j*W+i]===3}

// ---------- play counter: only on the real website, one hidden random id per device, no names or personal info
const STATS_ON=(()=>{try{const h=location.hostname;return location.protocol==='https:'&&!!h&&!/claude|anthropic|usercontent|localhost|127\.0\.0\.1/.test(h)}catch(e){return false}})(),STAT={g:null,max:0};
// ---------- installable app: offline helper + an Install button (only on the real website)
let INSTALLP=null;{const ib=$('#installBtn'),standalone=matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone;
 if(STATS_ON&&'serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
 if(STATS_ON&&!standalone){addEventListener('beforeinstallprompt',e=>{e.preventDefault();INSTALLP=e;if(ib)ib.hidden=false});
  if(/iPhone|iPad|iPod/.test(navigator.userAgent)&&ib)ib.hidden=false}
 addEventListener('appinstalled',()=>{INSTALLP=null;if(ib)ib.hidden=true});
 if(ib)ib.addEventListener('click',()=>{if(INSTALLP){INSTALLP.prompt();INSTALLP.userChoice.finally(()=>{INSTALLP=null;ib.hidden=true})}else $('#iosInstall').hidden=false});
 const ic=$('#iosClose');if(ic)ic.addEventListener('click',()=>{$('#iosInstall').hidden=true})}
function statId(){try{let i=localStorage.getItem('sgvr_pid');if(!i){i=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('');localStorage.setItem('sgvr_pid',i)}return i}catch(e){return null}}
function statSend(o){if(!STATS_ON)return;const id=statId();if(!id)return;try{fetch('/api/plays',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.assign({id},o)),keepalive:true}).catch(()=>{})}catch(e){}}
function statLevel(){if(!G||G.demo)return;const me=humans();if(!me.length)return;
 if(STAT.g!==G){STAT.g=G;STAT.max=G.level;statSend({ev:'start',hero:me[0].hero,lv:G.level,mode:G.net?'online':me.length>1?'couch':'solo',vr:renderer.xr.isPresenting?1:0})}
 else if(G.level>STAT.max){STAT.max=G.level;statSend({ev:'lv',lv:G.level})}}
function buildLevel(){statLevel();
 if(G.lg)scene.remove(G.lg);
 const lg=G.lg=new THREE.Group();scene.add(lg);
 if(G.net!=='client')G.seed=(Math.random()*2e9)|0;RNG=mulberry(G.seed);G.genId=0;G.chestId=0;
 const tr=G.treasure,lv=G.level,L=G.glen?genGlen():((lv===30||lv===40)&&!tr)?genLair(lv===40):(lv===50&&!tr)?genHell():genLevel(lv,tr),W=L.W,H=L.H,g=L.g,Wd=L.Wd||W;
 Object.assign(G,{W,H,Wd,g,market:null,mktGo:0,mktSeen:0,portals:[],envM:undefined,env0:null,enemies:[],proj:[],eproj:[],rocks:[],items:[],gens:[],chests:[],parts:[],fx:[],sconces:[],doorMesh:new Map(),doorHp:new Map(),crack:new Map(),flood:null,deathCalm:false,boss:null,tsSeen:0,tsAwake:false,hammer:null,arena:null,wet:null,wetRooms:null,waves:[],orbs:[],remains:[],exitLocked:false,tsNet:null,tsOrb:null,tsRem:null,ally:null,allyGone:false,agd:null,pools:[],secret:L.secret||null,secretOpen:false,transT:0,flowT:0,lightT:0});
 G.dist=new Uint16Array(W*H);G.hdist=new Uint16Array(W*H);G.q=new Int32Array(W*H);G.head=new Int32Array(W*H);
 G.fire=null;G.floors=L.floors||null;G.spires=[];G.spireLink=new Map();
 if(L.spires){for(const sp of L.spires){const o=L.spires[sp.to];G.spireLink.set(sp.j*W+sp.i,o.j*W+o.i)}
  L.spires.forEach((sp,n)=>{const x=sp.i*T+T/2,z=sp.j*T+T/2;G.spires.push({x,z,f:sp.f,up:sp.up,to:sp.to,dx:sp.dir[0],dz:sp.dir[1],k:sp.j*W+sp.i});makeSpire(G.spires[n],lg)})}
 const isWall=k=>g[k]===1,mm=new THREE.Matrix4(),qq=new THREE.Quaternion(),one=new THREE.Vector3(1,1,1);
 const vis=[],faces=[];for(let j=0;j<H;j++)for(let i=0;i<Wd;i++){const k=j*W+i;if(!isWall(k))continue;let near=false;for(const [a,b] of N8){const x=i+a,y=j+b;if(x>=0&&y>=0&&x<W&&y<H&&!isWall(y*W+x)){near=true;if((!a||!b)&&g[y*W+x]===0)faces.push([i,j,a,b])}}if(near)vis.push([i,j])}
 const im=new THREE.InstancedMesh(wallGeo,wallMat,Math.max(1,vis.length));vis.forEach((c,n)=>{mm.makeTranslation(c[0]*T+T/2,WALLH/2,c[1]*T+T/2);im.setMatrixAt(n,mm)});im.count=vis.length;im.castShadow=im.receiveShadow=true;lg.add(im);
 const WEB=new Map(L.webs||[]);for(let k=0;k<W*H;k++)if(g[k]===3){if(WEB.has(k)){const m=webMesh(k,WEB.get(k),W);lg.add(m);G.crack.set(k,{mesh:m,hp:6,web:1});continue}const m=new THREE.Mesh(wallGeo,L.secret&&k===L.secret.k?wallMat:crackMat);m.position.set((k%W)*T+T/2,WALLH/2,Math.floor(k/W)*T+T/2);m.castShadow=m.receiveShadow=true;lg.add(m);G.crack.set(k,{mesh:m,hp:9})}
 if(tr)wallMat.color.setRGB(1,.85,.55);else if(L.boss){wallMat.color.setHSL(.06,.12,.4);crackMat.color.setHSL(.06,.12,.4)}else{const c=new THREE.Color().setHSL((.03+lv*.11)%1,.35,.82);wallMat.color.copy(c);crackMat.color.copy(c)}
 FLOOR.map.repeat.set(Wd,H);FLOOR.normalMap.repeat.set(Wd,H);FLOOR.roughnessMap.repeat.set(Wd,H);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(Wd*T,H*T),floorMat);fl.rotation.x=-PI/2;fl.position.set(Wd*T/2,0,H*T/2);fl.receiveShadow=true;lg.add(fl);
 const ce=new THREE.Mesh(new THREE.PlaneGeometry(Wd*T,H*T),ceilMat);ce.rotation.x=PI/2;ce.position.set(Wd*T/2,WALLH,H*T/2);lg.add(ce);
 const floors=[];for(let j=0;j<H;j++)for(let i=0;i<Wd;i++)if(g[j*W+i]===0||g[j*W+i]===2)floors.push([i,j]);
 const bm=L.boss?[]:floors.filter(c=>c[1]%2===0);const beams=new THREE.InstancedMesh(new THREE.BoxGeometry(T,.4,.5),woodMat,Math.max(1,bm.length));bm.forEach((c,n)=>{mm.makeTranslation(c[0]*T+T/2,WALLH-.2,c[1]*T+T/2);beams.setMatrixAt(n,mm)});beams.count=bm.length;beams.castShadow=true;lg.add(beams);
 const dc=floors.filter(c=>RNG()<.14&&N8.slice(0,4).some(([a,b])=>blk2(g,W,H,c[0]+a,c[1]+b)));const dec=new THREE.InstancedMesh(DECOR,decorMat,Math.max(1,dc.length));
 dc.forEach((c,n)=>{qq.setFromAxisAngle(_up,Math.random()*TAU);mm.compose(new THREE.Vector3(c[0]*T+T/2+rf(-1.3,1.3),0,c[1]*T+T/2+rf(-1.3,1.3)),qq,one.clone().setScalar(rf(.8,1.4)));dec.setMatrixAt(n,mm)});dec.count=dc.length;dec.castShadow=dec.receiveShadow=true;lg.add(dec);
 const sc=faces.filter(()=>RNG()<(L.boss?.018:.15));const sm=new THREE.InstancedMesh(SCONCE,stdv({metalness:.6,roughness:.5}),Math.max(1,sc.length));
 sc.forEach((f,n)=>{const [i,j,a,b]=f,x=i*T+T/2+a*T/2,z=j*T+T/2+b*T/2;qq.setFromAxisAngle(_up,Math.atan2(a,b));mm.compose(new THREE.Vector3(x,2.8,z),qq,one);sm.setMatrixAt(n,mm);G.sconces.push({x:x+a*.42,y:3.38,z:z+b*.42,ph:Math.random()*9})});sm.count=sc.length;lg.add(sm);
 G.iron=!!L.iron;const ironMat=G.iron?stdv({color:0x8a94a4,metalness:.85,roughness:.38,emissive:0x0a0c10}):null;for(let k=0;k<W*H;k++)if(g[k]===2){const i=k%W,j=Math.floor(k/W),m=new THREE.Mesh(DOORGEO,ironMat||woodMat);m.position.set(i*T+T/2,WALLH*.47,j*T+T/2);if((i>0&&g[k-1]===0)||(i<W-1&&g[k+1]===0))m.rotation.y=PI/2;m.castShadow=m.receiveShadow=true;lg.add(m);G.doorMesh.set(k,m);G.doorHp.set(k,6)}
 const exg=new THREE.Group(),swirl=glowTex(x=>{x.translate(32,32);for(let a=0;a<3;a++){x.rotate(TAU/3);x.strokeStyle='rgba(120,255,160,.9)';x.lineWidth=4;x.beginPath();for(let t=0;t<1;t+=.02){const r=t*30,an=t*7;x.lineTo(Math.cos(an)*r,Math.sin(an)*r)}x.stroke()}});
 const dais=new THREE.Mesh(Cy(2.0,2.2,.22,24),std({color:0x5a5048,roughness:.8}));dais.position.y=.11;dais.receiveShadow=true;exg.add(dais);
 const ringM=new THREE.Mesh(new THREE.TorusGeometry(1.75,.1,8,40),std({color:0xc8a040,metalness:.9,roughness:.3}));ringM.rotation.x=PI/2;ringM.position.y=.25;exg.add(ringM);
 const disc=new THREE.Mesh(new THREE.CircleGeometry(1.65,40),ADD({map:swirl,color:0x60ff90,side:THREE.DoubleSide}));disc.rotation.x=-PI/2;disc.position.y=.24;exg.add(disc);
 const beam=new THREE.Mesh(Cy(1.3,1.65,WALLH,24,true),ADD({color:0x30ff70,opacity:.16,side:THREE.DoubleSide}));beam.position.y=WALLH/2;exg.add(beam);
 const xl=new THREE.PointLight(0x50ff90,1.6,16,2);xl.position.y=1.5;exg.add(xl);
 G.exit={x:L.ex.cx*T+T/2,z:L.ex.cy*T+T/2,beam,disc,g:exg};exg.position.set(G.exit.x,0,G.exit.z);lg.add(exg);
 floorMat.color.setHex(L.glen?0x86a467:0xffffff);if(L.glen)glenDress(lg,W,H,g);
 G.lair=!!L.boss;G.lava=!!L.lava;G.hell=!!L.hell;G.hh=null;G.hpits=[];G.lavaM=null;G.lavaCells=null;G.uh=null;G.lavaRise=undefined;G.lcr=null;G.regrow=null;G.ldist=null;G.lavaIM=null;G.lavaIdx=null;G.uniBathMsg=0;UNI.corpse=null;UNI.netE=null;if(L.boss){G.exitLocked=true;exg.visible=false;G.arena={x:L.arena.i*T+T/2,z:L.arena.j*T+T/2,r:L.arena.r*T};if(L.lava)lavaDress(lg,L);else if(L.hell)hellDress(lg,L);else{lairDress(lg,W,H,g);makeFirePit(lg,L);wetRooms(lg,L)}}
 if(HEMI.color&&HEMI.color.setHex)HEMI.color.setHex(0x8a6e5a);HEMI.intensity=L.lava?.16:L.boss?.045:L.glen?.85:.55;scene.fog.density=L.lava?.05:L.boss?.078:L.glen?.033:.034;scene.fog.color.setHex(L.lava?0x1c0703:L.boss?0x040202:L.glen?0x0f1c2b:0x0b0705);scene.background.setHex(L.lava?0x1c0703:L.boss?0x040202:L.glen?0x0f1c2b:0x0b0705);if(L.glen&&HEMI.color&&HEMI.color.setHex)HEMI.color.setHex(0x6fa6dc);if(L.glen)HEMI.intensity=.42;if(L.hell){HEMI.intensity=.1;if(HEMI.color&&HEMI.color.setHex)HEMI.color.setHex(0xa04020);scene.fog.density=.06;scene.fog.color.setHex(0x1a0504);scene.background.setHex(0x1a0504)}
 const inR=(c,r)=>c[0]>=r.x&&c[0]<r.x+r.w&&c[1]>=r.y&&c[1]<r.y+r.h;
 const nearSp=(i,j)=>!!L.spires&&L.spires.some(s=>Math.abs(s.i-i)<=1&&Math.abs(s.j-j)<=1);
 const cells=[];for(let j=0;j<H;j++)for(let i=0;i<Wd;i++)if(g[j*W+i]===0&&!nearSp(i,j)&&!inR([i,j],L.start)&&!(i===L.ex.cx&&j===L.ex.cy)&&!(L.secret&&inR([i,j],{x:L.secret.x,y:L.secret.y,w:3,h:3})))cells.push([i,j]);
 const roomCells=cells.filter(c=>L.rooms.slice(1).some(r=>inR(c,r)&&(tr||r!==L.ex)));
 const corrCells=cells.filter(c=>!L.rooms.some(r=>inR(c,r)));
 const used=new Set(),take=arr=>{for(let t=0;t<50;t++){const c=arr[rnd(arr.length)];const k=c[1]*W+c[0];if(!used.has(k)){used.add(k);return c}}return arr[rnd(arr.length)]};
 const wc=c=>[c[0]*T+T/2+rf(-.6,.6),c[1]*T+T/2+rf(-.6,.6)];
 const sx=L.start.cx*T+T/2,sz=L.start.cy*T+T/2;G.start={x:sx,z:sz};if(L.glen){glenScreen(lg);const ag=ANG3D.g;if(ag&&ag.parent===lg)ag.rotation.y=Math.atan2(G.start.x-ag.position.x,G.start.z-ag.position.z)}
 const put=(type,n,arr)=>{for(let k=0;k<n;k++){const p=wc(take(arr||cells));addItem(type,p[0],p[1])}};
 if(L.glen){}
 else if(tr){put('treasure',34,roomCells.length?roomCells:cells);put('food',3);put('charm',2);put('potion',2);put('key',3);for(let k=0;k<8;k++){const p=wc(take(cells));addChest(p[0],p[1])}for(let k=0;k<2;k++){const p=wc(take(roomCells.length?roomCells:cells));addBigChest(p[0],p[1])}G.timer=106;G.hurry=0;if(!G.demo)voice('treasure')}
 else if(L.boss){const inA=c=>L.arenaMask[c[1]*W+c[0]],dung=cells.filter(c=>!inA(c)),arC=cells.filter(inA);
  put('food',4,arC);put('potion',2,arC);put('food',12,dung);put('potion',4,dung);put('charm',3,dung);put('treasure',30,dung);for(let k=0;k<8;k++){const p=wc(take(dung));addChest(p[0],p[1])}
  if(G.net!=='client'){if(L.lava){spawnUnicorn();lavaCritters(L,dung)}else if(L.hell){spawnHellhacker();hellCritters(L,dung)}else{spawnBoss();lairCritters(L,dung)}}}
 else{
  // monster schedule: only ghosts and green grunts for levels 1-8, then one new kind a level; snake trolls at 15, fire devils at 20, Death at 25
  const types=['ghost','grunt'];for(const [L,t] of [[9,'gargoyle'],[10,'lobber'],[11,'sorcerer'],[15,'naga'],[20,'demon'],[32,'ratbat']])if(lv>=L)types.push(t);
  const NF=(L.floors&&L.floors.n)||1,ng=Math.min(30,(Math.min(3+lv*1.5,22)*(lv===7?.5:1)*(NF>1?.75*NF:1))|0);for(let k=0;k<ng;k++){const c=take(roomCells.length?roomCells:cells);addGen(types[rnd(types.length)],c[0]*T+T/2,c[1]*T+T/2)}
  for(const r of L.nests||[]){addGen('spiderling',r.cx*T+T/2,r.cy*T+T/2);const gn=G.gens[G.gens.length-1];gn.rate=Math.max(1.1,gn.rate*1.6);if(G.net!=='client')nestEggs(r)}
  if(lv>=25&&Math.random()<.65){const c=take(roomCells.length?roomCells:cells);addGen('death',c[0]*T+T/2,c[1]*T+T/2)}
  put('food',(3+rnd(2)+Math.floor(lv/3))*NF);put('potion',(1+(lv%2))*NF);put('charm',NF);put('treasure',(4+lv)*NF);for(let k=0;k<(3+rnd(3))*NF;k++){const p=wc(take(cells));addChest(p[0],p[1])}if(lv>=21){const nb=1+rnd(2);put('key',nb);for(let k=0;k<nb;k++){const p=wc(take(roomCells.length?roomCells:cells));addBigChest(p[0],p[1])}}
  let groups=0;const seen=new Uint8Array(W*H);for(let k=0;k<W*H;k++)if(g[k]===2&&!seen[k]){groups++;const st=[k];seen[k]=1;while(st.length){const c=st.pop();for(const d of [1,-1,W,-W]){const n=c+d;if(n>=0&&n<W*H&&g[n]===2&&!seen[n]){seen[n]=1;st.push(n)}}}}
  const reach=new Uint8Array(W*H),q=[L.start.cy*W+L.start.cx];reach[q[0]]=1;while(q.length){const c=q.pop();const ln=G.spireLink.get(c);if(ln!==undefined&&!reach[ln]){reach[ln]=1;q.push(ln)}for(const d of [1,-1,W,-W]){const n=c+d;if(n>=0&&n<W*H&&g[n]===0&&!reach[n]){reach[n]=1;q.push(n)}}}
  const rc=cells.filter(c=>reach[c[1]*W+c[0]]);put('key',(G.iron?Math.min(groups,7):Math.min(groups,4))+1,rc.length?rc:cells);
  for(const r of L.vaults||[]){const vc=cells.filter(c=>inR(c,r));if(!vc.length)continue;put('treasure',10,vc);put('food',2,vc);put('potion',1+rnd(2),vc);if(lv>=21){const p=wc(take(vc));addBigChest(p[0],p[1])}}
  const far=c=>Math.hypot(c[0]-L.start.cx,c[1]-L.start.cy)>5;const fc=corrCells.filter(far),fr=cells.filter(far);const ne=NF>1?Math.min(Math.round((45+lv*14)*.7*NF),380):Math.min(45+lv*14,260);
  if(G.net!=='client')for(let k=0;k<ne;k++){const pool=(Math.random()<.7&&fc.length)?fc:fr;const c=pool[rnd(pool.length)]||cells[rnd(cells.length)];spawnEnemy(types[rnd(types.length)],c[0]*T+T/2+rf(-1.4,1.4),c[1]*T+T/2+rf(-1.4,1.4))}
 }
 RNG=Math.random;const off=[[-1,-1],[1,-1],[-1,1],[1,1]];
 if(G.net!=='client')players.forEach((p,i)=>{const o=off[p.i%4];p.x=sx+o[0]*1.4;p.z=sz+o[1]*1.4;p.yaw=0;p.pitch=0;p.tgold=0;p.spawn={x:p.x,z:p.z}});
 if(L.secret){makePool(L.secret.cx*T+T/2,L.secret.cy*T+T/2);if(L.market)makeMarket(L)}
 for(const q of players)if(q.uw){q.uw.material.opacity=0;q.uw.visible=false}
 if(!tr&&!L.glen&&!L.boss&&isFlood(lv))makeFlood(lv===7);
 for(const p of players)applyGrowth(p,G.level===1&&!G.treasure&&!p.grown);for(const p of players)p.grown=true;
 G.cap=tr?0:Math.min(130+lv*30,380);G.dmgScale=1+(lv-1)*.1+Math.max(0,lv-20)*.04;G.spd=1+Math.min(lv,12)*.03;
 G.embers=[];drawMapBase();assignLights();
 if(!G.demo){if(L.glen){banner('The Glen Meadow','Go to the angel by the pit, then jump in together',4.5)}else if(tr){banner('Treasure Room','Grab the gold and reach the exit in 1:46',3)}
  else if(L.hell){banner('Level 50 · Hellhacker’s Lair','Find your way through the burning maze to his pit at its heart',4.5);if(G.time>2)say('Level 50. Hellhacker.',true)}
  else if(L.lava){banner('Level 40 · The Dark Unicorn’s Lair','Cross the lava dungeon and find his cave at its burning heart',4.5);if(G.time>2)say('Level 40. The Dark Unicorn.',true)}
  else if(L.boss){banner('Level 30 · The Troll Spider’s Lair','Cut through the webs and find his cave at the heart of the dungeon',4.5);if(G.time>2)say('Level 30. The Troll Spider.',true)}
  else{banner('Level '+lv,lv===1?'Find the green portal of the exit':lv===25?'Beware: Death walks these halls':'The horde grows stronger',2.5);if(G.time>2)say(lv===25?'Level 25. Beware of Death.':'Level '+lv,true)}}
}
function addItem(type,x,z){const m=new THREE.Mesh(ITEMGEO[type],IMAT[type]);m.position.set(x,0,z);m.castShadow=true;G.lg.add(m);G.items.push({type,x,z,mesh:m,ph:Math.random()*6})}
// big golden chests: only a key opens them, and they hold a feast, a pile of potions or a fortune
let BIGMAT=null;function addBigChest(x,z){if(!BIGMAT)BIGMAT=new THREE.MeshStandardMaterial({color:0xffd24a,metalness:.85,roughness:.28,emissive:0x5a3c00,vertexColors:true});
 const m=new THREE.Mesh(ITEMGEO.chest,BIGMAT);m.position.set(x,0,z);m.scale.setScalar(1.75);m.rotation.y=rnd(4)*PI/2;m.castShadow=true;G.lg.add(m);const L=new THREE.PointLight(0xffd070,.9,7,2);L.position.set(x,1.6,z);G.lg.add(L);
 G.chests.push({id:G.chestId++,x,z,mesh:m,big:true,glow:L})}
function addChest(x,z){const m=new THREE.Mesh(ITEMGEO.chest,IMAT.chest);m.position.set(x,0,z);m.rotation.y=rnd(4)*PI/2;m.castShadow=m.receiveShadow=true;G.lg.add(m);G.chests.push({id:G.chestId++,x,z,mesh:m})}
// monster toughness by level: gentler now that weapon upgrades come slower (+12% a level to 15, then +6% a level)
function enemyHpMul(L){return L<=15?1+(L-1)*.12:L<=20?2.68+(L-15)*.06:2.98+(L-20)*.14}
function addGen(type,x,z){const m=new THREE.Mesh(GENGEO,genMat);m.position.set(x,0,z);m.castShadow=m.receiveShadow=true;G.lg.add(m);const lvl=1+rnd(3),hp=type==='death'?8:lvl*4+G.level*.5;G.gens.push({id:G.genId++,type,x,z,mesh:m,hp,max:hp,t:rf(.5,2),rate:type==='death'?7:Math.max(.55,2.0-G.level*.1-lvl*.2),c:RGB(EDEF[type].gen)})}
function spawnEnemy(type,x,z){if(G.enemies.length>=400)return;if(type==='death'&&G.enemies.filter(e=>e.type==='death').length>=2)return;const D0=EDEF[type];G.passCtr++;
 G.enemies.push({type,x,z,hp:D0.hp*enemyHpMul(G.level),atk:0,stun:0,flash:0,kx:0,kz:0,rot:Math.random()*TAU,ph:Math.random()*6,fire:rf(1.5,3),pass:G.passCtr%15===0,passR:Math.random(),moving:0,blink:rf(1,3),hidden:false,drained:0})}
function assignLights(){const N=quality==='high'?4:2;if(!G.sconces||!G.sconces.length){SL.forEach(l=>l.intensity=0);return}
 const ref=humans().filter(p=>p.alive);if(!ref.length&&G.start)ref.push(G.start);
 const s=G.sconces.map(c=>({c,d:Math.min(...ref.map(p=>(p.x-c.x)**2+(p.z-c.z)**2))})).sort((a,b)=>a.d-b.d);
 SL.forEach((l,k)=>{const c=k<N&&s[k]?s[k].c:null;l.userData.c=c;if(c)l.position.set(c.x,c.y,c.z);else l.intensity=0})}

// ---------- minimap
function drawMapBase(){const c=G.mapC||(G.mapC=document.createElement('canvas'));c.width=G.Wd||G.W;c.height=G.H;const x=c.getContext('2d');for(let j=0;j<G.H;j++)for(let i=0;i<(G.Wd||G.W);i++){const v=G.g[j*G.W+i];const wb=v===3&&G.crack.get(j*G.W+i)&&G.crack.get(j*G.W+i).web;x.fillStyle=v===1?'#2a1d14':v===2?(G.iron?'#9fb0c8':'#e0902a'):wb?'#d8d8e4':v===3?'#8a5a3a':G.wet&&G.wet[j*G.W+i]?'#3f7484':G.lavaM&&G.lavaM[j*G.W+i]?'#ff5a10':'#7a6650';x.fillRect(i,j,1,1)}
 const s=G.secret;if(s){if(G.g[s.k]!==0){x.fillStyle='#2a1d14';x.fillRect(s.x,s.y,3,3);x.fillRect(s.k%G.W,Math.floor(s.k/G.W),1,1)}else{x.fillStyle='#7fe0ff';x.fillRect(s.cx,s.cy,1,1)}}}
function drawMini(cv,p){const c=cv.getContext('2d'),S=cv.width;c.clearRect(0,0,S,S);c.imageSmoothingEnabled=false;
 const F=G.floors,me=p||players.find(q=>q.local)||players[0],fl=F&&me?floorOfX(me.x):0,fw=F?F.w:(G.Wd||G.W),ox=F?fl*(F.w+F.gap)*T:0,k=S/(Math.max(fw,G.H)*T),on=o=>!F||floorOfX(o.x)===fl;
 let al=1;if(F&&me){if(me.mapFl!==fl){me.mapFl=fl;me.mapFloorAt=G.time}al=clamp((G.time-(me.mapFloorAt||-9)-.15)/.6,0,1);for(const s2 of G.spires){const d=Math.hypot(me.x-s2.x,me.z-s2.z);if(d<4)al=Math.min(al,clamp((d-1.1)/2.6,0,1))}}
 c.save();c.globalAlpha=al;c.translate(-ox*k,0);c.drawImage(G.mapC,0,0,(G.Wd||G.W)*T*k,G.H*T*k);
 c.fillStyle='#ff4030';for(const g of G.gens)if(on(g))c.fillRect(g.x*k-2,g.z*k-2,4,4);
 if(!G.exitLocked&&on(G.exit)){c.fillStyle='#40ff80';c.beginPath();c.arc(G.exit.x*k,G.exit.z*k,4,0,TAU);c.fill()}
 if(me&&me.hero==='valkyrie')for(const pl of G.pools||[])if(on(pl)){const x=pl.x*k,z=pl.z*k,pu=.6+.4*Math.sin(G.time*3);c.save();c.shadowColor='#ffe6ff';c.shadowBlur=10*S/132;c.fillStyle='rgba(255,240,255,'+(.7+.3*pu)+')';c.beginPath();c.arc(x,z,4.2*S/132,0,TAU);c.fill();c.strokeStyle='#ffd27a';c.lineWidth=1.4*S/132;c.beginPath();c.arc(x,z,(6.5+2*pu)*S/132,0,TAU);c.stroke();c.restore()}
 for(const s2 of G.spires||[])if(on(s2)){c.fillStyle='#ffc860';c.beginPath();c.arc(s2.x*k,s2.z*k,4.5*S/132,0,TAU);c.fill();c.fillStyle='#2a1a08';c.font='bold '+Math.round(7*S/132)+'px sans-serif';c.textAlign='center';c.fillText(s2.up?'▲':'▼',s2.x*k,s2.z*k+2.5*S/132)}
 // each hero: a glowing dot in their colour with a line showing which way they face
 const u=S/132;for(const q of players){if(!q.alive||!on(q))continue;const col=MAPCOL[q.hero]||q.H.css,x=q.x*k,z=q.z*k,r=(q===p?3.4:2.8)*u;let yw=q.yaw;
  if(q.local&&q.i===0&&renderer.xr.isPresenting){q.cam.getWorldDirection(_v);yw=Math.atan2(-_v.x,-_v.z)}
  c.save();c.shadowColor=col;c.shadowBlur=8*u;c.strokeStyle=col;c.lineWidth=1.8*u;c.lineCap='round';c.beginPath();c.moveTo(x,z);c.lineTo(x-Math.sin(yw)*r*3,z-Math.cos(yw)*r*3);c.stroke();
  c.fillStyle=col;c.beginPath();c.arc(x,z,r,0,TAU);c.fill();c.shadowBlur=0;c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(x,z,r*.42,0,TAU);c.fill();c.restore()}c.restore()}
const MAPCOL={valkyrie:'#b45cff',wizard:'#2f5dff',elf:'#16d6c4',barbarian:'#ff8a1c'};

// ---------- hands, arms and smoke for first-person views
function makeHand(mat,size,left){const g=new THREE.Group(),s=left?-1:1,fingers=[];
 const palm=new THREE.Mesh(SPH,mat);palm.scale.set(.05,.021,.058);palm.position.z=-.02;g.add(palm);
 const L=[.052,.06,.057,.046];
 for(let i=0;i<4;i++){const k=new THREE.Group();k.position.set((-.034+i*.0225)*s,0,-.068);g.add(k);
  const a=new THREE.Mesh(CYL,mat);a.scale.set(.0108,L[i]*.55,.0108);a.rotation.x=-PI/2;a.position.z=-L[i]*.275;k.add(a);
  const kn=new THREE.Mesh(SPH,mat);kn.scale.setScalar(.012);k.add(kn);
  const j=new THREE.Group();j.position.z=-L[i]*.55;k.add(j);const b=new THREE.Mesh(CYL,mat);b.scale.set(.0098,L[i]*.45,.0098);b.rotation.x=-PI/2;b.position.z=-L[i]*.225;j.add(b);
  const tip=new THREE.Mesh(SPH,mat);tip.scale.setScalar(.0098);tip.position.z=-L[i]*.45;j.add(tip);fingers.push([k,j])}
 const th=new THREE.Group();th.position.set(-.046*s,-.006,-.03);g.add(th);const t1=new THREE.Mesh(CYL,mat);t1.scale.set(.013,.045,.013);t1.rotation.x=-PI/2;t1.position.z=-.022;th.add(t1);const tj=new THREE.Group();tj.position.z=-.045;th.add(tj);const t2=new THREE.Mesh(CYL,mat);t2.scale.set(.0115,.036,.0115);t2.rotation.x=-PI/2;t2.position.z=-.017;tj.add(t2);const t3=new THREE.Mesh(SPH,mat);t3.scale.setScalar(.0115);t3.position.z=-.035;tj.add(t3);
 g.scale.setScalar(size);
 const setCurl=c=>{for(const [k,j] of fingers){k.rotation.x=-c;j.rotation.x=-c*1.15}th.rotation.x=-c*.35;tj.rotation.x=-c*.5;th.rotation.y=(.9-c*.45)*s};
 setCurl(1.3);g.traverse(o=>{o.frustumCulled=false});return{g,setCurl,fingers}}
function segMesh(geo,mat,r){const m=new THREE.Mesh(geo,mat);m.userData.r=r;m.frustumCulled=false;return m}
function setSeg(m,a,b,len){_v.subVectors(b,a);const L=len||_v.length();_v.normalize();m.position.copy(a).addScaledVector(_v,L/2);m.scale.set(m.userData.r,L,m.userData.r);m.quaternion.setFromUnitVectors(_up,_v)}
function makeArm(root,skin,bracerMat,r,sleeve,sf){const fa=segMesh(CYLT,skin,r),br=segMesh(BRACER,bracerMat,r*(sf?1.3:1)),sl=sleeve?segMesh(sf?CYLT:CYL,sleeve,r*(sf||1.25)):null;root.add(fa);root.add(br);if(sl)root.add(sl);
 return(wrist,elbow)=>{setSeg(fa,elbow,wrist);_v2.subVectors(elbow,wrist).normalize();const b0=wrist.clone().addScaledVector(_v2,.03),b1=wrist.clone().addScaledVector(_v2,.27);setSeg(br,b1,b0);if(sl){const s0=wrist.clone().addScaledVector(_v2,.25);setSeg(sl,elbow,s0)}}}
function makeWisps(parent,color,y,size){const ws=[];for(let k=0;k<3;k++){const m=new THREE.Mesh(new THREE.PlaneGeometry(size,size*1.6),ADD({map:SMOKE,color,opacity:.35,side:THREE.DoubleSide}));m.position.y=y;m.rotation.y=k*PI/3;m.frustumCulled=false;parent.add(m);ws.push(m)}
 return{ws,set(on,col){for(const m of ws){m.visible=on;if(col!==undefined)m.material.color.setHex(col)}},tick(t){ws.forEach((m,k)=>{m.rotation.y=k*PI/3+t*.6*(k%2?1:-1);m.material.opacity=.22+.14*Math.sin(t*2+k*2);m.scale.y=1+.15*Math.sin(t*1.7+k)})}}}
class Helix extends THREE.Curve{getPoint(t,o){o=o||new THREE.Vector3();const a=t*TAU*6;return o.set(Math.cos(a)*.045,-.55+t*1.5,Math.sin(a)*.045)}}
const P3=(x,y,z)=>new THREE.Vector3(x,y,z);

// ---------- first-person viewmodels
function viewModel(hk){
 const root=new THREE.Group(),H=HEROES[hk];const vm={root,hand:[0,0,0],tier:1};
 const M=(geo,mat,p,r,parent)=>{const m=new THREE.Mesh(geo,mat);if(p)m.position.set(p[0],p[1],p[2]);if(r)m.rotation.set(r[0],r[1],r[2]);(parent||root).add(m);return m};
 if(hk==='barbarian'){
  const A=P3(.24,-.36,-.62),tilt=.28,d=P3(Math.sin(tilt),Math.cos(tilt),0);vm.hand=[A.x,A.y,A.z];
  const axeG=new THREE.Group();axeG.position.copy(A);axeG.rotation.z=-tilt;root.add(axeG);let axe=null,wisp=null;
  vm.setTier=t=>{if(axe)axeG.remove(axe);const bm=bladeMat(t,H.glow[t-1],[0x9a9ca2,0xd8dce2,0xb06058,0xe0f0f4,0xe8f0f8][t-1]);axe=buildParts(axeParts(t),{blade:bm,wood:MAT.wood,iron:MAT.iron,steel:MAT.steel,bone:MAT.bone,dark:MAT.dark});axeG.add(axe);
   wisp=t>=4?makeWisps(axe,H.glow[t-1],.38,.9):null;axe.traverse(o=>{o.frustumCulled=false})};
  const hu=makeHand(MAT.hairy,1.4,false),hl=makeHand(MAT.hairy,1.4,true);hu.g.rotation.order=hl.g.rotation.order='ZXY';root.add(hu.g);root.add(hl.g);
  const armR=makeArm(root,MAT.hairy,MAT.leather,.068),armL=makeArm(root,MAT.hairy,MAT.leather,.068);
  vm.update=(p,t)=>{const a=p.anim,thrown=a>.5,ret=a>0&&!thrown?a*1.2:0,bob=Math.sin(p.bob)*.015;
   axeG.position.set(A.x,A.y-ret*.5+bob,A.z);if(axe)axe.visible=!thrown;
   const spread=thrown?(a-.5)*2:0;
   const up=A.clone().addScaledVector(d,0).add(P3(.02+spread*.12,bob+spread*.1,.035-spread*.12)),lo=A.clone().addScaledVector(d,-.2).add(P3(-.02-spread*.14,bob+spread*.06,.035-spread*.1));
   hu.g.position.copy(up);hl.g.position.copy(lo);hu.g.rotation.set(PI/2-spread*.9,0,PI/2-tilt);hl.g.rotation.set(PI/2-spread*.9,0,-PI/2-tilt);hu.setCurl(thrown?.25:1.45);hl.setCurl(thrown?.25:1.45);
   armR(up.clone().add(P3(.05,-.05,.07)),P3(.62,-.95,.15));armL(lo.clone().add(P3(-.05,-.05,.07)),P3(-.1,-1.05,.1));
   if(wisp){wisp.set(!thrown);wisp.tick(t)}}}
 if(hk==='elf'){
  const B=new THREE.Group();B.position.set(-.2,-.1,-.78);B.rotation.set(0,.12,.1);root.add(B);vm.hand=[-.2,-.1,-.78];
  const bowMat=MAT.bowWood.clone();vm.bowMat=bowMat;
  const curve=new THREE.CatmullRomCurve3([P3(0,-.82,.13),P3(0,-.78,.18),P3(0,-.66,.17),P3(0,-.45,.1),P3(0,-.22,.03),P3(0,0,0),P3(0,.22,.03),P3(0,.45,.1),P3(0,.66,.17),P3(0,.78,.18),P3(0,.82,.13)]);
  const tube=new THREE.TubeGeometry(curve,90,.022,8);M(tube,bowMat,null,null,B);M(Cy(.03,.03,.16,12),MAT.leather,[0,0,.005],null,B);
  const TOP=P3(0,.82,.13),BOT=P3(0,-.82,.13);const sMat=std({color:0xe8e0d0,roughness:.6});const s1=segMesh(CYL,sMat,.0035),s2=segMesh(CYL,sMat,.0035);B.add(s1);B.add(s2);
  const arrow=new THREE.Mesh(GEO.arrow,stdv({roughness:.6}));arrow.rotation.y=PI;B.add(arrow);
  const wisp=makeWisps(B,0x80ff90,.0,.5);wisp.set(false);
  const hl=makeHand(MAT.skin,1.05,true),hr=makeHand(MAT.skin,1.05,false);hl.g.rotation.order=hr.g.rotation.order='ZXY';B.add(hl.g);B.add(hr.g);hl.g.position.set(.012,0,.03);hl.g.rotation.set(PI/2,0,-PI/2);
  const goldBand=std({color:0xd0a040,metalness:.9,roughness:.3});
  const armL=makeArm(root,MAT.skin,MAT.leather,.055,MAT.wool),armR=makeArm(root,MAT.skin,MAT.leather,.055,MAT.wool);
  const band1=segMesh(CYL,goldBand,.064),band2=segMesh(CYL,goldBand,.064);root.add(band1);root.add(band2);
  vm.setTier=t=>{bowMat.color.setHex([0xffffff,0xe8e4dc,0xffffff,0xffffff,0xfff2d8][t-1]);texGlow(bowMat);bowMat.emissive.setHex(H.glow[t-1]||0);bowMat.emissiveIntensity=t>=3?.25:0;sMat.color.setHex(t>=2?0xf0f4ff:0xe8e0d0);wisp.set(t>=3,H.glow[t-1])};
  const wl=new THREE.Vector3(),wr=new THREE.Vector3(),tmp=new THREE.Vector3();
  vm.update=(p,t)=>{const dr=p.draw||0,N=P3(0,0,.13+dr*.36);arrow.visible=dr>.12;arrow.position.set(.018,0,N.z-.4);setSeg(s1,TOP,N);setSeg(s2,BOT,N);
   hr.g.position.set(.035,.0,N.z+.02);hr.g.rotation.set(PI/2,0,PI/2+.3);hr.setCurl(dr>.12?1.05:.35);
   B.position.y=-.1+Math.sin(p.bob)*.015;B.updateMatrixWorld();root.updateMatrixWorld();
   wl.set(.01,-.07,.06).applyMatrix4(B.matrix);wr.set(.06,-.05,N.z+.07).applyMatrix4(B.matrix);armL(wl,P3(-.5,-.85,.1));armR(wr,P3(.55,-.8,.3));
   _v2.subVectors(P3(-.5,-.85,.1),wl).normalize();tmp.copy(wl).addScaledVector(_v2,.15);setSeg(band1,tmp,tmp.clone().addScaledVector(_v2,.025));_v2.subVectors(P3(.55,-.8,.3),wr).normalize();tmp.copy(wr).addScaledVector(_v2,.15);setSeg(band2,tmp,tmp.clone().addScaledVector(_v2,.025));
   wisp.tick(t)}}
 if(hk==='wizard'){
  const st=new THREE.Group();st.position.set(.3,-.42,-.68);st.rotation.set(-.25,0,-.18);root.add(st);vm.hand=[.3,-.42,-.68];
  const staff=makeStaff(1.6,.5);st.add(staff.g);
  const hr=makeHand(MAT.skin,1.08,false);hr.g.rotation.order='ZXY';hr.g.position.set(0,0,.035);hr.g.rotation.set(PI/2,0,PI/2);hr.setCurl(1.45);st.add(hr.g);
  const lh=makeHand(MAT.skin,1.12,true);lh.g.rotation.set(PI/2-.12,.2,.28);lh.setCurl(.1);root.add(lh.g);
  const fg=lh.fingers[1][0];const ringB=new THREE.Mesh(new THREE.TorusGeometry(.0125,.0035,6,16),MAT.gold);ringB.position.z=-.018;fg.add(ringB);const gem=new THREE.Mesh(Oc(.009),MAT.gem);gem.position.set(0,.012,-.018);gem.scale.set(1,.6,1.4);fg.add(gem);
  const rc=new THREE.Mesh(new THREE.PlaneGeometry(.6,.6),ADD({map:RUNECIRCLE,color:H.tint[0],opacity:0,side:THREE.DoubleSide}));root.add(rc);
  const beamC=new THREE.Mesh(new THREE.CylinderGeometry(.025,.01,1,10,1,true),ADD({color:0xffffff,opacity:0})),beamG=new THREE.Mesh(new THREE.CylinderGeometry(.09,.03,1,12,1,true),ADD({color:H.tint[0],opacity:0}));for(const m of [beamC,beamG]){m.rotation.x=-PI/2;root.add(m)}
  const glow=new THREE.Mesh(Sp(.06),ADD({color:H.tint[0],opacity:.85}));root.add(glow);
  const armR=makeArm(root,MAT.skin,MAT.gold,.056,MAT.robe,2.1),armL=makeArm(root,MAT.skin,MAT.gold,.056,MAT.robe,2.1);
  vm.setTier=t=>{const c=H.tint[t-1];staff.halo.material.color.setHex(c);staff.orb.material.color.setHex(t>=4?0xffffff:0xdff4ff);rc.material.color.setHex(c);beamG.material.color.setHex(c);glow.material.color.setHex(c)};
  const pal=new THREE.Vector3();
  let up=0;vm.update=(p,t)=>{const a=p.holy?p.anim:0,b=p.anim2,bob=Math.sin(p.bob)*.015;up+=((p.holy?1:0)-up)*Math.min(1,(G?.04:.04)*6);const dn=(1-up)*.9;
   st.rotation.z=-.18+Math.sin(b*PI)*1.4;st.rotation.x=-.25-Math.sin(b*PI)*.6;st.position.y=-.42+bob;
   lh.g.position.set(-.26,-.2+bob-dn,-.62-a*.08);lh.g.visible=up>.02;glow.visible=up>.02;pal.set(lh.g.position.x+.005,lh.g.position.y+.06,lh.g.position.z-.03);
   rc.position.set(pal.x-.01,pal.y+.03,pal.z-.09);rc.rotation.z=t*1.2;rc.scale.setScalar(.75+a*.45);rc.material.opacity=Math.min(.95,a*1.3)+(p.tier>=3?.08:0);
   const bo=a>.45?(a-.45)*1.8:0,L=11;for(const m of [beamC,beamG]){m.position.set(pal.x,pal.y,pal.z-L/2-.05);m.scale.set(1+bo*.5,L,1+bo*.5);m.material.opacity=bo*(m===beamC?1:.5)}
   glow.position.copy(pal);glow.scale.setScalar(.5+a*2.4);staff.halo.scale.setScalar(1+Math.sin(t*5)*.15);
   st.updateMatrix();const w=P3(.04,-.08,.09).applyMatrix4(st.matrix);armR(w,P3(.55,-.95,.15));armL(P3(pal.x+.03,pal.y-.13,pal.z+.08),P3(-.55,-.95,.1))}}
 if(hk==='valkyrie'){
  const DG=new THREE.Group();DG.position.set(.22,-.22,-.56);DG.rotation.set(-.2,0,-.12);root.add(DG);vm.hand=[.22,-.22,-.56];let dag=null,wisp=null;
  vm.setTier=t=>{if(dag)DG.remove(dag);const bm=bladeMat(t,H.glow[t-1],[0xc8ccd2,0xe0e6ee,0xe8e0d0,0xd8eef8,0xe0f0ff][t-1]);dag=buildParts(daggerParts(t),{blade:bm,gold:MAT.gold,redgold:MAT.redgold,ruby:MAT.ruby});DG.add(dag);wisp=t>=3?makeWisps(dag,H.glow[t-1],.2,.45):null;dag.traverse(o=>{o.frustumCulled=false})};
  const hr=makeHand(MAT.skin,1.0,false),hl=makeHand(MAT.skin,1.0,true);hr.g.rotation.order='ZXY';root.add(hr.g);root.add(hl.g);
  const armR=makeArm(root,MAT.skin,MAT.redgold,.056),armL=makeArm(root,MAT.skin,MAT.redgold,.056);
  vm.update=(p,t)=>{const a=p.anim,thrown=a>.45,bob=Math.sin(p.bob)*.015,fl=thrown?(a-.45)*1.8:0;
   DG.position.set(.22,-.22+bob-(a>0&&!thrown?a*.4:0),-.56-fl*.12);if(dag)dag.visible=!thrown;
   const g=DG.position.clone().add(P3(0,-.065,.01));hr.g.position.copy(g);hr.g.rotation.set(PI/2-fl*.8,0,PI/2-.12);hr.setCurl(thrown?.35:1.4);
   hl.g.position.set(-.24,-.3+bob,-.55);hl.g.rotation.set(-.5,.3,.2);hl.setCurl(.45+Math.sin(t*1.3)*.05);
   armR(g.clone().add(P3(.04,-.06,.07)),P3(.45,-.85,.15));armL(P3(-.22,-.33+bob,-.5),P3(-.5,-.9,.1));if(wisp){wisp.set(!thrown);wisp.tick(t)}}}
 vm.setTier(1);root.traverse(o=>{o.frustumCulled=false});return vm}
function setLayer(o,l){o.traverse(c=>c.layers.set(l))}

// ---------- hero bodies (what other players and allies look like)
function makeBody(hk){const root=new THREE.Group(),M=MAT;
 const add=(par,geo,mat,p,r,s)=>{const m=new THREE.Mesh(geo,mat);if(p)m.position.set(p[0],p[1],p[2]);if(r)m.rotation.set(r[0],r[1],r[2]);if(s)m.scale.set(s[0],s[1],s[2]);m.castShadow=true;par.add(m);return m};
 const grp=(x,y)=>{const g=new THREE.Group();g.position.set(x,y,0);root.add(g);return g};
 const lL=grp(-.15,.92),lR=grp(.15,.92),aL=grp(-.42,1.5),aR=grp(.42,1.5);
 if(hk==='barbarian'){const sk=M.tan;
  for(const g of [lL,lR]){add(g,Cy(.12,.1,.48,12),sk,[0,-.24,0]);add(g,Cy(.13,.11,.4,12),M.leatherDark,[0,-.66,0]);add(g,Cy(.16,.15,.12,12),M.fur,[0,-.46,0]);add(g,Bx(.2,.1,.3),M.leatherDark,[0,-.87,.05])}
  add(root,Cy(.38,.3,.62,16),sk,[0,1.25,0]);add(root,SPH,sk,[0,1.4,.1],0,[.36,.22,.22]);add(root,Bx(.09,.8,.04),M.leather,[0,1.25,.28],[0,0,.7]);add(root,Bx(.09,.8,.04),M.leather,[0,1.25,.28],[0,0,-.7]);add(root,Bx(.09,.8,.04),M.leather,[0,1.25,-.28],[0,0,.7]);add(root,Bx(.09,.8,.04),M.leather,[0,1.25,-.28],[0,0,-.7]);
  add(root,Cy(.35,.35,.13,18),M.leather,[0,.95,0]);add(root,Cy(.07,.07,.03,14),M.steel,[0,.95,.35],[PI/2,0,0]);add(root,Cy(.34,.46,.44,18,true),M.leather,[0,.71,0]);add(root,Cy(.35,.47,.4,18,true),M.fur,[0,.68,0]);
  add(root,SPH,M.fur,[-.32,1.55,0],0,[.24,.17,.26]);add(root,SPH,M.fur,[.32,1.55,0],0,[.24,.17,.26]);
  add(root,Sp(.19),sk,[0,1.8,.01]);add(root,SPH,M.hair,[0,1.86,-.03],0,[.2,.17,.21]);add(root,Cy(.14,.07,.65,10),M.hair,[0,1.5,-.18]);add(root,Co(.12,.26,12),M.hair,[0,1.62,.13],[PI,0,0]);
  for(const g of [aL,aR]){add(g,Sp(.13),sk,[0,0,0]);add(g,Cy(.11,.1,.36,12),sk,[0,-.2,0]);add(g,Cy(.105,.11,.22,12),M.leather,[0,-.48,0]);add(g,Sp(.08),sk,[0,-.63,0])}
  const ax=buildParts(axeParts(1),{blade:bladeMat(1,0,0x9a9ca2),wood:M.wood,iron:M.iron,steel:M.steel,bone:M.bone,dark:M.dark});ax.position.set(0,-.62,.12);ax.rotation.x=-.2;aR.add(ax);root.scale.setScalar(1.18)}
 if(hk==='elf'){
  for(const g of [lL,lR]){add(g,Cy(.09,.08,.5,12),M.woolDark,[0,-.25,0]);add(g,Cy(.1,.09,.42,12),M.leather,[0,-.66,0]);add(g,Bx(.15,.08,.26),M.leatherDark,[0,-.88,.05])}
  add(root,Cy(.25,.36,1.0,16),M.wool,[0,1.08,0]);add(root,Cy(.27,.27,.08,16),M.leather,[0,.98,0]);add(root,Bx(.06,.7,.03),M.leather,[0,1.3,.24],[0,0,.6]);
  add(root,Sp(.17),M.skin,[0,1.78,.01]);add(root,SPH,M.hairBlack,[0,1.84,-.02],0,[.18,.15,.19]);for(let k=0;k<7;k++){const a=k/7*PI-PI/2;add(root,Co(.05,.16,5),M.hairBlack,[Math.sin(a)*.12,1.92,Math.cos(a)*.06-.04],[-.4,a,0])}
  add(root,Co(.035,.14,5),M.skin,[-.18,1.82,0],[0,0,1.2]);add(root,Co(.035,.14,5),M.skin,[.18,1.82,0],[0,0,-1.2]);
  add(root,Cy(.07,.06,.6,10),M.leather,[.1,1.35,-.26],[0,0,-.4]);for(let k=0;k<4;k++)add(root,Cy(.008,.008,.3,4),M.wood,[.2+k*.02,1.7,-.3],[0,0,-.4]);
  for(const g of [aL,aR]){add(g,Sp(.09),M.wool,[0,0,0]);add(g,Cy(.08,.07,.36,12),M.wool,[0,-.2,0]);add(g,Cy(.075,.08,.2,12),M.leather,[0,-.46,0]);add(g,Sp(.06),M.skin,[0,-.6,0])}
  const bowc=new THREE.CatmullRomCurve3([P3(0,-.6,.1),P3(0,-.3,.02),P3(0,0,0),P3(0,.3,.02),P3(0,.6,.1)]);add(aL,new THREE.TubeGeometry(bowc,30,.018,6),M.bowWood,[0,-.6,.05])}
 if(hk==='wizard'){
  for(const g of [lL,lR]){add(g,Cy(.08,.08,.8,10),M.robe,[0,-.4,0]);add(g,Bx(.15,.09,.27),std({color:0xd8d4cc,roughness:.6}),[0,-.86,.05])}
  add(root,Cy(.3,.68,1.6,22,true),M.robe,[0,.82,0]);add(root,Cy(.36,.74,1.25,22,true),M.robe,[0,1.0,-.03]);add(root,Cy(.27,.33,.6,18),M.robe,[0,1.36,0]);
  add(root,Cy(.31,.31,.1,18),M.gold,[0,1.08,0]);add(root,Sp(.05),M.gem,[0,1.08,.31]);add(root,Bx(.1,.9,.02),M.gold,[0,.62,.5],[-.35,0,0]);
  add(root,SPH,M.robe,[0,1.56,0],0,[.44,.19,.33]);add(root,Sp(.04),M.gem,[-.22,1.6,.22]);add(root,Sp(.04),M.gem,[.22,1.6,.22]);
  add(root,Oc(.16),M.gold,[0,1.32,-.33],0,[1,1.5,.2]);add(root,Sp(.045),M.gem,[0,1.32,-.36]);
  add(root,Sp(.17),M.skin,[0,1.8,.02]);add(root,SPH,M.robe,[0,1.86,-.03],0,[.24,.26,.25]);add(root,Co(.2,.32,14),M.robe,[0,2.08,-.09],[-.35,0,0]);
  add(root,Co(.13,.6,12),M.beard,[0,1.46,.15],[PI+.12,0,0]);add(root,Bx(.16,.03,.04),M.beard,[0,1.73,.17]);
  add(root,Sp(.02),new THREE.MeshBasicMaterial({color:0xcfeeff}),[-.06,1.83,.16]);add(root,Sp(.02),new THREE.MeshBasicMaterial({color:0xcfeeff}),[.06,1.83,.16]);
  for(const g of [aL,aR]){add(g,Sp(.1),M.robe,[0,0,0]);add(g,Cy(.08,.18,.62,14,true),M.robe,[0,-.32,0]);add(g,Cy(.18,.18,.06,14,true),M.gold,[0,-.62,0]);add(g,Sp(.055),M.skin,[0,-.64,0])}
  const sf=makeStaff(2.05,.86);sf.g.position.set(0,-.64,.12);aR.add(sf.g)}
 if(hk==='valkyrie'){
  for(const g of [lL,lR]){add(g,Cy(.085,.075,.45,12),M.skin,[0,-.22,0]);add(g,Cy(.1,.09,.46,12),M.gold,[0,-.64,0]);add(g,Bx(.14,.1,.26),M.gold,[0,-.88,.04])}
  add(root,Cy(.24,.27,.55,16),M.redgold,[0,1.3,0]);add(root,Cy(.27,.48,.62,18,true),M.cloth,[0,.75,0]);add(root,Bx(.62,1.25,.03),M.cloth,[0,1.0,-.3]);add(root,Cy(.25,.25,.08,16),M.gold,[0,1.02,0]);
  add(root,SPH,M.gold,[-.3,1.55,0],0,[.14,.1,.16]);add(root,SPH,M.gold,[.3,1.55,0],0,[.14,.1,.16]);
  add(root,Sp(.17),M.skin,[0,1.78,.01]);add(root,SPH,M.hairRed,[0,1.83,-.03],0,[.19,.17,.2]);add(root,Cy(.15,.1,.75,12),M.hairRed,[0,1.45,-.15]);add(root,Cy(.18,.18,.04,16),M.gold,[0,1.86,0]);
  for(const s of [-1,1])add(root,new THREE.ShapeGeometry((()=>{const w=new THREE.Shape();w.moveTo(0,0);w.quadraticCurveTo(.1,.18,.22,.24);w.quadraticCurveTo(.14,.1,.18,.04);w.quadraticCurveTo(.08,.04,0,0);return w})()),M.gold,[s*.17,1.88,0],[0,s>0?0:PI,0]);
  for(const g of [aL,aR]){add(g,Sp(.08),M.gold,[0,0,0]);add(g,Cy(.065,.055,.34,12),M.skin,[0,-.2,0]);add(g,Cy(.07,.07,.2,12),M.redgold,[0,-.45,0]);add(g,Sp(.05),M.skin,[0,-.58,0])}
  const dg=buildParts(daggerParts(1),{blade:bladeMat(1,0,0xc8ccd2),gold:M.gold,redgold:M.redgold,ruby:M.ruby});dg.position.set(0,-.6,.06);aR.add(dg)}
 return{root,lL,lR,aL,aR,anim(mv,t,sh){const s=Math.sin(t*8)*.55*mv;lL.rotation.x=s;lR.rotation.x=-s;aL.rotation.x=-s*.7;aR.rotation.x=sh>0?-1.3*sh:s*.7}}}

// ---------- your art: first-person shooting shots and character turnaround sheets
const FPSET={barbarian:(t,p)=>({idle:t>=5?(p.cd1>0?'barb_skull':'barb_skull_smoke'):t>=3?'barb_rune':'barb_hold_iron',fire:t>=5?'barb_skull_ghost':t>=3?'barb_rune_ghost':'barb_throw',at:.25,filter:''}),
 elf:(t,p)=>p&&p.xbow?{idle:G&&G.time-(p.spcAt||-9)<.5?'elf_xb_glim':'elf_xb_load',fire:'elf_xb_fire',at:.6,fire2:'elf_xb_empty',at2:.15,filter:'',wide:1.79}:{idle:t>=3?'elf_draw_magic':'elf_draw',fire:t>=3?'elf_release_magic':'elf_release',at:.55,filter:''},
 valkyrie:t=>({idle:t>=5?'valk_hold_spirit':t>=3?'valk_hold_glow':'valk_hold',fire:t>=3?'valk_empty':'valk_throw',at:.6,fire2:'valk_empty',at2:.12,filter:''}),
 wizard:t=>({idle:t>=3?'wiz_L_glow':'wiz_L_idle',fire:'wiz_L_glow',at:.3,filter:'',staff:t>=3?'wiz_S_glow':'wiz_S_idle',staffFire:'wiz_S_glow'})};
const FPL={elf:{h:1,dy:0},barbarian:{h:1.04,dy:.3,dx:.2,vdx:.05},valkyrie:{h:.76,dy:.17},wizard:{h:1,dy:0}};
let FP_OK=true;{let left=0;for(const n of ['barb_hold_iron','barb_rune','barb_rune_ghost','barb_skull','barb_skull_smoke','barb_skull_ghost','valk_empty','vr_hand_r','vr_staff_l','vr_sleeve_r','vr_sleeve_l','wiz_L_idle','wiz_L_glow','wiz_S_idle','wiz_S_glow','barb_hold','barb_hold_skull','barb_throw','barb_throw_skull','elf_draw','elf_draw_magic','elf_release','elf_release_magic','valk_hold','valk_hold_glow','valk_hold_spirit','valk_throw','wiz_idle','wiz_glow','elf_xb_load','elf_xb_glim','elf_xb_fire','elf_xb_empty','barb_hx_l','barb_hx_r']){const im=new Image();left++;im.onerror=()=>{FP_OK=false};im.src=V('fp/'+n+'.webp')}}
function fpTick(){for(const p of humans()){const e=p.el;if(!e||!e.fp)continue;const vr=renderer.xr.isPresenting&&p.i===0;const gf=gatFP(p,vr),show=FP_OK&&p.alive&&!vr&&!gf;xbFP(p,true);e.fpw.style.display=show?'':'none';if(!show)continue;
 if(e.hxL){const on=!!p.haxe;e.fp.style.display=on?'none':'';e.hxL.style.display=e.hxR.style.display=on?'':'none';
  if(on){// each hand: its Heavenly Axe, or the open empty hand while that axe is flying (and during the Whirlwind)
   const ph=e.root.clientHeight||innerHeight,pw=e.root.clientWidth||innerWidth,h=Math.min(ph*.7,pw*.6/.6),w=h*.6,glow=p.tier>=3&&!SAFE.on?'drop-shadow(0 0 14px rgba(255,230,150,.75))':'none',wh=p.heliT>0;
   const gap=w*.76,lx=Math.max(-w*.1,pw/2-gap/2-w*.99),low=ph>pw*1.15?h*.42:0,bob=Math.sin(p.bob)*7+low,sw=-Math.sin(p.anim2*PI)*8;
   for(const [im,side] of [[e.hxL,'L'],[e.hxR,'R']]){const out=wh||(side==='R'?p.outR:p.outL),an=side==='R'?p.anim:(p.animL||0),thr=an>.55?Math.sin((1-an)/.45*PI):0,src=V(out?(side==='R'?'fp/barb_open_fr.webp':'fp/barb_open_fl.webp'):(side==='R'?'fp/barb_hx_r.webp':'fp/barb_hx_l.webp'));
    if(im.dataset.s!==src){im.src=src;im.dataset.s=src}const hh=out?h*.85:h,sg=side==='L'?1:-1;im.style.height=hh.toFixed(0)+'px';im.style.filter=out?'none':glow;
    im.style.left=side==='L'?lx.toFixed(0)+'px':'auto';im.style.right=side==='R'?lx.toFixed(0)+'px':'auto';
    im.style.transform=`translate(${(-p.sway*60).toFixed(1)}px,${(bob+thr*h*.25).toFixed(1)}px) rotate(${(sg*thr*12+sw).toFixed(1)}deg)`}continue}}
 const S=FPSET[p.hero](p.tier,p),firing=p.anim>S.at,src='fp/'+(firing?S.fire:S.fire2&&p.anim>S.at2?S.fire2:S.idle)+'.webp';if(e.fpSrc!==src){e.fpSrc=src;e.fp.src=V(src)}
 const kick=firing?18:p.anim*10,swing=p.hero==='wizard'?-Math.sin(p.anim2*PI)*12:p.hero==='barbarian'?-Math.sin(p.anim2*PI)*8:0,glow=p.hero==='wizard'&&firing&&!SAFE.on?' brightness(1.35)':'';
 const L=FPL[p.hero],ph=e.root.clientHeight||innerHeight,pw=e.root.clientWidth||innerWidth,wz=e.wzb;if(!wz)e.fp.style.height=S.wide?Math.min(ph*.74,pw*1.25/S.wide).toFixed(0)+'px':(L.h*100)+'%';e.fp.classList.toggle('wide',!!S.wide);
 e.fp.style.filter=(S.filter+glow).trim()||'none';(wz||e.fp).style.transform=`translate(${((L.dx||0)*pw-p.sway*60).toFixed(1)}px,${(L.dy*ph+Math.sin(p.bob)*7+kick*(wz?.4:1)).toFixed(1)}px) rotate(${(wz?0:swing).toFixed(1)}deg)`;
 if(wz&&e.fp2){const now=performance.now();
  e.hl=(e.hl||0)+((p.anim>.05?1:0)-(e.hl||0))*(p.anim>.05?.45:.12);const hd=1-e.hl;
  e.fp.style.transformOrigin='94% 100%';e.fp.style.transform=`translate(3%,${(hd*46).toFixed(1)}%) rotate(${(hd*16).toFixed(1)}deg)`;
  const heal=now-(p.healAt||-1e9),sw=now-(p.staffAt||-1e9),upH=heal<1000?Math.min(1,heal/160,(1000-heal)/260):0,upS=sw<520?Math.min(1,sw/90,(520-sw)/200):0,up=clamp(Math.max(upH,upS),0,1),d=1-up*up*(3-2*up);
  const s2='fp/'+(firing?S.staffFire:S.staff)+'.webp';if(e.fp2Src!==s2){e.fp2Src=s2;e.fp2.src=V(s2)}
  e.fp2.style.display=d>.98?'none':'';e.fp2.style.filter=glow?glow.trim():'none';e.fp2.style.transform=`translate(-8%,${(d*88).toFixed(1)}%) rotate(${(-(d*16)+(upS>0&&upH===0?sw/520*10:0)).toFixed(1)}deg)`}}}

const SPR={barbarian:{f:'barbarian',h:2.35},elf:{f:'elf',h:2.25},wizard:{f:'wizard',h:2.45},valkyrie:{f:'valkyrie',h:2.3,atk:'valkyrie_throw',xs:{aim:{f:'valkyrie_aim'},open:{f:'valkyrie_open'},run:{f:'valkyrie_run',fw:640,fh:640},runF:{f:'valkyrie_runf',fw:384,n:6,cols:1},kneel:{f:'valkyrie_kneel',fw:512,n:4},spec:{f:'valkyrie_spec',fw:640,fh:640,n:2},die:{f:'valkyrie_die',fw:768,n:3}}}};
const SPRTEX={},texLoader=new THREE.TextureLoader();{const _ld=texLoader.load.bind(texLoader);texLoader.load=(u,...a)=>_ld(V(u),...a)}
function sprTex(name,cb){let e=SPRTEX[name];if(!e){e=SPRTEX[name]={tex:null,cbs:[]};try{texLoader.load('sprites/'+name+'.webp',t=>{t.encoding=THREE.sRGBEncoding;e.tex=t;for(const f of e.cbs)f(t);e.cbs=[]},undefined,()=>{e.cbs=[]})}catch(x){}}if(e.tex)cb(e.tex);else e.cbs.push(cb)}
function cloneStrip(t,cols,n){const c=t.clone();c.needsUpdate=true;c.repeat.set(1/(cols||8),1/(n||1));c.wrapT=THREE.ClampToEdgeWrapping;c.wrapS=THREE.ClampToEdgeWrapping;return c}
function addBillboard(b,hk){const S=SPR[hk],geo=new THREE.PlaneGeometry(S.h/2,S.h);geo.translate(0,S.h/2,0);
 const mk=()=>new THREE.MeshLambertMaterial({alphaTest:.45,side:THREE.DoubleSide});const m=new THREE.Mesh(geo,mk());m.visible=false;m.frustumCulled=false;b.root.add(m);b.bb=m;b.bbMat=m.material;
 sprTex(S.f,t=>{b.bbMat.map=cloneStrip(t);b.bbMat.needsUpdate=true;m.visible=true;b.model.visible=false});
 if(S.atk){b.bbAtkMat=mk();sprTex(S.atk,t=>{b.bbAtkMat.map=cloneStrip(t);b.bbAtkMat.needsUpdate=true;b.atkReady=true})}
 // extra poses (some drawn wider or taller than the standing frames, e.g. her cape streaming out as she runs)
 b.xs={};for(const k in S.xs||{}){const X=S.xs[k],w=S.h*(X.fw||256)/512,h=S.h*(X.fh||512)/512,g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const xm=new THREE.Mesh(g,mk());xm.visible=false;xm.frustumCulled=false;m.add(xm);b.xs[k]={m:xm,ok:false,n:X.n||1,cols:X.cols||8};sprTex(X.f,t=>{xm.material.map=cloneStrip(t,X.cols,X.n);xm.material.needsUpdate=true;b.xs[k].ok=true})}}
const _cp=new THREE.Vector3();
function faceBills(cam){if(G&&G.pools)for(const pl of G.pools){cam.getWorldPosition(_cp);const a=Math.atan2(_cp.x-pl.x,_cp.z-pl.z);pl.angel.rotation.y+=angD(a-pl.angel.rotation.y)*.04;if(pl.halo)pl.halo.rotation.y=angD(a-pl.angel.rotation.y);if(pl.bub)pl.bub.rotation.y=a}
cam.getWorldPosition(_cp);for(const p of players){const b=p.body;if(!b.bb||!b.bb.visible)continue;const dx=_cp.x-p.x,dz=_cp.z-p.z,L=Math.hypot(dx,dz)||1;b.bb.rotation.y=Math.atan2(dx,dz);
 const ux=dx/L,uz=dz/L,fx=-Math.sin(p.yaw),fz=-Math.cos(p.yaw),th=Math.atan2(fx*uz-fz*ux,fx*ux+fz*uz),idx=((Math.round(th/(PI/4)))%8+8)%8;
 // pose: wind-up, then the knife forward, then her open hand; running with her cape out; otherwise standing
 const X=b.xs||{},ok=k=>X[k]&&X[k].ok,now=G.time,dt=clamp(now-(b._t||now),0,.1);b._t=now;let fr=0;
 if(b._hp!==undefined&&p.hp<b._hp-.5&&p.alive&&now-(b.hitAt||-9)>1.4)b.hitAt=now;b._hp=p.hp;
 if(p.anim>(b._an||0)+.3){b.thrN=now-(b.lastThr||-9)<1.1?(b.thrN||0)+1:1;b.lastThr=now}b._an=p.anim;
 b.kn=clamp((b.kn||0)+(p.moving<.2&&b.thrN>=2&&now-b.lastThr<1.1?1.8:-3)*dt,0,1);if(p.moving>.3)b.kn=0;
 const fr3=idx===0||idx===1||idx===7,dT=now-(p.deadAt||-99),sT=now-(p.spcAt||-99);
 let pick;
 if(!p.alive&&ok('die')&&dT<5){pick='die';fr=dT<.35?0:dT<.8?1:2}
 else if(sT<.9&&ok('spec')){pick='spec';fr=sT<.42?0:1}
 else if(now-(b.hitAt||-9)<.3&&fr3&&ok('die')){pick='die';fr=0}
 else if(b.kn>.04&&ok('kneel')){pick='kneel';fr=b.kn>=1?(p.anim>.5?2:3):Math.min(3,Math.floor(b.kn*4))}
 else pick=p.anim>.66&&b.atkReady?'atk':p.anim>.33&&ok('aim')?'aim':p.anim>.05&&ok('open')?'open':p.anim>.2&&b.atkReady?'atk':p.moving>.5&&idx===0&&ok('runF')?'runF':p.moving>.5&&ok('run')?'run':'idle';
 if(pick==='runF')fr=Math.floor(now*11+p.i*2)%6;b.vk={pick,fr,col:idx};
 if(!p.alive&&dT>=5&&b.root.visible)b.root.visible=false;
 const mat=pick==='atk'?b.bbAtkMat:b.bbMat;if(b.bb.material!==mat)b.bb.material=mat;mat.visible=pick==='atk'||pick==='idle';if(mat.map)mat.map.offset.x=idx/8;
 for(const k in X){const on=k===pick,E=X[k];E.m.visible=on;if(on&&E.m.material.map){const M=E.m.material.map;M.offset.x=(E.cols===1?0:idx)/E.cols;M.offset.y=1-(fr+1)/E.n}}}}

// ---------- your monster sheets, drawn as camera-facing sprites (front, 3/4 and side views)
const MSPR={ghost:{h:2.6,f:1},grunt:{h:2.55},demon:{h:3.0,f:1},lobber:{h:1.9,f:1},sorcerer:{h:2.75},death:{h:3.15,f:1},gargoyle:{h:2.85,f:1},naga:{h:2.6},eel:{h:1.2,w:2.4},drowned:{h:2.6},drownbrute:{h:2.75},knife:{h:.62,p:1},knife5:{h:.7,p:1},spiderling:{h:2.4},gremlin:{h:1.85,src:'grunt'}};
const BBV=`attribute float iYaw;attribute vec3 iTint;varying vec2 vUv;varying vec3 vTint;
#include <fog_pars_vertex>
void main(){vec3 c=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz;vec3 to=cameraPosition-c;to.y=0.;vec3 u=to/max(length(to),.001);vec3 r=vec3(u.z,0.,-u.x);
 float th=atan(sin(iYaw)*u.z-cos(iYaw)*u.x,sin(iYaw)*u.x+cos(iYaw)*u.z);float k=mod(floor(th/0.7853982+0.5)+8.,8.);
 float fr=0.;if(k>.5&&k<1.5)fr=1.;else if(k>1.5&&k<3.5)fr=2.;else if(k>4.5&&k<6.5)fr=3.;else if(k>6.5)fr=4.;
 vUv=vec2((uv.x+fr)/8.,uv.y);vTint=iTint;vec3 wp=c+r*position.x+vec3(0.,position.y,0.);
 vec4 mvPosition=viewMatrix*vec4(wp,1.);gl_Position=projectionMatrix*mvPosition;
 #include <fog_vertex>
}`;
const BBF=`uniform sampler2D map;varying vec2 vUv;varying vec3 vTint;
#include <fog_pars_fragment>
void main(){vec4 t=texture2D(map,vUv);if(t.a<.35)discard;gl_FragColor=vec4(t.rgb*vTint,1.);
#include <fog_fragment>
}`;
const MPOOL={};
for(const [type,S] of Object.entries(MSPR)){const geo=new THREE.PlaneGeometry(S.w||S.h/2,S.h);geo.translate(0,S.h/2,0);const max=type==='death'?20:S.p?300:420;
 const mat=new THREE.ShaderMaterial({uniforms:THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{map:{value:null}}]),vertexShader:BBV,fragmentShader:BBF,fog:true,side:THREE.DoubleSide});
 const m=new THREE.InstancedMesh(geo,mat,max);m.frustumCulled=false;m.count=0;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
 const yaw=new THREE.InstancedBufferAttribute(new Float32Array(max),1),tint=new THREE.InstancedBufferAttribute(new Float32Array(max*3),3);yaw.setUsage(THREE.DynamicDrawUsage);tint.setUsage(THREE.DynamicDrawUsage);geo.setAttribute('iYaw',yaw);geo.setAttribute('iTint',tint);
 const P={m,yaw,tint,max,n:0,ok:false};MPOOL[type]=P;scene.add(m);
 try{texLoader.load('sprites/m_'+(S.src||type)+'.webp',t=>{mat.uniforms.map.value=t;P.ok=true},undefined,()=>{})}catch(x){}}

// ---------- players
function makePlayer(hk,ctrl,i){
 const H=HEROES[hk],ai=ctrl==='ai',net=ctrl==='net',puppet=ctrl==='puppet',local=!ai&&!net&&!puppet,dolly=new THREE.Group(),cam=new THREE.PerspectiveCamera(75,1,.05,80);cam.position.y=H.eye;dolly.add(cam);scene.add(dolly);
 for(let j=0;j<4;j++)if(j!==i)cam.layers.enable(10+j);cam.layers.enable(20+i);
 const vm=viewModel(hk);cam.add(vm.root);setLayer(vm.root,20+i);
 const inner=makeBody(hk),body={root:new THREE.Group(),model:inner.root,anim:inner.anim};body.root.add(inner.root);addBillboard(body,hk);scene.add(body.root);setLayer(body.root,renderer.xr.isPresenting&&i!==0?0:10+i);
 const light=new THREE.PointLight(H.torch,local?1.15:.7,local?22:14,1.7);light.shadow.mapSize.set(512,512);light.shadow.camera.near=.4;light.shadow.camera.far=24;light.shadow.bias=-.004;light.shadow.normalBias=.03;scene.add(light);
 let bubble=null;if(hk==='wizard'){bubble=new THREE.Group();bubble.add(new THREE.Mesh(Sp(3.6,32,20),ADD({color:0x6fa8ff,opacity:.06,side:THREE.DoubleSide})));const ring=new THREE.Mesh(new THREE.RingGeometry(3.45,3.6,64),ADD({color:0x9fd8ff,opacity:.45,side:THREE.DoubleSide}));ring.rotation.x=-PI/2;ring.position.y=.05;bubble.add(ring);scene.add(bubble)}
 return{netId:'h'+i,i,hero:hk,H,ctrl,ai,net,puppet,local,nc:{a1:0,a2:0,pt:0,ea:0,sk:0},x:0,z:0,yaw:0,pitch:0,hp:H.hp,max:0,smax:0,shield:0,mana:100,alive:true,keys:0,potions:1,pouch:0,score:0,kills:0,power:0,tier:1,cool:0,cd1:0,cd2:0,dash:0,dx:0,dz:0,mvx:0,mvz:-1,lastHit:-9,buff:null,buffT:0,anim:0,anim2:0,draw:1,shake:0,bob:0,sway:0,moving:0,prev:[],nextWarn:0,nextDie:0,hurt:0,msgT:0,tgold:0,dolly,cam,vm,body,light,bubble};
}
function applyQuality(){const vr=renderer.xr.isPresenting;for(const p of players)p.light.castShadow=quality==='high'&&!vr&&p.local;if(!vr){const n=Math.max(1,humans().length);renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,COARSE?1:quality==='high'?(n>2?1.1:1.5):1));renderer.setSize(innerWidth,innerHeight)}if(G)assignLights()}
function teardown(){if(G&&G.lg){scene.remove(G.lg);G.lg=null}for(const p of players){scene.remove(p.dolly);scene.remove(p.body.root);scene.remove(p.light);if(p.bubble)scene.remove(p.bubble)}players=[];$('#hud').innerHTML='';$('#timer').hidden=true}
function tierOf(pw){let t=1;for(let k=0;k<TIERP.length;k++)if(pw>=TIERP[k])t=k+1;return t}
function gainPower(p,n){if(!p)return;p.power+=n;const t=tierOf(p.power);if(t>p.tier){p.tier=t;p.vm.setTier(t);pmsg(p,'Upgraded: '+p.H.tiers[t-1]+'!');sfx('up');burst(p.x,1.2,p.z,p.H.glow[t-1]||0xffd070,24,4);if(!p.ai&&t>=4)say(p.H.name+' grows stronger!')}}
function pmsg(p,t){if(!p.el)return;p.el.msg.textContent=t;p.el.msg.style.opacity=1;p.msgT=2.4}
// a buzz in one hand only (VR); on a gamepad the whole pad buzzes
// Kneel (or bow your head low) at the angel's feet for 15 seconds in VR and she blesses you: gold dust falls round you and you can fly
// anywhere over the Glen (hold Dash to rise, let go to float down) until you go down the hole. Trees stay the edge; the sky stops at 40 m
const KNEEL_T=15,GFLY_TOP=40,_kf=new THREE.Vector3();
function kneelTick(p,dt){const A=G&&G.angel;if(!A||!G.glen||!renderer.xr.isPresenting||p.gfly||!p.alive||!p.cam){p._kn=0;return}
 const near=Math.hypot(p.x-A.x,p.z-A.z)<3.4;_kf.set(0,0,-1).applyQuaternion(p.cam.quaternion);
 const low=p.cam.position.y<(p._eyeRef||1.6)*.74,bow=_kf.y<-.8,kneel=near&&(low||bow);
 if(kneel){p._kn=(p._kn||0)+dt;p._knOff=0;if(p._kn>.6&&!p._knSaid){p._knSaid=1;pmsg(p,'The angel sees you kneeling… stay a while')}
  if(Math.random()<dt*(2+p._kn*.8))spark(p.x+rf(-1,1),(p.flyH||0)+rf(.3,1.8),p.z+rf(-1,1),0xffe7a0,.3);
  if(p._kn>=KNEEL_T){p._kn=0;p._knSaid=0;if(G.net==='client')NET.cnt.bl=(NET.cnt.bl|0)+1;else angelFlight(p)}}
 else if(p._kn>0){p._knOff=(p._knOff||0)+dt;if(p._knOff>1.2){p._kn=0;p._knSaid=0}}}
function angelFlight(p){if(p.gfly||!G.glen)return;p.gfly=true;p.gAlt=0;p.gDust=5;sfx('heal');sfx('up');burst(p.x,2.6,p.z,0xffe080,40,4);
 if(p.local&&!p.ai){pmsg(p,'Blessed! You can fly: hold Dash to rise, let go to float down');rumble(p,300,.8)}}
function rumbleHand(p,hand,ms,s,vrOnly){if(p&&p.i===0&&!p.ai&&!p.net&&!p.puppet&&renderer.xr.isPresenting){try{const ss=renderer.xr.getSession();if(ss)for(const src of ss.inputSources){if(src.handedness!==hand)continue;const h=src.gamepad&&src.gamepad.hapticActuators&&src.gamepad.hapticActuators[0];if(h&&h.pulse)h.pulse(Math.min(1,s),ms)}}catch(e){}return}if(!vrOnly)rumble(p,ms,s)}
function rumble(p,ms,s){if(p&&p.i===0&&!p.ai&&!p.net&&!p.puppet&&renderer.xr.isPresenting){try{const ss=renderer.xr.getSession();if(ss)for(const src of ss.inputSources){const h=src.gamepad&&src.gamepad.hapticActuators&&src.gamepad.hapticActuators[0];if(h&&h.pulse)h.pulse(Math.min(1,s),ms)}}catch(e){}return}
 if(!p.ctrl||!p.ctrl.startsWith('gp'))return;try{const gp=navigator.getGamepads()[+p.ctrl[2]];if(gp&&gp.vibrationActuator){const r=gp.vibrationActuator.playEffect('dual-rumble',{duration:ms,strongMagnitude:s,weakMagnitude:s*.6});if(r&&r.catch)r.catch(()=>{})}}catch(e){}}

// ---------- input
const keys={},pressed=new Set(),mouse={dx:0,dy:0,l:false,rp:false,mp:false};
const running=()=>G&&!G.demo&&!G.over;
addEventListener('keydown',e=>{keys[e.code]=true;if(!e.repeat)pressed.add(e.code);if(running()&&['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();if(running()&&(e.code==='Enter'||(e.code==='Escape'&&!document.pointerLockElement))){e.preventDefault();if(!e.repeat)setPause(!G.paused)}});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;mouse.l=false});
const cv=renderer.domElement;
cv.addEventListener('mousedown',e=>{if(e.button===0)mouse.l=true;if(e.button===2){mouse.rp=true;mouse.r=true}if(e.button===1){mouse.mp=true;e.preventDefault()}});
addEventListener('mouseup',e=>{if(e.button===0)mouse.l=false;if(e.button===2)mouse.r=false});
cv.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('mousemove',e=>{if(document.pointerLockElement===cv){mouse.dx+=e.movementX;mouse.dy+=e.movementY}});
function lockPointer(){try{const r=cv.requestPointerLock();if(r&&r.catch)r.catch(()=>{})}catch(e){}}
cv.addEventListener('click',()=>{if(running()&&!G.paused&&players[0]&&players[0].ctrl==='km'&&!renderer.xr.isPresenting&&document.pointerLockElement!==cv)lockPointer()});
let wasLocked=false;
document.addEventListener('pointerlockchange',()=>{const l=document.pointerLockElement===cv;if(!l&&wasLocked&&running()&&!G.paused)setPause(true);wasLocked=l});
const dz=v=>Math.abs(v)<.18?0:v;
// VR: a hard, fast forward swing of an arm (no button) throws that wing's blade
const _ws=new THREE.Vector3();
function wingSwing(p,o,dt){const W=p.wsw||(p.wsw={l:null,r:null});for(const [c,k,sd] of [[XR.left,'l',-1],[XR.right,'r',1]]){if(!c)continue;_ws.copy(c.position);const pv=W[k];W[k]=_ws.clone();if(!pv||dt<=0)continue;
  const vx=(_ws.x-pv.x)/dt,vy=(_ws.y-pv.y)/dt,vz=(_ws.z-pv.z)/dt,sp=Math.hypot(vx,vy,vz);if(sp>3.2&&-vz>2.2){if(sd<0)o.wingL=true;else o.wingR=true}}}
function readInput(p,dt){
 if(p.ai)return aiInput(p,dt);
 const o={mx:0,mz:0,lx:0,ly:0,fire:false,a1:false,a2:false,pot:false,eat:false,dash:false},c=p.ctrl;
 if(p.i===0&&renderer.xr.isPresenting){const s=renderer.xr.getSession();const pr=p.vrPrev||(p.vrPrev={});const now={};
  if(s)for(const src of s.inputSources){const gp=src.gamepad;if(!gp)continue;const ax=gp.axes,sx=ax.length>=4?ax[2]:ax[0]||0,sy=ax.length>=4?ax[3]:ax[1]||0,b=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed);
   if(src.handedness==='left'){o.mx=dz(sx);o.mz=-dz(sy);now.lt=b(0);now.x=b(4);now.y=b(5);now.lg=b(1);now.ls=b(3)}else{now.rs=b(3);if(COMF.turn==='smooth')o.lx=dz(sx)*2.2*dt;else if(Math.abs(sx)>.7){if(!p.snap){o.lx=Math.sign(sx)*(COMF.turn==='snap45'?PI/4:PI/6);p.snap=true}}else p.snap=false;o.fire=b(0);now.g=b(1);now.a=b(4);now.b=b(5)}}
  now.rt=o.fire;if(p.hero==='barbarian'&&p.haxe&&XR.left&&XR.right&&barbStones(p,_v,_v2))surgeVR(p,_v,_v2,dt,o);else surgeOff(p)
  o.a1=now.g&&!pr.g;o.a2=(p.hero==='barbarian'&&valkDual(p))?(now.rs&&!pr.rs):(now.lt&&!pr.lt);if(handSwap(p)){o.fire=!!now.lt;o.a2=now.rt&&!pr.rt}if(p.hero==='wizard'&&!p.holy&&!p.gat){o.fire=!!(wizSwap(p)?now.rt:now.lt);o.a2=false}if(valkDual(p)){o.fire2=!!now.lt;o.dual=true}if(p.hero==='valkyrie'&&p.flyH>.1&&hasU(p,32))wingSwing(p,o,dt);o.dash=now.a&&!pr.a;o.dashHold=!!now.a;o.pot=(now.b&&!pr.b)||(now.x&&!pr.x);o.eat=now.lg&&!pr.lg;o.talk=!!now.y;o.hold=!!now.g;o.ang=(now.ls&&!pr.ls)||(now.rs&&!pr.rs);if(CAL.on){calTick(p,now,dt);o.fire=o.fire2=o.a1=o.a2=o.dash=o.pot=o.eat=o.shock=false}else calWatch(p,now,dt);p.vrPrev=now;return o}
 if(c==='km'){o.mz=(keys.KeyW?1:0)-(keys.KeyS?1:0);o.mx=(keys.KeyD?1:0)-(keys.KeyA?1:0);
  o.lx=mouse.dx*.0024+((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0))*2.4*dt;o.ly=mouse.dy*.0024+((keys.ArrowDown?1:0)-(keys.ArrowUp?1:0))*1.5*dt;
  o.fire=mouse.l||!!keys.ControlLeft;o.a1=pressed.has('Space')||mouse.rp;o.a2=pressed.has('KeyF')||pressed.has('KeyQ')||mouse.mp;o.pot=pressed.has('KeyR');o.eat=pressed.has('KeyE');o.dash=pressed.has('ShiftLeft')||pressed.has('ShiftRight');o.dashHold=!!(keys.ShiftLeft||keys.ShiftRight);o.ang=pressed.has('KeyT');o.wingL=pressed.has('KeyZ');o.wingR=pressed.has('KeyC');o.talk=!!keys.KeyV;o.hold=!!keys.Space||!!mouse.r}
 else if(c==='touch'){o.mx=TOUCH.mx;o.mz=-TOUCH.my;o.lx=TOUCH.dx*.006;o.ly=TOUCH.dy*.004;o.fire=TOUCH.fire;o.a1=!!TOUCH.e.a1;o.a2=!!TOUCH.e.a2;o.pot=!!TOUCH.e.pot;o.eat=!!TOUCH.e.eat;o.dash=!!TOUCH.e.dash;o.dashHold=!!TOUCH.h.dash;o.ang=!!TOUCH.e.ang;if(TOUCH.e.wing){const c=p.wbCd||[0,0];if(c[0]<=c[1])o.wingL=true;else o.wingR=true}o.talk=!!TOUCH.talk;o.hold=!!TOUCH.h.a1}
 else if(c==='k2'){o.mz=(keys.KeyI?1:0)-(keys.KeyK?1:0);o.mx=(keys.KeyO?1:0)-(keys.KeyU?1:0);o.lx=((keys.KeyL?1:0)-(keys.KeyJ?1:0))*2.4*dt;o.fire=!!keys.KeyN;o.a1=pressed.has('KeyM');o.a2=pressed.has('KeyB');o.pot=pressed.has('KeyH');o.eat=pressed.has('KeyY');o.dash=pressed.has('KeyP');o.dashHold=!!keys.KeyP;o.hold=!!keys.KeyM}
 else if(c&&c.startsWith('gp')){const pads=navigator.getGamepads?navigator.getGamepads():[];const gp=pads[+c[2]];if(gp){const b=i=>!!(gp.buttons[i]&&(gp.buttons[i].pressed||gp.buttons[i].value>.5)),ax=gp.axes;
  // standard mapping (PS4 / DualShock 4): 0 Cross, 1 Circle, 2 Square, 3 Triangle, 4 L1, 5 R1, 6 L2, 7 R2, 9 Options
  o.mx=dz(ax[0]||0);o.mz=-dz(ax[1]||0);o.lx=dz(ax[2]||0)*2.8*dt;o.ly=dz(ax[3]||0)*1.8*dt;o.fire=b(7)||b(5);const bx=p.hero==='barbarian'&&p.haxe,ex=p.hero==='elf'&&p.xbow,wz=p.hero==='wizard';if(bx){o.fire=b(5);o.fire2=b(4);o.dual=true}if(ex)o.fire=b(5);if(wz)o.fire=b(7);if(p.hero==='valkyrie'&&p.holy)o.fire2=b(4);
  // every hero dashes on Square (the Wizard blinks). The second power: Wizard R1 or L1 (staff swing / Seeker), dual-axe Barbarian and crossbow Elf R2
  const wz0=wz&&!p.holy&&!p.gat;if(wz0)o.fire=false;const st=[b(0)||b(6),bx||ex?b(7):wz0?b(4):wz?b(5)||b(4):false,b(3),b(1),b(2)];o.a1=st[0]&&!p.prev[0];o.a2=st[1]&&!p.prev[1];o.pot=st[2]&&!p.prev[2];o.eat=st[3]&&!p.prev[3];o.dash=st[4]&&!p.prev[4];o.dashHold=!!st[4];o.talk=b(8);o.hold=st[0];o.ang=b(12)&&!p.prevU;p.prevU=b(12);o.wingL=b(10)&&!p.prevL3;o.wingR=b(11)&&!p.prevR3;p.prevL3=b(10);p.prevR3=b(11);p.prev=st}}
 return o;
}
let padStart=[];
function pollPads(){const pads=navigator.getGamepads?navigator.getGamepads():[];let n=0,names=[];for(let i=0;i<pads.length;i++){const gp=pads[i];if(!gp)continue;n++;names.push(/054c|dualshock|wireless controller|playstation/i.test(gp.id)?'PS4':'gamepad');const s=!!(gp.buttons[9]&&gp.buttons[9].pressed);if(s&&!padStart[i]&&running())setPause(!G.paused);padStart[i]=s;
  // using a controller on a phone hides the touch buttons; touching the screen brings them back
  if(!renderer.xr.isPresenting&&slots[0].ctrl!=='gp'+i&&(gp.buttons.some(b=>b&&b.pressed)||gp.axes.some(a=>Math.abs(a)>.5)))autoCtrl('gp'+i)}
 if(n!==pollPads.n){pollPads.n=n;$('#padNote').textContent=n?`${n} controller${n>1?'s':''} ready (${names.join(', ')})`:'No controllers found yet: press a button on one to wake it.'}}

// ---------- computer allies
// allies fan out behind the hero they follow: back-left, back-right, then straight back, and fight from there
function allySlot(p,lead){const al=players.filter(q=>q.ai&&q.alive),k=Math.max(0,al.indexOf(p)),ang=[-.85,.85,0][k%3],r=k<3?3.4:5;
 const bx=Math.sin(lead.yaw),bz=Math.cos(lead.yaw),c=Math.cos(ang),s=Math.sin(ang),x=lead.x+(bx*c-bz*s)*r,z=lead.z+(bx*s+bz*c)*r;
 if(!blockedAt(x,z,.6))return[x,z];const x2=lead.x+bx*2.2,z2=lead.z+bz*2.2;return blockedAt(x2,z2,.6)?null:[x2,z2]}
// heroes keep a little personal space and never stand inside each other
function heroSpace(){const L=players.filter(q=>q.alive);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz),m=a.H.rad+b.H.rad+.35;if(d>=m)continue;
  const ma=!a.net&&!a.puppet,mb=!b.net&&!b.puppet;if(!ma&&!mb)continue;const ux=d>1e-4?dx/d:1,uz=d>1e-4?dz/d:0,o=m-d,ka=ma?(mb?.5:1):0,kb=mb?(ma?.5:1):0;
  a.x-=ux*o*ka;a.z-=uz*o*ka;b.x+=ux*o*kb;b.z+=uz*o*kb;if(ka)collide(a,a.H.rad);if(kb)collide(b,b.H.rad)}}
function aiInput(p,dt){const o={mx:0,mz:0,lx:0,ly:0,fire:false,a1:false,a2:false,pot:false,eat:false};
 const hs=players.filter(q=>!q.ai&&q.alive);let lead=null,ld=1e9;for(const q of hs){const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<ld){ld=d;lead=q}}
 const cand=[];let death=null,dd=1e9;
 for(const e of G.enemies){if(e.dead||e.hidden)continue;const d=Math.hypot(e.x-p.x,e.z-p.z);if(EDEF[e.type].death){if(d<dd){dd=d;death=e}continue}if(d<17)cand.push([d,e])}
 cand.sort((a,b)=>a[0]-b[0]);let tgt=null,td=1e9;for(let k=0;k<cand.length&&k<6;k++){if(los(p.x,p.z,cand[k][1].x,cand[k][1].z)){tgt=cand[k][1];td=cand[k][0];break}}
 if(!tgt)for(const g of G.gens){const d=Math.hypot(g.x-p.x,g.z-p.z);if(d<15&&d<td&&los(p.x,p.z,g.x,g.z)){tgt=g;td=d}}
 let wx=0,wz=0;
 if(death&&dd<6){wx=p.x-death.x;wz=p.z-death.z;if(dd<2.5&&p.potions>0)o.pot=true}
 // treasure rooms: computer allies head off the other way and only grab what's far from the people playing
 else if(G.treasure&&lead){const hs=humans().filter(q=>q.alive),hd=(x,z)=>hs.reduce((m,q)=>Math.min(m,Math.hypot(q.x-x,q.z-z)),1e9);let it=null,idd=8;
  for(const i of G.items){if(i.gone)continue;const d=Math.hypot(i.x-p.x,i.z-p.z);if(d<idd&&hd(i.x,i.z)>7){idd=d;it=i}}
  if(it){wx=it.x-p.x;wz=it.z-p.z}else{const W=G.W,ti=Math.floor(p.x/T),tj=Math.floor(p.z/T),d0=(ti>=0&&tj>=0&&ti<W&&tj<G.H)?G.hdist[tj*W+ti]:0;let best=d0,bi=-1,bj=-1;
   for(const [a2,b2] of N8){const ni=ti+a2,nj=tj+b2;if(blk(ni,nj))continue;if(a2&&b2&&(blk(ti+a2,tj)||blk(ti,tj+b2)))continue;const v=G.hdist[nj*W+ni];if(v<65535&&v>best){best=v;bi=ni;bj=nj}}
   if(bi>=0){wx=bi*T+T/2-p.x;wz=bj*T+T/2-p.z;p.roam=null}else{if(!p.roam||G.time>p.roam.t){const an=Math.random()*TAU;p.roam={x:Math.sin(an),z:Math.cos(an),t:G.time+1.5}}if(hd(p.x,p.z)>6){wx=p.roam.x;wz=p.roam.z}}}}
 else if(lead&&ld>8){const W=G.W,ti=Math.floor(p.x/T),tj=Math.floor(p.z/T),d0=(ti>=0&&tj>=0&&ti<W&&tj<G.H)?G.hdist[tj*W+ti]:65535;let tx=lead.x,tz=lead.z;
  if(d0>1&&d0<65535){let best=d0,bi=-1,bj=-1;for(const [a,b] of N8){const ni=ti+a,nj=tj+b;if(blk(ni,nj))continue;if(a&&b&&(blk(ti+a,tj)||blk(ti,tj+b)))continue;const v=G.hdist[nj*W+ni];if(v<best){best=v;bi=ni;bj=nj}}if(bi>=0){tx=bi*T+T/2;tz=bj*T+T/2}}
  wx=tx-p.x;wz=tz-p.z}
 else{let it=null,idd=7;for(const i of G.items){if(i.gone)continue;if(i.type==='food'&&p.hp>p.max*.6&&p.pouch>=6)continue;const d=Math.hypot(i.x-p.x,i.z-p.z);if(d<idd&&(!lead||Math.hypot(i.x-lead.x,i.z-lead.z)<10)){idd=d;it=i}}
  if(it){wx=it.x-p.x;wz=it.z-p.z}else if(tgt&&td<3.2&&p.hero!=='barbarian'){wx=p.x-tgt.x;wz=p.z-tgt.z}else if(lead){const s=allySlot(p,lead);if(s&&Math.hypot(s[0]-p.x,s[1]-p.z)>.8){wx=s[0]-p.x;wz=s[1]-p.z}else if(!s&&ld>2.5){wx=lead.x-p.x;wz=lead.z-p.z}}}
 const wl=Math.hypot(wx,wz);if(wl>.01){wx/=wl;wz/=wl}
 let want=p.yaw;if(tgt)want=Math.atan2(-(tgt.x-p.x),-(tgt.z-p.z));else if(wl>.01)want=Math.atan2(-wx,-wz);
 const diff=wrapA(want-p.yaw);o.lx=-clamp(diff,-7*dt,7*dt);
 o.fire=!!tgt&&Math.abs(diff)<.3&&!(p.hero==='wizard'&&p.mana<10&&td<3.4);
 let near=0;for(const [d] of cand)if(d<7)near++;
 if(p.hero==='barbarian'&&near>=7)o.a1=true;
 if(p.hero==='elf'&&p.hp<p.max*.4&&cand.length&&cand[0][0]<2.5)o.a1=true;
 if(p.hero==='wizard'){if(p.mana>=25&&players.some(q=>q.alive&&q.hp<q.max*.55&&Math.hypot(q.x-p.x,q.z-p.z)<9))o.a1=true;if(cand.length&&cand[0][0]<3.2)o.a2=true}
 if(p.hero==='valkyrie'&&near>=6)o.a1=true;
 if(p.pouch>0&&p.hp<p.max*.35)o.eat=true;
 const y2=p.yaw-o.lx,fx=-Math.sin(y2),fz=-Math.cos(y2),rx=-fz,rz=fx;o.mz=wx*fx+wz*fz;o.mx=wx*rx+wz*rz;return o}

// ---------- world helpers
function collide(o,r){const i0=Math.floor((o.x-r)/T),i1=Math.floor((o.x+r)/T),j0=Math.floor((o.z-r)/T),j1=Math.floor((o.z+r)/T);
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(!blk(i,j))continue;const nx=clamp(o.x,i*T,i*T+T),nz=clamp(o.z,j*T,j*T+T);let dx=o.x-nx,dz2=o.z-nz;const d2=dx*dx+dz2*dz2;
  if(d2<r*r){if(d2>1e-8){const d=Math.sqrt(d2);o.x+=dx/d*(r-d);o.z+=dz2/d*(r-d)}else{const cx=i*T+T/2,cz=j*T+T/2;dx=o.x-cx;dz2=o.z-cz;if(Math.abs(dx)>Math.abs(dz2))o.x=dx>0?i*T+T+r:i*T-r;else o.z=dz2>0?j*T+T+r:j*T-r}}}}
function bfs(dist,srcs){const W=G.W,H=G.H,g=G.g,q=G.q;dist.fill(65535);let h=0,t=0;
 for(const p of srcs){const i=Math.floor(p.x/T),j=Math.floor(p.z/T),k=j*W+i;if(i>=0&&j>=0&&i<W&&j<H&&dist[k]!==0){dist[k]=0;q[t++]=k}}
 const SL=G.spireLink&&G.spireLink.size?G.spireLink:null;
 while(h<t){const k=q[h++],d=dist[k]+1,i=k%W,j=(k/W)|0;if(SL){const o=SL.get(k);if(o!==undefined&&dist[o]>d){dist[o]=d;q[t++]=o}}if(i>0&&g[k-1]===0&&dist[k-1]>d){dist[k-1]=d;q[t++]=k-1}if(i<W-1&&g[k+1]===0&&dist[k+1]>d){dist[k+1]=d;q[t++]=k+1}if(j>0&&g[k-W]===0&&dist[k-W]>d){dist[k-W]=d;q[t++]=k-W}if(j<H-1&&g[k+W]===0&&dist[k+W]>d){dist[k+W]=d;q[t++]=k+W}}}
function computeFlow(){bfs(G.dist,players.filter(p=>p.alive));bfs(G.hdist,players.filter(p=>!p.ai&&p.alive))}
function buildBuckets(){G.head.fill(-1);const E=G.enemies;for(let k=0;k<E.length&&k<G.nxt.length;k++){const e=E[k];if(e.dead)continue;const i=Math.floor(e.x/T),j=Math.floor(e.z/T);if(i<0||j<0||i>=G.W||j>=G.H)continue;const id=j*G.W+i;G.nxt[k]=G.head[id];G.head[id]=k}}
// ---------- the Elf's Glimmer: an orb at his feet leaves a see-through copy of him for 6 seconds.
// It never moves and can't be hurt; enemies that can see it go for it, and it shoots them with his arrows at his current tier.
// the copy lasts a second longer for each power level; at level 5 with Weapons of Light and True Flight he can have two out
const elfTwo=p=>p.tier>=5&&!!p.holy&&!!p.aim3d;
function glimmer(p,x,z){if(!G.clones)G.clones=[];const mine=G.clones.filter(c=>c.p===p);if(mine.length>=(elfTwo(p)?2:1))G.clones.splice(G.clones.indexOf(mine[0]),1);const f=fwd(p);if(x===undefined){x=p.x+f.x*.9;z=p.z+f.z*.9}
 const life=6.2+(p.tier-1);G.clones.push({glim:1,p,x,z,t:life,max:life,cool:.4,rot:p.yaw,tier:p.tier});p.spcAt=G.time;
 burst(x,.3,z,0x9fffd0,30,4);ring(x,z,2.2,0x9fffd0);sfx('potion');pmsg(p,'Glimmer! Your ghostly copy holds this spot');rumble(p,120,.4)}
function cloneTarget(e){if(!G.clones||!G.clones.length)return null;let best=null,bd=14;
 for(const c of G.clones){const d=Math.hypot(c.x-e.x,c.z-e.z);if(d<bd&&los(e.x,e.z,c.x,c.z)){bd=d;best=c}}
 if(!best)return null;const n=nearest(e);if(n&&n.d<bd*.45&&n.d<2.5)return null;return {p:best,d:bd}}
function cloneTick(dt){if(!G.clones||!G.clones.length)return;
 for(const c of G.clones){c.t-=dt;if((c.cool-=dt)>0)continue;let best=null,bd=24;
  for(const e of G.enemies){if(e.dead||e.hidden||EDEF[e.type].egg)continue;const d=Math.hypot(e.x-c.x,e.z-c.z);if(d<bd&&los(c.x,c.z,e.x,e.z)){bd=d;best=e}}
  if(!best){for(const g of G.gens){const d=Math.hypot(g.x-c.x,g.z-c.z);if(d<bd&&los(c.x,c.z,g.x,g.z)){bd=d;best=g}}}
  if(!best){c.cool=.25;continue}
  const t=c.tier,dx=(best.x-c.x)/bd,dz=(best.z-c.z)/bd,n=[1,1,2,3,5][t-1]||1,P=c.p;c.rot=Math.atan2(-dx,-dz);
  for(let k=0;k<n;k++){const a=(k-(n-1)/2)*.09,cs=Math.cos(a),sn=Math.sin(a),vx=dx*cs-dz*sn,vz=dx*sn+dz*cs;
   G.proj.push({kind:'arrow',x:c.x+vx*.6,y:1.45,z:c.z+vz*.6,vx:vx*46,vz:vz*46,vy:0,owner:P,hit:null,spin:0,tint:P.H.tint[t-1],glow:P.H.glow[t-1],tier:t,speed:46,dmg:1.3+t*.4,pierce:t>=4?1:0,life:.9,r:.5,knock:2,scale:1})}
  c.cool=Math.max(.09,P.H.rate-.012*t)*1.15;sfx('arrow')}
 G.clones=G.clones.filter(c=>c.t>0)}
let GLTEX=null;const GLM=[];
function cloneDraw(){const C=(G&&G.clones)||[];if(!GLTEX&&C.length){GLTEX=texLoader.load('sprites/elf.webp');GLTEX.repeat&&GLTEX.repeat.set(1/8,1)}
 const cam=(players.find(p=>p.local)||players[0]||{}).cam;const cp=new THREE.Vector3();if(cam)cam.getWorldPosition(cp);
 C.forEach((c,i)=>{let m=GLM[i];if(!m){const mat=new THREE.SpriteMaterial({map:GLTEX.clone?GLTEX.clone():GLTEX,color:0xa8ffe0,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false});mat.map.needsUpdate=true;
   m=new THREE.Sprite(mat);m.scale.set(1.15,2.3,1);const g=new THREE.Mesh(new THREE.RingGeometry(.5,.75,32),new THREE.MeshBasicMaterial({color:0x9fffd0,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));g.rotation.x=-PI/2;g.position.y=-1.12;m.add(g);m.userData.ring=g;scene.add(m);GLM[i]=m}
  if(m.material.map&&!m.material.map.image&&GLTEX.image){m.material.map.image=GLTEX.image;m.material.map.needsUpdate=true}
  m.visible=true;m.position.set(c.x,1.15,c.z);const k=c.t<1?c.t:1,fl=.38+.14*Math.sin(G.time*23+i)+.06*Math.sin(G.time*61);m.material.opacity=fl*k;
  const th=Math.atan2(cp.x-c.x,cp.z-c.z)-(c.rot+PI);let idx=Math.round(((th%TAU)+TAU)%TAU/(TAU/8))%8;if(m.material.map.offset)m.material.map.offset.x=idx/8;
  {const foe=G.enemies.some(e=>!e.dead&&!e.hidden&&Math.hypot(e.x-c.x,e.z-c.z)<24);const tg=!foe&&((G.portals&&G.portals[0]&&!inMarket(players[0]||{x:0,z:0}))?G.portals[0]:(G.pools&&G.pools[0])||(G.exit&&!G.exitLocked?G.exit:null));
   if(!m.userData.arrow){const sh=new THREE.Shape();sh.moveTo(0,1.2);sh.lineTo(.55,.25);sh.lineTo(.2,.25);sh.lineTo(.2,-.9);sh.lineTo(-.2,-.9);sh.lineTo(-.2,.25);sh.lineTo(-.55,.25);sh.closePath();
    const a=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:0x40b8ff,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));a.rotation.x=-PI/2;const ag=new THREE.Group();ag.add(a);scene.add(ag);m.userData.arrow=ag}
   const ag=m.userData.arrow;ag.visible=!!tg&&m.visible;if(tg){const an=Math.atan2(tg.x-c.x,tg.z-c.z);ag.position.set(c.x+Math.sin(an)*1.6,.08,c.z+Math.cos(an)*1.6);ag.rotation.y=an+PI;ag.children[0].material.opacity=(.6+.4*Math.sin(G.time*6))*k;c.rot=an+PI;if(Math.random()<.3)spark(ag.position.x,.2,ag.position.z,0x60c8ff,.4)}}
  m.userData.ring.material.opacity=.5*k;m.userData.ring.scale.setScalar(1+.12*Math.sin(G.time*6));if(Math.random()<.25)spark(c.x+rf(-.4,.4),rf(.2,2.2),c.z+rf(-.4,.4),0x9fffd0,.4)});
 for(let i=C.length;i<GLM.length;i++){GLM[i].visible=false;if(GLM[i].userData.arrow)GLM[i].userData.arrow.visible=false}}
function nearest(e){let best=null,bd=1e9;for(const p of players){if(!p.alive)continue;const d=(p.x-e.x)**2+(p.z-e.z)**2;if(d<bd){bd=d;best=p}}return best?{p:best,d:Math.sqrt(bd)}:null}
function los(x0,z0,x1,z1){const d=Math.hypot(x1-x0,z1-z0),n=Math.ceil(d/1.2);for(let k=1;k<n;k++){const x=x0+(x1-x0)*k/n,z=z0+(z1-z0)*k/n;if(blk(Math.floor(x/T),Math.floor(z/T)))return false}return true}
function burst(x,y,z,col,n,sp){if(G.net==='host'&&n>=8&&G.fxq.length<14)G.fxq.push([0,Math.round(x*4),Math.round(y*4),Math.round(z*4),col,n]);for(let k=0;k<n&&G.parts.length<1300;k++){const a=Math.random()*TAU,s=rf(1,sp||5);G.parts.push({x,y,z,vx:Math.cos(a)*s,vy:rf(1,5),vz:Math.sin(a)*s,life:rf(.35,.9),c:col,g:k%2===0})}}
function spark(x,y,z,col,life){if(G.parts.length<1300)G.parts.push({x,y,z,vx:rf(-.3,.3),vy:rf(.2,1),vz:rf(-.3,.3),life:life||.3,c:col,g:true,ng:true})}
function ring(x,z,r,col){if(G.net==='host'&&G.fxq.length<14)G.fxq.push([1,Math.round(x*4),0,Math.round(z*4),col,Math.round(r)]);const m=new THREE.Mesh(new THREE.RingGeometry(.8,1,64),ADD({color:col,opacity:.9,side:THREE.DoubleSide}));m.rotation.x=-PI/2;m.position.set(x,.15,z);scene.add(m);G.fx.push({m,t:0,dur:.45,r})}
function openDoor(k,p,useKey){const W=G.W,st=[k];G.g[k]=0;while(st.length){const c=st.pop();const m=G.doorMesh.get(c);if(m){G.lg.remove(m);G.doorMesh.delete(c);burst(m.position.x,1.5,m.position.z,0x8a6040,12,4)}for(const d of [1,-1,W,-W]){const n=c+d;if(n>=0&&n<W*G.H&&G.g[n]===2){G.g[n]=0;st.push(n)}}}if(useKey&&p)p.keys--;sfx('door');if(G.iron)sfx('clang');if(p)pmsg(p,useKey?(G.iron?'Iron door unlocked':'Door unlocked'):'Door smashed open');drawMapBase();G.flowT=0}
function doorTouch(p){if(!(p.keys>0)||!p.alive)return;const r=p.H.rad+.35,i0=Math.floor((p.x-r)/T),i1=Math.floor((p.x+r)/T),j0=Math.floor((p.z-r)/T),j1=Math.floor((p.z+r)/T);
 for(let j=j0;j<=j1&&p.keys>0;j++)for(let i=i0;i<=i1&&p.keys>0;i++)if(i>=0&&j>=0&&i<G.W&&j<G.H&&G.g[j*G.W+i]===2){const cx=clamp(p.x,i*T,i*T+T),cz=clamp(p.z,j*T,j*T+T);if(Math.hypot(p.x-cx,p.z-cz)<r)openDoor(j*G.W+i,p,true)}}
function hitTile(k,dmg,p,x,z){const v=G.g[k];if(v===2&&G.iron){burst(x,1.4,z,0xd8dce4,4,3);spark(x,1.4,z,0xffffff,.2);if(Math.random()<.3)sfx('clang');if(p&&p.local&&!p.ai&&G.time-(p.ironMsg||-99)>10){p.ironMsg=G.time;pmsg(p,p.keys>0?'Iron door: walk into it to use a key':'Iron door: only a key opens it. Go find one!')}return}if(v===2){const hp=(G.doorHp.get(k)||6)-dmg;G.doorHp.set(k,hp);burst(x,1.4,z,0x8a6040,4,3);sfx('wood');if(hp<=0)openDoor(k,p,false)}
 else if(v===3){const c=G.crack.get(k);if(!c)return;const wb=c.web;c.hp-=dmg;burst(x,1.6,z,wb?0xe4e4ec:0x8a7a68,5,3);sfx(wb?'wood':'thud');if(c.hp<=0){G.g[k]=0;G.lg.remove(c.mesh);G.crack.delete(k);const cx=(k%G.W)*T+T/2,cz=Math.floor(k/G.W)*T+T/2;burst(cx,2,cz,wb?0xe8e8f0:0x8a7a68,wb?26:40,wb?4:7);sfx(wb?'wood':'crumble');if(p)pmsg(p,wb?'Web torn away!':'Wall broken!');drawMapBase();G.flowT=0}}}
function breakAround(x,z,R,dmg,p){const i0=Math.floor((x-R)/T),i1=Math.floor((x+R)/T),j0=Math.floor((z-R)/T),j1=Math.floor((z+R)/T);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(i<0||j<0||i>=G.W||j>=G.H)continue;const k=j*G.W+i,v=G.g[k];if((v===2||v===3)&&Math.hypot(i*T+T/2-x,j*T+T/2-z)<R+2)hitTile(k,dmg,p,i*T+T/2,j*T+T/2)}}

// ---------- combat
// the Troll Spider only takes hits to his head (aim up: True Flight) or to his hammer while it flies
let HEADOK=false;
function tsHead(e){const fx=Math.sin(e.rot),fz=Math.cos(e.rot);return{x:e.x+fx*.9,y:4.05,z:e.z+fz*.9}}
function tsClink(e,b){const dl=Math.hypot(b.x-e.x,b.z-e.z)||1,ix=e.x+(b.x-e.x)/dl*1.7,iz=e.z+(b.z-e.z)/dl*1.7,iy=clamp(b.y||1.4,.5,3.6);burst(ix,iy,iz,0xc8c8c8,6,3);spark(ix,iy,iz,0xffffff,.2);if(Math.random()<.35)sfx('clang');
 const p=b.owner;if(p&&p.local&&!p.ai&&G.time-(p.headMsg||-99)>12){p.headMsg=G.time;pmsg(p,p.aim3d?'Only head shots hurt him! Aim up at his head, or hit his flying hammer':'It bounces off! Only head shots hurt him: you need True Flight to aim up (or hit his flying hammer)')}}
function hurtEnemy(e,dmg,p,kx,kz,stun,raw){if(e.dead)return;const D0=EDEF[e.type];if(D0.death){sfx('clang');burst(e.x,1.5,e.z,0xc0c0c0,3,2);return}if(e.hidden)return;
 if(D0.lavam!==undefined&&!raw)dmg=1;
 if(D0.boss){if(!HEADOK&&!D0.uni&&!D0.hh)return;if(!raw)dmg=D0.uni&&e.daze>0?2:1;kx=undefined;stun=0}
 if(e.stone&&e.frz>0){burst(e.x,1.2,e.z,0x9a9a9a,14,5);killEnemy(e,p);return}
 if(p&&p.stone&&!D0.boss&&!D0.egg&&Math.random()<.12*p.stone){e.frz=4;e.stone=1;burst(e.x,1.2,e.z,0xb0b0b0,8,3);return}if(p&&p.buff==='might'&&p.buffT>0)dmg*=2;if(p&&p.holy)dmg*=1.25;if(D0.hh&&hhHurt(e,dmg,p))return;e.hp-=dmg;e.flash=.12;if(kx!==undefined){e.kx=kx;e.kz=kz}if(stun)e.stun=Math.max(e.stun,stun);sfx(D0.lavam!==undefined?'lavahit':'hit');if(e.hp<=0)killEnemy(e,p)}
// ---------- Soul Awakening: stand where a friend fell and hold Power to call them back
function soulBody(p){if(!p.alive||!p.soul)return null;return players.find(q=>q!==p&&!q.alive&&q.deadX!=null&&Math.hypot(p.x-q.deadX,p.z-q.deadZ)<1.9)||null}
function soulNear(p){return !!soulBody(p)}
function soulTick(p,hold,dt){if(p.soulT>0)p.soulT=Math.max(0,p.soulT-dt);const d=soulBody(p);
 if(!d||!hold){if(d&&p.local&&p.revHint!==d){p.revHint=d;pmsg(p,'Hold Power here to awaken '+d.H.name)}p.revT=0;return}
 p.revT=(p.revT||0)+dt;if(Math.random()<dt*30)spark(d.deadX+rf(-.8,.8),rf(.2,2.4),d.deadZ+rf(-.8,.8),0xfff0a0,.7);
 if(p.local&&Math.floor(p.revT*2)!==Math.floor((p.revT-dt)*2))pmsg(p,'Awakening '+d.H.name+'… '+Math.min(100,Math.round(p.revT/3.5*100))+'%');
 if(p.revT<3.5)return;p.revT=0;
 d.alive=true;d.hp=Math.round(d.max*.35);d.soulT=35;d.x=d.deadX;d.z=d.deadZ;d.deadX=null;d.hurt=0;
 d.body.root.visible=!(d.i===0&&d.local&&renderer.xr.isPresenting);if(d.bubble)d.bubble.visible=true;
 burst(d.x,1.4,d.z,0xfff0a0,40,5);G.flash=Math.max(G.flash,.5);sfx('up');sfx('potion');say(d.H.name+' is awakened!',true);
 pmsg(d,'Your soul returns! Shielded for 35 seconds');pmsg(p,d.H.name+' lives again');for(const q of [p,d])rumble(q,400,.8)}
const SOULM=new Map();
function soulFx(dt){const any=players.some(q=>q.alive&&q.soul);for(const [q,m] of SOULM)if(!players.includes(q)){scene.remove(m);SOULM.delete(q)}
 for(const p of players){
  // the golden cloak on a soul that was just called back
  let m=SOULM.get(p);if(p.alive&&p.soulT>0){if(!m){m=new THREE.Mesh(new THREE.SphereGeometry(p.hero==='wizard'?3.6:2.4,28,16),new THREE.MeshBasicMaterial({color:0xffd870,transparent:true,opacity:.1,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));scene.add(m);SOULM.set(p,m)}
   m.visible=true;m.position.set(p.x,0,p.z);m.material.opacity=(p.soulT<5?.05+.05*Math.abs(Math.sin(G.time*8)):.1)+(p.hero==='wizard'?.04:0);if(Math.random()<dt*8)spark(p.x+rf(-1.5,1.5),rf(.3,2.6),p.z+rf(-1.5,1.5),0xfff0a0,.5)}
  else if(m)m.visible=false;
  // where a friend fell, a soul light waits for someone who can call it back
  if(any&&!p.alive&&p.deadX!=null&&Math.random()<dt*10)spark(p.deadX+rf(-.5,.5),rf(.1,2.2),p.deadZ+rf(-.5,.5),0xfff0a0,.9)}}
function killEnemy(e,p){if(e.dead)return;e.dead=true;const D0=EDEF[e.type];if(D0.egg)tsRemain(e.x,e.z,'egg_smashed');if(D0.boss){if(D0.uni)uniDown(e);else if(D0.hh)hhDown(e);else bossDown(e)}if(D0.sk3){burst(e.x,1,e.z,D0.burst,26,7);burst(e.x,1.4,e.z,e.type==='hdog'?0xffb040:0xffffff,10,4)}if(D0.lavam!==undefined)lavamSplit(e,D0.lavam);burst(e.x,1.2,e.z,D0.burst,12,5);sfx('kill');
 if(p){p.score+=D0.pts;p.kills++;gainPower(p,D0.death?20:1);if(D0.death)pmsg(p,'Death destroyed! +1000')}for(const w of players)if(w.hero==='wizard'&&w.alive)w.mana=Math.min(100,w.mana+(w===p?4:1));
 // killing Death silences the whole level: every monster on the map falls at once, and generators only wake again if you walk right up to them
 if(D0.death&&p&&!G.deathCalm){G.deathCalm=true;for(const o of G.enemies)if(!o.dead){o.dead=true;burst(o.x,1.2,o.z,EDEF[o.type].burst,6,4)}G.flash=1;sfx('potion');
  banner('Death is destroyed!','Every monster falls. Stay clear of the generators and the way to the exit is quiet',3.5);for(const q of humans())rumble(q,500,1)}}
function hurtGen(gn,d,p){if(gn.dead)return;gn.hp-=d;burst(gn.x,.8,gn.z,0xc8b8a0,4);if(gn.hp<=0){gn.dead=true;G.lg.remove(gn.mesh);burst(gn.x,.8,gn.z,0xe8e0c8,30,7);sfx('gen');if(p){p.score+=50;gainPower(p,3)}G.gensKilled=(G.gensKilled||0)+1;if(G.level===1&&!G.saidStrength){G.saidStrength=true;voice('strength')}else if(G.gensKilled>=2&&G.gensKilled%2===0&&G.time-(G.saidAt||-99)>20){G.saidAt=G.time;voice('strength2')}/* level 1's first generator, then every second one (at most every 20 s) */G.gens=G.gens.filter(g=>!g.dead);drawMapBase()}}
function openChest(c,p,walk){if(c.open)return;
 if(c.big){if(!walk||!p)return;if(p.keys<=0){if(p.local&&G.time-(p.bigMsg||-9)>3){p.bigMsg=G.time;pmsg(p,'This golden chest needs a key')}return}p.keys--;}
 c.open=true;if(p&&p.local)rumble(p,70,.35);G.lg.remove(c.mesh);if(c.glow)G.lg.remove(c.glow);
 if(c.big){G.chests=G.chests.filter(x=>!x.open);burst(c.x,1,c.z,0xffe080,40,6);sfx('gold');sfx('up');const r=Math.random(),sp=()=>[c.x+rf(-1.6,1.6),c.z+rf(-1.6,1.6)];
  if(r<.34){for(let k=0;k<5;k++)addItem('food',...sp());if(p)pmsg(p,'A feast! The golden chest was full of food')}
  else if(r<.67){const n=3+rnd(3);for(let k=0;k<n;k++)addItem('potion',...sp());if(p)pmsg(p,n+' potions!')}
  else{for(let k=0;k<16;k++)addItem('treasure',...sp());if(p)pmsg(p,'A fortune in gold!')}return}burst(c.x,.6,c.z,0xd0a040,16);G.chests=G.chests.filter(x=>!x.open);const r=Math.random();
 if(r<.06&&!G.treasure&&!G.lair){for(let k=0;k<6;k++)spawnEnemy('ghost',c.x+rf(-2,2),c.z+rf(-2,2));if(p)pmsg(p,'A trap! Ghosts burst out');sfx('hurt');return}
 const t=r<.45?'treasure':r<.68?'food':r<.78?'potion':r<.9?'charm':'key';addItem(t,c.x,c.z);if(r<.3)addItem('treasure',c.x+rf(-.5,.5),c.z+rf(-.5,.5));sfx('gold')}
function hurtPlayer(p,amt){if(!p.alive||G.transT>0||G.over)return;if(p._hsSafe&&amt<999)return;/* headset just taken off */if(p.flyT>0&&amt<999)return;/* nothing can hurt her while she flies */if(p.buff==='ward'&&p.buffT>0)return;amt*=G.dmgScale;if(p.soulT>0)amt*=.1;p.lastHit=G.time;p.hurt=Math.min(1,p.hurt+.45);
 if(p.shield>0){const s=Math.min(p.shield,amt);p.shield-=s;amt-=s}
 if(amt>0){p.hp-=amt;sfx('hurt');rumble(p,110,clamp(amt/25,.25,1))}if(p.hp<=0){if(p.pouch>0){p.pouch--;p.hp=150;pmsg(p,'Saved by stored food!');sfx('food');return}p.hp=0;p.alive=false;p.deadAt=G.time;p.deadX=p.x;p.deadZ=p.z;p.soulT=0;if(!SPR[p.hero]||!SPR[p.hero].xs||!SPR[p.hero].xs.die)p.body.root.visible=false;if(p.bubble)p.bubble.visible=false;burst(p.x,1,p.z,0xff2020,30,6);say(p.H.name+' has fallen',true);pmsg(p,'');rumble(p,500,1)}}
const fwd=p=>({x:-Math.sin(p.yaw),z:-Math.cos(p.yaw)});
const XR={c:[],left:null,right:null,hud:null};
function assistDir(p,dx,dz){let best=null,bd=.32;for(const e of G.enemies){if(e.dead||e.hidden)continue;const ex=e.x-p.x,ez=e.z-p.z,d=Math.hypot(ex,ez);if(d>20||d<.5)continue;const a=Math.acos(clamp((ex*dx+ez*dz)/d,-1,1));if(a<bd&&los(p.x,p.z,e.x,e.z)){bd=a;best=[ex/d,ez/d]}}return best}
function aim(p){const a=aim0(p);if(a.xb)return a;a.dy=p.aim3d?(a.dy!==undefined?a.dy:Math.sin(clamp(p.net?(p.aimPitch||0):p.pitch,-1.3,1.3))):0;
 if(!p.net&&!p.ai&&p.local&&!a.as&&p.cam&&!(p.i===0&&renderer.xr.isPresenting)&&(p.hero==='elf'||(p.hero==='wizard'&&p.gat))){p.cam.getWorldPosition(_cv3);p.cam.getWorldDirection(_cd3);if(p.hero==='wizard'&&p.gatF&&p.gatF.visible){p.gatF.updateMatrixWorld(true);p.gatF.localToWorld(_mz3.set(0,0,-.6));a.ox=_mz3.x;a.oy=_mz3.y;a.oz=_mz3.z}let D=2.5;for(;D<40;D+=.5){const x=_cv3.x+_cd3.x*D,z=_cv3.z+_cd3.z*D,y=_cv3.y+_cd3.y*D;if(blockedAt(x,z,.05)||y<.05||y>WALLH-.05)break}
  const tx=_cv3.x+_cd3.x*D,ty=_cv3.y+_cd3.y*D,tz=_cv3.z+_cd3.z*D,hx=tx-a.ox,hz=tz-a.oz,hl=Math.hypot(hx,hz);if(hl>.5){a.dx=hx/hl;a.dz=hz/hl;if((p.hero==='wizard'&&p.gat)||(p.hero==='elf'&&p.aim3d)){const vy=ty-a.oy;a.dy=vy/Math.hypot(hl,vy)}}}
 // the Elf: anything from level down to about 30° low flies straight, so you can hold the crossbow low and still see ahead
 if(p.hero==='elf'&&a.dy<0){let g=Math.asin(clamp(a.dy,-1,0));g=g>-.5?0:g+.5;a.dy=Math.sin(g)}
 return a}
const _cv3=new THREE.Vector3(),_cd3=new THREE.Vector3(),_mz3=new THREE.Vector3();
function aim0(p){if(p.i===0&&p.local&&renderer.xr.isPresenting&&p.hero==='elf'&&p.xbow){const o=xbAimVR(p);if(o)return o}if(p.net){const y=p.aimYaw!==undefined?p.aimYaw:p.yaw;let dx=-Math.sin(y),dz=-Math.cos(y);if(p.assist){const a=assistDir(p,dx,dz);if(a){dx=a[0];dz=a[1]}}if(p.hero==='elf'&&p.xbow&&!p.netVR)return xbFlat(p,dx,dz);if(p.hero==='elf'&&p.xbow&&p.netVR)return{dx,dz,dy:Math.sin(p.aimPitch||0),ox:p.x+dx*.55,oy:p.H.eye-.3,oz:p.z+dz*.55,xb:1};const w=p.hero==='wizard'?.38:0;return{dx,dz,ox:p.x+dx*.5-dz*w,oy:p.H.eye-(w?.55:.4),oz:p.z+dz*.5+dx*w}}
 if(p.i===0&&p.local&&renderer.xr.isPresenting&&vrHandAim(p)&&VRART.on&&XR.right){vrAimVec(p,_v);const vy=_v.lengthSq()>1e-6?_v.y/_v.length():0;_v.y=0;if(_v.lengthSq()>1e-4){_v.normalize();vrAimPos(p,_v2);const o=handShot(p);o.dy=vy;if(p.hero==='elf'&&p.xbow)xbMuzzle(o);if(p.hero==='wizard'&&p.gat)gatMuzzle(p,o);return o}}
 if(p.local&&(p.ctrl==='touch'||(p.ctrl&&p.ctrl.startsWith('gp')))){const f=fwd(p),a=assistDir(p,f.x,f.z);if(a)return p.hero==='elf'&&p.xbow?Object.assign(xbFlat(p,a[0],a[1]),{as:1}):{dx:a[0],dz:a[1],ox:p.x+a[0]*.5,oy:p.H.eye-.4,oz:p.z+a[1]*.5,as:1}}
 if(p.i===0&&p.local&&renderer.xr.isPresenting&&XR.right&&!VRART.on){XR.right.getWorldQuaternion(_q);_v.set(0,0,-1).applyQuaternion(_q);const vy=_v.y;_v.y=0;if(_v.lengthSq()>1e-4){_v.normalize();XR.right.getWorldPosition(_v2);const o=handShot(p);o.dy=vy;if(p.hero==='elf'&&p.xbow)xbMuzzle(o);return o}}
 const f=fwd(p);if(p.hero==='wizard')return{dx:f.x,dz:f.z,ox:p.x+f.x*.5-f.z*.38,oy:p.H.eye-.55,oz:p.z+f.z*.5+f.x*.38};if(p.hero==='elf'&&p.xbow)return xbFlat(p,f.x,f.z);return{dx:f.x,dz:f.z,ox:p.x+f.x*.5,oy:p.H.eye-.4,oz:p.z+f.z*.5}}
// VR: shots leave from your hand itself (unless the hand is poking into a wall)
// the crossbow's barrel sits above your grip and reaches forward: start the bolt there
// on a screen: from where the crossbow's barrel sits in the picture, just right of and below your eyes
function xbFlat(p,dx,dz){return{dx,dz,ox:p.x+dx*.55-dz*.17,oy:p.H.eye-.2,oz:p.z+dz*.55+dx*.17}}
// VR crossbow: the bolt leaves the crossbow you are holding and flies exactly where its barrel points, up, down, left or right, in either hand
const _xa=new THREE.Vector3(),_xd=new THREE.Vector3();
function xbAimVR(p){const m=(BXB.m&&BXB.m.visible)?BXB.m:(HM.elf.xb&&HM.elf.xb.visible?HM.elf.xb:null);if(!m||!m.parent)return null;m.updateMatrixWorld(true);
 _xa.set(0,.11,-.5);m.localToWorld(_xa);_xd.set(0,0,-1).transformDirection(m.matrixWorld);const dy=clamp(_xd.y,-.97,.97),h=Math.hypot(_xd.x,_xd.z)||1;let ox=_xa.x,oz=_xa.z;if(blockedAt(ox,oz,.12)){ox=p.x+_xd.x/h*.4;oz=p.z+_xd.z/h*.4}
 return{dx:_xd.x/h,dz:_xd.z/h,dy,ox,oy:clamp(_xa.y,.3,WALLH-.2),oz,xb:1}}
function gatMuzzle(p,o){const g=bodyHands(p)?(p.body&&p.body.h3&&p.body.h3.gat):HM.wizard.gat;if(!g||!g.visible||!g.parent)return;g.updateMatrixWorld(true);_xa.set(0,0,-.62);g.localToWorld(_xa);if(!blockedAt(_xa.x,_xa.z,.1)){o.ox=_xa.x;o.oy=_xa.y;o.oz=_xa.z}
 _xd.set(0,0,-1).transformDirection(g.matrixWorld);const h=Math.hypot(_xd.x,_xd.z);if(h>.05){o.dx=_xd.x/h;o.dz=_xd.z/h;o.dy=clamp(_xd.y,-.97,.97)}}
function xbMuzzle(o){o.oy+=.08;o.ox+=o.dx*.22;o.oz+=o.dz*.22}
function handShot(p){let ox=_v2.x+_v.x*.12,oz=_v2.z+_v.z*.12;if(blockedAt(ox,oz,.15)){ox=p.x+_v.x*.5;oz=p.z+_v.z*.5}return{dx:_v.x,dz:_v.z,ox,oy:clamp(_v2.y,.6,2),oz}}
function shoot(p,kind,ang,o){const a=aim(p),c=Math.cos(ang),s=Math.sin(ang),dy=clamp(a.dy||0,-.97,.97),hz=Math.sqrt(1-dy*dy),dx=(a.dx*c-a.dz*s)*hz,dz2=(a.dx*s+a.dz*c)*hz;G.proj.push(Object.assign({kind,x:a.ox,y:a.oy,z:a.oz,vx:dx*o.speed,vz:dz2*o.speed,vy:dy*o.speed,owner:p,hit:null,spin:Math.random()*6,tint:p.H.tint[p.tier-1],glow:p.H.glow[p.tier-1],tier:p.tier},o))}
// VR Valkyrie from power 3: a dagger in each hand, each trigger throws from its own hand (two blades a hand at full power)
// flat-screen or non-VR Valkyrie with her second blade: L1 throws it
function valkFlat(p){return p.hero==='valkyrie'&&!!p.holy&&!valkDual(p)}
function valkDual(p){return (p.hero==='valkyrie'&&!!p.holy||p.hero==='barbarian'&&!!p.haxe)&&(p.net?!!p.netVR:(p.i===0&&p.local&&renderer.xr.isPresenting&&!!XR.left))}
function fireLeft(p){if(p.hero==='barbarian'&&p.haxe){barbThrow(p,'L');return}if(p.hero==='barbarian'){if(p.heliT>0)return;const t=p.tier,a=aim(p);let dx=-Math.sin(p.yaw),dz=-Math.cos(p.yaw),ox=p.x,oz=p.z,oy=1.3;
  if(p.net){const y=p.aimYaw2!==undefined?p.aimYaw2:p.yaw;dx=-Math.sin(y);dz=-Math.cos(y)}else if(XR.left){XR.left.getWorldQuaternion(_q);_v.set(0,0,-1).applyQuaternion(_q);_v.y=0;if(_v.lengthSq()>1e-4){_v.normalize();dx=_v.x;dz=_v.z}XR.left.getWorldPosition(_v2);if(!blockedAt(_v2.x,_v2.z,.15)){ox=_v2.x;oz=_v2.z;oy=clamp(_v2.y,.6,2)}}
  const sp=15+t;G.proj.push({kind:'axe',x:ox+dx*.3,y:oy,z:oz+dz*.3,vx:dx*sp,vz:dz*sp,vy:0,owner:p,hit:null,spin:Math.random()*6,tint:0xffffff,glow:p.H.glow[t-1],tier:t,speed:sp,dmg:(7+t*3)*1.5,pierce:6+t,life:3.6,r:.75+t*.08,knock:12,stun:.7,scale:1+t*.1,alt:1,hunt:1});
  p.cool2=p.H.rate*(1-.07*(t-1))*((p.buff==='haste'&&p.buffT>0)?.62:1);p.animL=1;sfx('axe');return}
 const t=p.tier,haste=(p.buff==='haste'&&p.buffT>0?.62:1)*(p.holy?.8:1),n=1,spd=22+t*5;let dx,dz,dy=0,ox,oy,oz;
 if(p.net){const y=p.aimYaw2!==undefined?p.aimYaw2:p.yaw;dx=-Math.sin(y);dz=-Math.cos(y);dy=p.aim3d?Math.sin(p.aimPitch2||0):0;ox=p.x+dx*.5+dz*.3;oz=p.z+dz*.5-dx*.3;oy=p.H.eye-.45}
 else if(valkFlat(p)||!XR.left){const a=aim(p);dx=a.dx;dz=a.dz;dy=a.dy||0;ox=p.x+dx*.5+dz*.3;oz=p.z+dz*.5-dx*.3;oy=p.H.eye-.45;if(blockedAt(ox,oz,.15)){ox=p.x+dx*.4;oz=p.z+dz*.4}}
 else{XR.left.getWorldQuaternion(_q);_v.set(0,0,-1).applyQuaternion(_q);const l3=_v.length()||1;dy=p.aim3d?_v.y/l3:0;_v.y=0;if(_v.lengthSq()<1e-4)return;_v.normalize();dx=_v.x;dz=_v.z;XR.left.getWorldPosition(_v2);ox=_v2.x+dx*.12;oz=_v2.z+dz*.12;oy=clamp(_v2.y,.6,2);if(blockedAt(ox,oz,.15)){ox=p.x+dx*.5;oz=p.z+dz*.5}}
 const hz=Math.sqrt(1-clamp(dy,-.97,.97)**2);
 for(let k=0;k<n;k++){const a=(k-(n-1)/2)*.08,c=Math.cos(a),sn=Math.sin(a),vx=(dx*c-dz*sn)*hz,vz=(dx*sn+dz*c)*hz;G.proj.push({kind:'knife',x:ox,y:oy,z:oz,vx:vx*spd,vz:vz*spd,vy:dy*spd,owner:p,hit:null,spin:Math.random()*6,tint:p.H.tint[t-1],glow:p.H.glow[t-1],tier:t,speed:spd,dmg:2+t*.6,pierce:t>=4?1:0,life:(16+t*7)/spd,r:.55,knock:3,scale:1})}
 p.cool2=Math.max(.14,.32-t*.035)*haste;p.animL=1;sfx('knife')}
// the Elf: one arrow, two with Weapons of Light, three with True Flight; Soul Awakening makes the three seek enemies
function elfShots(p){return p.aim3d||p.soul?3:p.holy?2:1}
function fire(p){SFXK=p.local&&!p.ai?1:.3;try{fire0(p)}finally{SFXK=1}}
function fire0(p){const t=p.tier,haste=(p.buff==='haste'&&p.buffT>0?.62:1)*(p.holy?.8:1);
 if(p.hero==='barbarian'){const o={speed:17+t*2,dmg:7+t*3,pierce:t,life:1.6+t*.15,r:.75+t*.08,knock:9,stun:.7,scale:1+t*.1};if(p.heliT>0)return;if(p.haxe){barbThrow(p,p.dualIn?'R':'auto');return}if(p.axe2){shoot(p,'axe',.1,o);shoot(p,'axe',-.1,Object.assign({},o))}else shoot(p,'axe',0,o);p.cool=p.H.rate*(1-.07*(t-1))*haste;sfx('axe')}
 else if(p.hero==='elf'&&p.xbow){const n=elfShots(p);for(let k=0;k<n;k++)shoot(p,'arrow',(k-(n-1)/2)*.07,{speed:54,dmg:(1.3+t*.4)*2,pierce:99,life:1,r:.55,knock:3,scale:1.35,tint:0xffd24a,glow:0xffe890,home:hasU(p,4)?1:0});/* heavenly bolts fly where you aim; they only hunt with the Seeking Bolts upgrade */p.cool=Math.max(.09,p.H.rate-.012*t)*1.3*haste;p.draw=0;sfx('swish')}
 else if(p.hero==='elf'){const n=elfShots(p);for(let k=0;k<n;k++)shoot(p,'arrow',(k-(n-1)/2)*.09,{speed:46,dmg:1.3+t*.4,pierce:t>=4?1:0,life:p.soul?1.3:.9,r:.5,knock:2,scale:1,home:p.soul?1:0});p.cool=Math.max(.09,p.H.rate-.012*t)*haste;p.draw=0;sfx('arrow')}
 else if(p.hero==='wizard'&&p.gat){gatFire(p)}
 else if(p.hero==='wizard'&&!p.holy){p.cd2=0;ability2(p);p.cool=.55}
 else if(p.hero==='wizard'){if(p.mana<2){pmsg(p,'Out of magic: swing the staff to win it back');p.cool=.5;return}p.mana-=2;const pi=[0,0,1,2,3][t-1];shoot(p,'bolt',0,{speed:36,dmg:1.6+t*.95,pierce:pi,life:.9,r:.5+t*.12,knock:1.5+t*.3,scale:1+t*.32,stun:t>=4?1.2+(t-4)*.8:0});p.cool=p.H.rate*haste;sfx('magic')}
 else{const n=valkDual(p)?1:p.holy?2:1,spd=22+t*5;for(let k=0;k<n;k++)shoot(p,'knife',(k-(n-1)/2)*.08,{speed:spd,dmg:2+t*.6,pierce:t>=4?1:0,life:(16+t*7)/spd,r:.55,knock:3,scale:1});p.cool=Math.max(.14,.32-t*.035)*haste;sfx('knife')}
 p.anim=1}
// every hero can dash: Elf farthest, Valkyrie a little less, Barbarian a little less again; the Wizard blinks the Valkyrie's distance
const DASHK={elf:1,valkyrie:.9,barbarian:.8,wizard:.9};
function blockedAt(x,z,r){for(const [ox,oz] of [[-r,-r],[r,-r],[-r,r],[r,r],[0,0]]){const i=Math.floor((x+ox)/T),j=Math.floor((z+oz)/T);if(i<0||j<0||i>=G.W||j>=G.H||G.g[j*G.W+i]!==0)return true}return false}
const growth=()=>.25+.05*Math.max(0,((G&&G.level)||1)-1);
function shieldBase(p){return p.hero==='elf'?220:110}
function applyGrowth(p,fresh){const old=p.max||0,g=growth();if(p.scar>0&&G&&G.level>(p.scarLv||0)){p.scar=Math.max(0,p.scar-.05*(G.level-(p.scarLv||0)));p.scarLv=G.level}p.max=Math.round(p.H.hp*(g-(p.scar||0)));p.smax=Math.round(shieldBase(p)*g);if(fresh||!old){p.hp=p.max;p.shield=p.smax}else{p.hp=Math.min(p.max,p.hp+Math.max(0,p.max-old));p.shield=Math.min(p.smax,p.shield||0)}}
function doDash(p){if(!p.alive||p.gfly)return;if(p.hero==='valkyrie'&&p.wings&&!(p.flyT>0)&&!((p.flyCd||0)>0)){p.flyT=14+(hasU(p,16)?4:0);p.flyCd=20;sfx('swing');sfx('up');burst(p.x,1.6,p.z,0xfff4d0,26,3);pmsg(p,'Flying! Enemies can’t touch you');rumble(p,200,.5);return}
 if((p.cdD||0)>0||p.dash>0)return;const m=Math.hypot(p.mvx||0,p.mvz||0),f=fwd(p);let dx=m>.1?p.mvx/m:f.x,dz=m>.1?p.mvz/m:f.z;
 if(p.hero==='wizard'){const D=.22*28*DASHK.wizard,r=p.H.rad;let d=0;while(d+.2<=D&&!blockedAt(p.x+dx*(d+.2),p.z+dz*(d+.2),r))d+=.2;
  if(d<.6){pmsg(p,'No room to blink');return}burst(p.x,1.2,p.z,0xb39cff,28,4);ring(p.x,p.z,1.4,0xb39cff);p.x+=dx*d;p.z+=dz*d;burst(p.x,1.2,p.z,0xd0c0ff,28,4);ring(p.x,p.z,1.4,0xd0c0ff);sfx('magic');p.cdD=2.4;rumble(p,60,.3);return}
 p.dx=dx;p.dz=dz;p.dash=.22;p.dashSp=28*DASHK[p.hero];sfx('dash');p.cdD=p.hero==='elf'?1.8:2.4;rumble(p,60,.3)}
function ability1(p){if(p.cd1>0)return;if(p.blessed===false){if(!(G.time-(p._blMsg||-9)<3)){p._blMsg=G.time;pmsg(p,'Go to the angel by the pit. She will give you your power')}return}const H=p.H;
 if(p.hero==='barbarian'){const R=6+p.tier*1.3;for(const e of G.enemies)if(!e.dead&&Math.hypot(e.x-p.x,e.z-p.z)<R){if(EDEF[e.type].boss){HEADOK=true;hurtEnemy(e,e.max*(.015+p.tier*.005),p,undefined,undefined,0,true);HEADOK=false}else killEnemy(e,p)}for(const g of G.gens.slice())if(Math.hypot(g.x-p.x,g.z-p.z)<R)hurtGen(g,6+p.tier*4,p);for(const c of G.chests.slice())if(Math.hypot(c.x-p.x,c.z-p.z)<R)openChest(c,p);breakAround(p.x,p.z,R*.6,99,p);ring(p.x,p.z,R,0xffb060);burst(p.x,.3,p.z,0xa08060,40,9);p.shake=.5;p.anim2=1;sfx('slam');rumble(p,350,1)}
 else if(p.hero==='elf'){if(p.xbow&&hasU(p,8)){shoot(p,'arrow',0,{speed:40,dmg:1,pierce:0,life:1.1,r:.45,knock:0,scale:1.2,tint:0x40c8ff,glow:0x90e8ff,glim:1});p.anim=1;sfx('potion');pmsg(p,'Glimmer bolt! Your copy appears where it lands')}else glimmer(p);
  if(elfTwo(p)&&!(p.glim2>0)){p.glim2=10;pmsg(p,'One more Glimmer before your power runs out');return}p.glim2=0}
 else if(p.hero==='wizard'){if(p.mana<25){pmsg(p,'Need 25 magic to heal');return}p.mana-=25;for(const q of players){if(!q.alive||Math.hypot(q.x-p.x,q.z-p.z)>9)continue;q.hp=Math.min(q.max,q.hp+Math.max(60,Math.round(180*growth())));burst(q.x,1.2,q.z,0x60ff90,24,3);if(q!==p)pmsg(q,'Healed by the Wizard')}pmsg(p,'Heal!');sfx('heal');p.healAt=performance.now()}
 else{for(let k=0;k<5;k++)shoot(p,'knife',(k-2)*.16,{speed:28+p.tier*4,dmg:3.5+p.tier*.9,pierce:2,life:1,r:.6,knock:5,scale:1.15,heal:p.tier>=5?1:0});p.anim=1;p.spcAt=G.time;sfx('knife');sfx('swing');
  // one more blade fan per stamina bar for every power level: 3 at level 1, up to 7 at level 5
  const fans=Math.min(7,p.tier+2);p.fanN=(p.fan2>0?p.fanN||1:0)+1;if(p.fanN<fans){p.fan2=8;const left=fans-p.fanN;pmsg(p,left+' more blade fan'+(left>1?'s':'')+' before your power runs out');return}p.fan2=0;p.fanN=0}
 p.cd1=H.a1cd}
const axFree=r=>!r||r.dead;
function barbThrow(p,side){if(p.heliT>0||!p.alive)return;if(side==='auto')side=axFree(p.axR)?'R':axFree(p.axL)?'L':null;if(!side||!axFree(side==='R'?p.axR:p.axL))return;
 const t=p.tier,a=aim(p);let dx=a.dx,dz=a.dz,ox=a.ox,oy=a.oy,oz=a.oz,ldy=null;const sd=side==='R'?1:-1;
 if(side==='L'&&p.net&&p.netVR){const y=p.aimYaw2!==undefined?p.aimYaw2:p.yaw;dx=-Math.sin(y);dz=-Math.cos(y)}
 else if(side==='L'&&!p.net&&renderer.xr.isPresenting&&XR.left){XR.left.getWorldQuaternion(_q);_v.set(0,0,-1).applyQuaternion(_q);ldy=_v.y;_v.y=0;if(_v.lengthSq()>1e-4){_v.normalize();dx=_v.x;dz=_v.z}XR.left.getWorldPosition(_v2);if(!blockedAt(_v2.x,_v2.z,.15)){ox=_v2.x;oz=_v2.z;oy=clamp(_v2.y,.6,2)}}
 else if(!(renderer.xr.isPresenting&&!p.net)&&!p.netVR){const n=Math.hypot(dx,dz)||1;ox=p.x+dx/n*.5-dz/n*.38*sd;oz=p.z+dz/n*.5+dx/n*.38*sd;oy=p.H.eye-.45}
 const n=Math.hypot(dx,dz)||1,sp=16+t,dy=clamp(ldy!==null?ldy:(a.dy||0),-.9,.9),hz=Math.sqrt(1-dy*dy),b={kind:'axe',x:ox,y:oy,z:oz,vx:dx/n*sp*hz,vz:dz/n*sp*hz,vy:dy*sp,seek:hasU(p,1),owner:p,hit:null,spin:Math.random()*6,tint:0xffffff,glow:p.H.glow[t-1],tier:t,speed:sp,dmg:(7+t*3)*1.8,pierce:5+t,life:2.4,r:.8+t*.08,knock:12,stun:.8,scale:1+t*.1,alt:1,hunt:1,st:.42};
 G.proj.push(b);if(side==='R'){p.axR=b;p.anim=1}else{p.axL=b;p.animL=1}p.cool=.2;sfx('axe')}
function heli(p){if(p.haxe&&isVR(p)&&!hasU(p,2)){if(p.local&&!(G.time-(p._stormMsg||-9)<4)){p._stormMsg=G.time;pmsg(p,'Axe Storm is sold by the Weapons Angel in the Heavenly Market')}return}
 if(!p.haxe||!p.alive||p.heliT>0||(p.heliCd||0)>0){if(p.haxe&&(p.heliCd||0)>0&&!(p.heliT>0))pmsg(p,'Axe Storm ready in '+Math.ceil(p.heliCd)+'s');return}p.heliT=4.5;p.heliCd=16;p.heliTk=0;sfx('clang');sfx('swing');ring(p.x,p.z,4,0xffe8a0);pmsg(p,'Axe Storm!');rumble(p,400,.8)}
function heliTick(p,dt){if(p.heliCd>0)p.heliCd-=dt;if(!(p.heliT>0))return;p.heliT-=dt;if(G.net==='client')return;p.heliTk-=dt;if(p.heliTk>0)return;p.heliTk=.2;const R=4;sfx('swing');
 for(const e of G.enemies)if(!e.dead&&!e.hidden&&Math.hypot(e.x-p.x,e.z-p.z)<R+(EDEF[e.type].r||0)){if(EDEF[e.type].boss){HEADOK=true;hurtEnemy(e,e.max*.004,p,undefined,undefined,0,true);HEADOK=false}else killEnemy(e,p)}
 for(const g of G.gens.slice())if(Math.hypot(g.x-p.x,g.z-p.z)<R)hurtGen(g,4,p);{const i0=Math.floor((p.x-R)/T),i1=Math.floor((p.x+R)/T),j0=Math.floor((p.z-R)/T),j1=Math.floor((p.z+R)/T);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(i<0||j<0||i>=G.W||j>=G.H)continue;const k=j*G.W+i;if(G.g[k]===3)hitTile(k,6,p,i*T+T/2,j*T+T/2)}}}
// VR Barbarian: hold the two axes together to charge a 7 s storm ball, then pull them apart to throw a shockwave forward
// the charge only starts when the blue stones in the middle of the two axe heads touch (blades crossed in an X); near each other they just hum
const SURGE_T=3.2,SURGE_ON=.13,SURGE_OFF=.24,SURGE_HUM=.38;let SURGEM=null;
// where the blue stone sits on each heavenly axe model: in your VR hands, and in your 3D body's hands
const HSTONE_V=new THREE.Vector3(.0065,.243,-.302),HSTONE_H=new THREE.Vector3(-.011,.269,.179);
function barbStones(p,a,b){let ra=null,la=null,loc=null;
 if(bodyHands(p)){const R=p.body.h3;if(R){ra=R.hxR;la=R.hxL}loc=HSTONE_H}
 else{const M=HM.barbarian;if(M&&M.hx){ra=M.hx.r;la=M.hx.l&&M.hx.l.ax;loc=HSTONE_V}}
 if(!ra||!la||!ra.visible||!la.visible||!ra.parent||!la.parent||la.parent.visible===false||ra.parent.visible===false)return false;
 ra.updateMatrixWorld(true);la.updateMatrixWorld(true);a.copy(loc).applyMatrix4(ra.matrixWorld);b.copy(loc).applyMatrix4(la.matrixWorld);return true}
function surgeMesh(){if(SURGEM)return SURGEM;const g=new THREE.Group();
 const ball=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),ADD({color:0xfff2c8,opacity:.95}));const halo=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),ADD({color:0x7fc8ff,opacity:.35}));
 const N=3*14*2,arcG=new THREE.BufferGeometry();arcG.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));
 const arcs=new THREE.LineSegments(arcG,new THREE.LineBasicMaterial({color:0xbfe6ff,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}));arcs.frustumCulled=false;
 const lt=new THREE.PointLight(0x9fd4ff,0,6,2);g.add(ball,halo,lt);g.visible=false;arcs.visible=false;scene.add(g);scene.add(arcs);return SURGEM={g,ball,halo,arcs,lt}}
function surgeOff(p){const S=p.surge;if(S&&S.on){S.on=false;S.t=0}if(SURGEM&&p.local){SURGEM.g.visible=false;SURGEM.arcs.visible=false}}
// jagged lightning from a to b written into the arc buffer starting at segment n; returns next free segment
function surgeBolt(pos,n,a,b,jit,segs){let px=a.x,py=a.y,pz=a.z;for(let k=1;k<=segs;k++){const f=k/segs,j=k===segs?0:jit;const x=a.x+(b.x-a.x)*f+rf(-j,j),y=a.y+(b.y-a.y)*f+rf(-j,j),z=a.z+(b.z-a.z)*f+rf(-j,j);const o=n*6;pos[o]=px;pos[o+1]=py;pos[o+2]=pz;pos[o+3]=x;pos[o+4]=y;pos[o+5]=z;px=x;py=y;pz=z;n++}return n}
function surgeVR(p,a,b,dt,o){const S=p.surge||(p.surge={t:0,on:false,zt:0}),d=a.distanceTo(b),M=surgeMesh();
 const mx=(a.x+b.x)/2,my=(a.y+b.y)/2,mz=(a.z+b.z)/2;
 if(!S.on&&d<SURGE_ON&&p.alive){S.on=true;S.t=0;S.zt=0;sfx('zap');rumble(p,80,.5)}
 // close but not touching: the stones hum and spit a few sparks across the gap, but nothing charges
 if(!S.on&&d<SURGE_HUM&&p.alive){const k=1-(d-SURGE_ON)/(SURGE_HUM-SURGE_ON);M.g.visible=false;M.lt.intensity=0;S.ht=(S.ht||0)-dt;if(S.ht<=0){S.ht=.45-.25*k;sfx('zap');rumble(p,25,.15+.25*k)}
  for(const h of [a,b])if(Math.random()<.25+.5*k)spark(h.x+rf(-.03,.03),h.y+rf(-.03,.03),h.z+rf(-.03,.03),0xbfe6ff,.12+.1*k);
  if(Math.random()<.5*k){const pos=M.arcs.geometry.attributes.position.array;const n=surgeBolt(pos,0,a,b,.02,6);M.arcs.geometry.setDrawRange(0,n*2);M.arcs.geometry.attributes.position.needsUpdate=true;M.arcs.visible=true}else M.arcs.visible=false;return}
 if(S.on&&(d>SURGE_OFF||!p.alive)){const full=S.t>=SURGE_T;S.on=false;S.t=0;
  if(full&&p.alive){o.shock=true;rumble(p,500,1)}else{sfx('fizzle');for(let k=0;k<10;k++)spark(mx+rf(-.1,.1),my+rf(-.1,.1),mz+rf(-.1,.1),0x9fd4ff,.25)}}
 if(!S.on){M.g.visible=false;M.arcs.visible=false;M.lt.intensity=0;return}
 const was=S.t<SURGE_T;S.t=Math.min(SURGE_T,S.t+dt);const k=S.t/SURGE_T,full=S.t>=SURGE_T;
 if(was&&full){sfx('charged');rumble(p,300,1);for(let q=0;q<24;q++)spark(mx,my,mz,0xfff2c8,.5)}
 S.zt-=dt;if(S.zt<=0){S.zt=full?.09:.22-k*.12;sfx('zap');rumble(p,35,.25+.5*k)}
 // the ball sits between the blades and swells as it charges, shaking harder near the end
 const sh=.004+.012*k,r=.025+.13*k*(full?1+.08*Math.sin(G.time*40):1);M.g.visible=true;M.g.position.set(mx+rf(-sh,sh),my+rf(-sh,sh),mz+rf(-sh,sh));M.ball.scale.setScalar(r);M.halo.scale.setScalar(r*(1.6+.3*Math.sin(G.time*23)));M.ball.material.opacity=.55+.4*k;M.lt.intensity=.6+2.6*k;
 // sparks crawl over both axe heads and jump off the ball
 const ns=1+Math.round(k*4);for(let q=0;q<ns;q++){const h=Math.random()<.5?a:b;spark(h.x+rf(-.12,.12),h.y+rf(-.12,.12),h.z+rf(-.12,.12),Math.random()<.6?0xbfe6ff:0xfff2c8,.18+.2*Math.random())}
 if(Math.random()<.3+.6*k)spark(mx+rf(-r,r),my+rf(-r,r),mz+rf(-r,r),0xffffff,.3);
 const pos=M.arcs.geometry.attributes.position.array,C=_v3||(_v3=new THREE.Vector3()),E=new THREE.Vector3();C.set(mx,my,mz);let n=0;const bolts=1+Math.round(k*2);
 for(let q=0;q<bolts;q++){E.set(a.x+rf(-.1,.1),a.y+rf(-.1,.1),a.z+rf(-.1,.1));n=surgeBolt(pos,n,E,C,.03+.03*k,7);E.set(b.x+rf(-.1,.1),b.y+rf(-.1,.1),b.z+rf(-.1,.1));n=surgeBolt(pos,n,C,E,.03+.03*k,7)}
 M.arcs.geometry.setDrawRange(0,n*2);M.arcs.geometry.attributes.position.needsUpdate=true;M.arcs.visible=Math.random()<.85;
 S.mx=mx;S.my=my;S.mz=mz}
let _v3=null;
// host: the wave itself. A wide cone in front of the hero, 15 m deep
const SHOCK_R=15,SHOCK_COS=Math.cos(.75);
function barbShock(p){if(!p.alive)return;const A=aim(p);let dx=A.dx,dz=A.dz;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const S=p.surge,ox=S&&S.mx!==undefined&&p.local?S.mx:p.x+dx*.6,oz=S&&S.mz!==undefined&&p.local?S.mz:p.z+dz*.6,oy=S&&S.my!==undefined&&p.local?S.my:1.3;
 shockFx(ox,oy,oz,Math.atan2(dx,dz));if(G.net==='host'&&G.fxq.length<14)G.fxq.push([2,Math.round(ox*4),Math.round(oy*4),Math.round(oz*4),Math.round(Math.atan2(dx,dz)*100),0]);
 const inCone=(x,z,rad)=>{const ux=x-p.x,uz=z-p.z,dd=Math.hypot(ux,uz);if(dd<2.2+rad)return true;if(dd>SHOCK_R+rad)return false;return (ux*dx+uz*dz)/dd>SHOCK_COS-rad/Math.max(dd,1)};
 for(const e of G.enemies.slice()){if(e.dead||e.hidden)continue;const D=EDEF[e.type];if(!inCone(e.x,e.z,D.r||0))continue;if(D.boss){HEADOK=true;hurtEnemy(e,e.max*.05,p,undefined,undefined,0,true);HEADOK=false}else killEnemy(e,p)}
 for(const g of G.gens.slice())if(inCone(g.x,g.z,.5))hurtGen(g,20,p);
 for(let j=Math.floor((p.z-SHOCK_R)/T);j<=Math.floor((p.z+SHOCK_R)/T);j++)for(let i=Math.floor((p.x-SHOCK_R)/T);i<=Math.floor((p.x+SHOCK_R)/T);i++){if(i<0||j<0||i>=G.W||j>=G.H)continue;const k=j*G.W+i;if(G.g[k]===3&&inCone(i*T+T/2,j*T+T/2,0))hitTile(k,8,p,i*T+T/2,j*T+T/2)}
 pmsg(p,'Storm Wave!');p.shake=.6}
// everyone: the light crescent rolling out from where the blades parted
function shockFx(x,y,z,yaw){sfx('shock');const th=1.5,mk=(h,col,op)=>{const m=new THREE.Mesh(new THREE.RingGeometry(.82,1,56,1,-PI/2-th/2,th),ADD({color:col,opacity:op,side:THREE.DoubleSide}));m.rotation.order='YXZ';m.rotation.set(-PI/2,yaw,0);m.position.set(x,h,z);scene.add(m);G.fx.push({m,t:0,dur:.7,r:SHOCK_R});return m};
 mk(Math.max(.4,y),0xfff6d8,.95);mk(Math.max(.4,y)-.35,0x9fd4ff,.7);mk(.15,0xfff2c8,.6);
 for(let k=0;k<40&&G.parts.length<1300;k++){const a=yaw+rf(-.75,.75),s=rf(8,22);G.parts.push({x,y,z,vx:Math.sin(a)*s,vy:rf(-.5,1.5),vz:Math.cos(a)*s,life:rf(.3,.7),c:k%3?0xfff2c8:0x9fd4ff,g:true,ng:true})}}
function gatFP(p,vr){const want=p.local&&!p.ai&&p.alive&&p.hero==='wizard'&&p.gat&&!vr;if(!want){if(p.gatF)p.gatF.visible=false;return false}gatLoad();if(GAT.state!==2)return false;
 if(!p.gatF){const g=gatMesh();g.scale.setScalar(1.05);g.rotation.order='YXZ';g.rotation.set(-.07,.035,0);p.cam.add(g);p.gatF=g}
 setLayer(p.gatF,20+p.i);p.gatF.visible=true;const kick=p.gfire?Math.random()*.012:0;{const por=innerHeight>innerWidth*1.15;p.gatF.position.set(por?.12:.24,(por?-.36:-.33)+Math.sin(G.time*7)*.006*(p.moving||0)+kick*.5,-.18+kick)}gatPose(p.gatF,p);return true}
function elfBash(p){if((p.cdB||0)>0||!p.alive)return;p.cdB=.7;p.anim2=1;sfx('swing');const f=fwd(p),t=p.tier;let hit=false;for(const e of G.enemies){if(e.dead||e.hidden)continue;const dx=e.x-p.x,dz=e.z-p.z,d=Math.hypot(dx,dz);if(d<2.7+(EDEF[e.type].r||0)&&(dx*f.x+dz*f.z)/(d||1)>.35){hurtEnemy(e,6+t*3,p,f.x*8,f.z*8,.5);hit=true}}
 const k=Math.floor((p.z+f.z*2.2)/T)*G.W+Math.floor((p.x+f.x*2.2)/T);if(G.g[k]===3)hitTile(k,4,p,p.x+f.x*2.2,p.z+f.z*2.2);if(hit){sfx('hit');rumble(p,90,.6)}}
function ability2(p){if(p.hero==='barbarian'){heli(p);return}if(p.hero==='elf'&&p.xbow){elfBash(p);return}if(p.hero==='wizard'&&p.gat){gatLoad();seeker(p);return}if(p.hero!=='wizard'||p.cd2>0)return;p.cd2=.5;p.anim2=1;p.staffAt=performance.now();sfx('swing');const f=fwd(p),dmg=2.5+p.tier*.6;
 {const t=p.tier,R=4.3+t*.55,maxHit=1+t,wave=2+t*1.3,kb=7+t*2.5,hits=[];
  for(const e of G.enemies){if(e.dead||e.hidden)continue;const dx=e.x-p.x,dz2=e.z-p.z,d=Math.hypot(dx,dz2);if(d>0&&d<R&&(dx*f.x+dz2*f.z)/d>(t>=4?.05:.3))hits.push([d,e,dx,dz2])}
  hits.sort((a,b)=>a[0]-b[0]);for(const [d,e,dx,dz2] of hits.slice(0,maxHit))hurtEnemy(e,d<3.4?dmg+wave:wave,p,dx/d*kb,dz2/d*kb,.5+t*.1);
  const cx=p.x+f.x*2.4,cz=p.z+f.z*2.4;ring(cx,cz,1.2+t*.35,t>=3?0xb39cff:0x9fd8ff);burst(cx,.3,cz,t>=3?0xb39cff:0xbfe8ff,14+t*6,3+t);p.shake=Math.max(p.shake,.15+t*.04);rumble(p,90,.3+t*.1)}
 for(const g of G.gens.slice())if(Math.hypot(g.x-p.x,g.z-p.z)<3.6)hurtGen(g,dmg,p);for(const c of G.chests.slice())if(Math.hypot(c.x-p.x,c.z-p.z)<3)openChest(c,p);breakAround(p.x+f.x*2,p.z+f.z*2,1,dmg,p)}
function blast(p,x,z,R){for(const e of G.enemies)if(!e.dead&&Math.hypot(e.x-x,e.z-z)<R){if(EDEF[e.type].boss)hurtEnemy(e,e.max*.04,p,undefined,undefined,0,true);else killEnemy(e,p)}for(const g of G.gens.slice())if(Math.hypot(g.x-x,g.z-z)<R)hurtGen(g,10,p);ring(x,z,R,0x80a0ff);burst(x,1,z,0x80a0ff,40,8)}
function usePotion(p){if(p.potions<=0){pmsg(p,'No potions');return}p.potions--;if(G.hh&&G.hh.head&&G.hh.head.st==='latch'&&G.hh.head.p===p)hhHeadOff('potion');blast(p,p.x,p.z,20);G.flash=1;sfx('potion');rumble(p,400,.8);
 // stronger potions as the dungeon gets deeper: monsters near you and your fellowship freeze in time (wherever they are), generators stall, flood water stops rising
 const fz=Math.min(4+G.level*.25,12),near=players.filter(q=>q.alive);let n=0;
 for(const e of G.enemies)if(!e.dead&&near.some(q=>Math.hypot(e.x-q.x,e.z-q.z)<30)){e.frz=EDEF[e.type].boss?2:Math.max(e.frz||0,fz);n++}G.genFrz=Math.max(G.genFrz||0,fz);
 let msg='Time freezes for '+Math.round(fz)+'s!';if(G.flood){const wf=Math.min(8+G.level*.3,20);G.flood.frz=Math.max(G.flood.frz||0,wf);msg+=' The water stops for '+Math.round(wf)+'s'}
 for(const q of humans())pmsg(q,msg);ring(p.x,p.z,30,0xbfeaff)}
function eat(p){if(p.pouch<=0){pmsg(p,'No stored food');return}if(p.hp>=p.max){pmsg(p,'Health is full');return}const fh=Math.max(50,Math.round(150*growth()));p.pouch--;p.hp=Math.min(p.max,p.hp+fh);pmsg(p,'Ate stored food: +'+fh);sfx('food')}

// ---------- updates
function updatePlayer(p,dt){
 const H=p.H;if(p.msgT>0){p.msgT-=dt;if(p.msgT<=0&&p.el)p.el.msg.style.opacity=0}
 p.hurt=Math.max(0,p.hurt-dt*1.8);p.anim=Math.max(0,p.anim-dt*4);p.anim2=Math.max(0,p.anim2-dt*3.2);p.shake=Math.max(0,p.shake-dt);p.draw=Math.min(1,p.draw+dt/(H.rate*.75));
 const vr=p.i===0&&!p.ai&&renderer.xr.isPresenting;iceTick(p,dt);
 if(!p.alive){if(p===humans()[0]&&!p.net&&!p.ai)voiceTalk(voicePTT(!!readInput(p,dt).talk));syncPlayer(p,vr,dt);return}
 const client=G.net==='client';let inp;
 if(p.net){const m=p.netMe||{};inp={mx:0,mz:0,lx:0,ly:0,fire:!!m.f,a1:false,a2:false,pot:false,eat:false};if((m.fc|0)>(p.nc.fc|0)){p.fireLatch=true;p.nc.fc=m.fc|0}if(p.fireLatch&&p.cool<=0){inp.fire=true;p.fireLatch=false}
  for(const [k,f] of [['a1','a1'],['a2','a2'],['pt','pot'],['ea','eat'],['sk','shock'],['wl','wingL'],['wr','wingR'],['bl','bless']]){const v=m[k]|0;if(v>p.nc[k]){inp[f]=true}p.nc[k]=v}p._hsSafe=!!m.hs;inp.dashHold=!!m.dh;inp.hold=!!m.hd;if(Array.isArray(m.vb)&&m.vb.length===13){p.vrp=m.vb.map(x=>+x||0);p.vrpAt=G.time}else p.vrp=null;if(p.pfz>0)icy(inp);if(inMarket(p))calm(inp);p.aimPitch=typeof m.ap==='number'?clamp(m.ap,-1.3,1.3):0;p.netVR=!!m.vr;inp.fire2=!!m.f2;inp.dual=!!m.dl||p.netVR;p.aimYaw2=typeof m.ay2==='number'?m.ay2:undefined;p.aimPitch2=typeof m.ap2==='number'?clamp(m.ap2,-1.3,1.3):0;
  if(m.s===G.seed&&typeof m.x==='number'){p.x=clamp(m.x,0,G.W*T);p.z=clamp(m.z,0,G.H*T);p.yaw=+m.y||0;p.aimYaw=typeof m.ay==='number'?m.ay:p.yaw;p.moving=m.mv?1:0;p.assist=!!m.as}else if(p.spawn){p.x=p.spawn.x;p.z=p.spawn.z}}
 else{inp=readInput(p,dt);if(inp.ang&&G.angel)angelTalk(p);if(p===humans()[0])voiceTalk(voicePTT(!!inp.talk));if(p.pfz>0)icy(inp);if(inMarket(p))calm(inp);if(inp.dash)doDash(p);p.yaw-=inp.lx;p.pitch=clamp(p.pitch-inp.ly,-1.2,1.2);p.sway+=(clamp(inp.lx*6,-.25,.25)-p.sway)*Math.min(1,dt*10)}
 p.cool-=dt;p.cool2=(p.cool2||0)-dt;p.animL=Math.max(0,(p.animL||0)-dt*4);p.cd1-=dt;p.cd2-=dt;if(p.glim2>0){p.glim2-=dt;if(p.glim2<=0){p.glim2=0;p.cd1=p.H.a1cd}}if(p.fan2>0){p.fan2-=dt;if(p.fan2<=0){p.fan2=0;p.fanN=0;p.cd1=p.H.a1cd}}p.cdD=(p.cdD||0)-dt;if(p.cdS>0)p.cdS-=dt;if(p.cdB>0)p.cdB-=dt;if(p.shOff>0){p.shOff-=dt;if(p.shOff<=0&&p.local&&!p.ai)pmsg(p,'Your shield is back')}if(p.gfly){if(!G.glen){p.gfly=false;p.gAlt=0}else if(G.net!=='client'){p.gAlt=clamp((p.gAlt||0)+(inp.dashHold?7:-2.2)*dt,0,GFLY_TOP)}}
  if(p.gDust>0){p.gDust-=dt;for(let k=0;k<3;k++)spark(p.x+rf(-1.6,1.6),(p.flyH||0)+rf(.5,3.6),p.z+rf(-1.6,1.6),Math.random()<.5?0xffe080:0xfff6d0,.35)}
  if(p.hero==='barbarian'){heliTick(p,dt);if(G.net!=='client'){p.outR=!axFree(p.axR);p.outL=!axFree(p.axL)}
  // catching a heavenly axe as it flies back: a solid jolt in that hand
  if(p.local&&!p.ai&&p.haxe){if(p._oR&&!p.outR&&p.alive)rumbleHand(p,'right',120,1,true);if(p._oL&&!p.outL&&p.alive)rumbleHand(p,'left',120,1,true)}p._oR=!!p.outR;p._oL=!!p.outL}if(p.flyT>0){p.flyT-=dt;if(p.flyT<=0){p.flyT=0;pmsg(p,'Wings resting: ready again in a few seconds')}}if(p.flyCd>0)p.flyCd-=dt;if(p.local&&!p.ai&&p===humans()[0]){const wb=WBBTN.el||(WBBTN.el=document.querySelector('#tBtns [data-b=wing]'));if(wb){const on=p.hero==='valkyrie'&&p.flyH>.1&&hasU(p,32);if(wb.hidden===on)wb.hidden=!on}}if(p.wbCd){p.wbCd[0]=Math.max(0,p.wbCd[0]-dt);p.wbCd[1]=Math.max(0,p.wbCd[1]-dt)}if(p.buffT>0){p.buffT-=dt;if(p.buffT<=0){p.buff=null;if(p.charms>0&&!client&&p.alive){p.charms--;useCharm(p)}}}
 if(!p.net){
 let fx,fz;if(vr){p.cam.getWorldDirection(_v);_v.y=0;if(_v.lengthSq()<1e-4)_v.set(0,0,-1);_v.normalize();fx=_v.x;fz=_v.z}else{const f=fwd(p);fx=f.x;fz=f.z}
 const rx=-fz,rz=fx;let mx=fx*inp.mz+rx*inp.mx,mz=fz*inp.mz+rz*inp.mx;const ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml}p.mvx=mx;p.mvz=mz;p.moving+=((ml>.1?1:0)-p.moving)*Math.min(1,dt*8);
 const sp=H.speed*(p.hero==='barbarian'?1+.04*(p.tier-1):1)*(p.flyT>0?1.25:1)*(p.buff==='haste'&&p.buffT>0?1.45:1)*(p.blessT>0?1.3:1)*(p.gfly&&(p.gAlt||0)>.4?2.4:1)*floodSlow(p)*(G.wet&&wetAt(p.x,p.z)?.82:1);let vx=mx*sp,vz=mz*sp;
 if(p.dash>0){p.dash-=dt;vx=p.dx*(p.dashSp||28);vz=p.dz*(p.dashSp||28);spark(p.x,1,p.z,0x9fffa0,.3)}
 const steps=Math.max(1,Math.ceil(Math.hypot(vx,vz)*dt/.35));
 for(let s=0;s<steps;s++){p.x+=vx*dt/steps;p.z+=vz*dt/steps;
  if(p.keys>0&&!client){const r=H.rad+.2,i0=Math.floor((p.x-r)/T),i1=Math.floor((p.x+r)/T),j0=Math.floor((p.z-r)/T),j1=Math.floor((p.z+r)/T);for(let j=j0;j<=j1&&p.keys>0;j++)for(let i=i0;i<=i1&&p.keys>0;i++)if(i>=0&&j>=0&&i<G.W&&j<G.H&&G.g[j*G.W+i]===2)openDoor(j*G.W+i,p,true)}
  collide(p,H.rad)}
 for(const g of G.gens){const dx=p.x-g.x,dz2=p.z-g.z,d=Math.hypot(dx,dz2),m=H.rad+1.05;if(d<m&&d>1e-4){p.x=g.x+dx/d*m;p.z=g.z+dz2/d*m}}
 if(ml>.1)p.bob+=dt*sp*2.2;}
 p.holdNow=!!inp.hold;if(soulNear(p))inp.a1=false;if(!client)soulTick(p,!!inp.hold,dt);
 if(client){clientLocal(p,inp,dt);syncPlayer(p,vr,dt);return}
 p.dualIn=!!inp.dual;if(p.hero==='wizard'&&p.gat)gatSpin(p,!!inp.fire&&p.alive,dt);if(inp.fire&&p.cool<=0)fire(p);if(p.hero==='barbarian'&&p.haxe){if(inp.fire2)barbThrow(p,'L')}else if(inp.fire2&&(p.cool2||0)<=0&&(valkDual(p)||valkFlat(p)))fireLeft(p);if(inp.a1)ability1(p);if(inp.a2)ability2(p);if(inp.shock&&p.hero==='barbarian')barbShock(p);if(inp.bless)angelFlight(p);if(inp.wingL)wingBlade(p,-1);if(inp.wingR)wingBlade(p,1);if(inp.pot)usePotion(p);if(inp.eat)eat(p);
 if(G.time-p.lastHit>(H.sec==='shield'?2.5:3.5))p.shield=Math.min(p.smax,p.shield+p.smax*(H.sec==='shield'?.16:.1)*dt);
 if(H.sec==='shield'){if(G.time-p.lastHit>4)p.hp=Math.min(p.max,p.hp+4*growth()*dt)}
 else if(G.transT<=0&&!inMarket(p))p.hp-=.6*clamp(p.max/H.hp,.5,1)*clamp(p.moving,0,1)*dt;/* a slow trickle, only while you walk */
 if(p.hp<p.max*.2&&p.pouch>0&&!p.ai){eat(p)}
 if(p.net&&p.dash>0)p.dash-=dt;
 if(p.hp<=0){p.hp=1;hurtPlayer(p,999)}
 if(p.local){if(p.hp<p.max*.1&&G.time>p.nextDie){p.nextDie=G.time+20;p.nextWarn=G.time+10;say(H.name+' is about to die!',true)}
  else if(p.hp<p.max*.25&&G.time>p.nextWarn){p.nextWarn=G.time+25;say(H.name+' needs food, badly!',true)}}
 // pickups, pulled toward you when close
 for(const it of G.items){if(it.gone)continue;let dx=p.x-it.x,dz2=p.z-it.z;const d=Math.hypot(dx,dz2);
  if(d<3.2&&d>.05&&!(it.type==='potion'&&p.potions>=potCap(p))){const pull=Math.min(d,7*dt);it.x+=dx/d*pull;it.z+=dz2/d*pull;it.mesh.position.x=it.x;it.mesh.position.z=it.z}
  if(d>1.25)continue;
  if(it.type==='food'){if(p.hp>=p.max-Math.max(15,p.max*.12)&&p.pouch<foodCap(p)){p.pouch++;pmsg(p,`Food stored for later (${p.pouch}/${capTxt(foodCap(p))})`)}else{const fh=Math.max(50,Math.round(150*growth()));p.hp=Math.min(p.max,p.hp+fh);pmsg(p,'Food: +'+fh+' health')}sfx('food')}
  else if(it.type==='potion'){if(p.potions>=potCap(p))continue;p.potions++;pmsg(p,'Potion');sfx('key')}
  else if(it.type==='charm'){if(p.buffT>0&&(p.charms|0)<charmCap(p)){p.charms=(p.charms|0)+1;pmsg(p,`Charm saved: it starts when this one ends (${p.charms}/${capTxt(charmCap(p))})`);sfx('key')}else useCharm(p)}
  else if(it.type==='key'){p.keys++;pmsg(p,'Key: opens doors and golden chests');sfx('key')}
  else{p.score+=100;if(G.treasure)p.tgold+=100;sfx('gold');burst(it.x,.6,it.z,0xffd24a,10,3)}
  it.gone=true;G.lg.remove(it.mesh);if(p.local)rumble(p,40,.22)}
 for(const c of G.chests.slice())if(Math.hypot(c.x-p.x,c.z-p.z)<H.rad+(c.big?1.3:.75))openChest(c,p,true);
 if(G.glen){if(p===players[0]&&G.transT<=0){const need=players.filter(q=>!q.ai&&q.alive&&!q.puppet),on=need.filter(q=>Math.hypot(q.x-G.exit.x,q.z-G.exit.z)<GLENHOLE+1.1&&!((q.flyH||0)>1.5));if(on.length){G.glenOn=(G.glenOn||0)+dt;if(on.length<need.length&&G.time-(G.glenMsg||-9)>2.5){G.glenMsg=G.time;for(const q of on)pmsg(q,'Waiting for everyone at the edge of the hole ('+on.length+'/'+need.length+')')}if(on.length===need.length&&G.glenOn>.5){G.glenOn=0;exitReached()}}else G.glenOn=0}}
 else if(!p.ai&&G.transT<=0&&!G.exitLocked&&Math.hypot(p.x-G.exit.x,p.z-G.exit.z)<1.7)exitReached();
 syncPlayer(p,vr,dt);
}
function vrPose(p){if(!(p.i===0&&p.local&&renderer.xr.isPresenting)){if(p.local)p.vrp=null;return}const c=p.cam,q=v=>Math.round(v*100);
 _v.setFromMatrixColumn?_v.set(0,0,-1).applyQuaternion(c.quaternion):_v.set(0,0,-1);const hy=Math.atan2(-_v.x,-_v.z),hp=Math.asin(clamp(_v.y,-1,1));
 const L=XR.left,Rr=XR.right,yo=p._sy||0;p.vrp=[q(c.position.x),q(c.position.y+yo),q(c.position.z),L?q(L.position.x):0,L?q(L.position.y+yo):0,L?q(L.position.z):0,Rr?q(Rr.position.x):0,Rr?q(Rr.position.y+yo):0,Rr?q(Rr.position.z):0,q(hy),q(hp),L?1:0,Rr?1:0];p.vrpAt=G.time}
function syncPlayer(p,vr,dt){vrPose(p);let sy=0;if(vr&&COMF.seat){const hy=p.cam.position.y;if(hy>.3){p._hy=p._hy==null?hy:p._hy+(hy-p._hy)*Math.min(1,(dt||.016)*.2);sy=clamp(1.68-p._hy,0,1.2)}}else p._hy=null;if(vr){sy+=(COMF.hAdj||0)/100+(p._lift||0)}else p._lift=null;p._sy=sy;p.flyH=(p.flyH||0)+((p.gfly?(p.gAlt||0):(p.flyT>0)?Math.min(2.1,WALLH-p.H.eye-.55):0)-(p.flyH||0))*Math.min(1,(dt||.016)*4);p.dolly.position.set(p.x,sy+swimTick(p,dt)+p.flyH-(p.fallY||0),p.z);p.dolly.rotation.y=p.yaw;
 if(!vr&&p.local){p.cam.rotation.x=p.pitch;const sh=p.shake*(SAFE.on?.06:.25);p.cam.position.set(rf(-sh,sh),p.H.eye+Math.sin(p.bob)*.05+rf(-sh,sh),0);const f=p.dash>0?88:75;if(Math.abs(p.cam.fov-f)>.1){p.cam.fov+=(f-p.cam.fov)*Math.min(1,dt*12);p.cam.updateProjectionMatrix()}p.vm.root.rotation.y=p.sway;p.vm.root.position.x=Math.sin(p.bob*.5)*.012}
 if(p.local){p.vm.update(p,G.time);p.vm.root.visible=vr||!FP_OK;if(!vr&&p._vmL!==p.tier){setLayer(p.vm.root,20+p.i);p._vmL=p.tier}}else p.vm.root.visible=false;/* allies' first-person weapons never show in the world */
 const b=p.body;b.root.position.set(p.x,(p.flyH>.02?p.flyH+Math.sin(G.time*4+p.i)*.06:p.swimY>.05?p.swimY+Math.sin(G.time*2.4+p.i)*.05:Math.abs(Math.sin(G.time*8))*.04*p.moving)-(p.fallY||0),p.z);if(p.hero==='valkyrie')wingTick(p,dt||.016);b.model.rotation.y=p.yaw+PI;b.anim(p.moving,G.time,p.anim);if(H3D[p.hero]&&G&&G.lg)h3dTick(p,dt||.016);
 const fl=1+Math.sin(G.time*13+p.i)*.05+Math.sin(G.time*29)*.04;p.light.position.set(p.x+Math.sin(p.yaw+.8)*.3,2.6,p.z+Math.cos(p.yaw+.8)*.3);const staffLit=p.hero==='wizard'&&(p.holy||p.aim3d);p.light.intensity=(p.alive?(p.local?1.15:.7):.3)*fl*(staffLit?1.7:1);p.light.distance=(p.local?22:14)*(staffLit?1.6:1);if(staffLit&&p.light.color)p.light.color.setHex(0xbfe4ff);
 if(p.bubble){p.bubble.position.set(p.x,0,p.z);{const k=wizR(p)/3.6;p.bubble.visible=p.alive&&k>0;p.bubble.scale.set(k||1e-3,k||1e-3,k||1e-3)}
  if(p.alive&&p.tier>=5&&G.net!=='client'&&dt){for(const q of players)if(q.alive&&q.hp<q.max&&Math.hypot(q.x-p.x,q.z-p.z)<wizR(p)){q.hp=Math.min(q.max,q.hp+q.max*.012*dt);if(Math.random()<dt*3)burst(q.x,1+Math.random(),q.z,0x60ff90,3,1.2)}}}
 if(vr)p.vm.root.visible=!VRART.on;
 if(vr&&XR.right&&p.vm.root.parent!==XR.right){XR.right.add(p.vm.root);p.vm.root.position.set(-p.vm.hand[0],-p.vm.hand[1],-p.vm.hand[2]);setLayer(p.vm.root,0)}}
function spawnFromGens(dt){if(G.transT>0)return;if(G.genFrz>0){G.genFrz-=dt;return}for(const g of G.gens){g.t-=dt;if(Math.random()<dt*4)G.parts.push({x:g.x+rf(-.4,.4),y:.7,z:g.z+rf(-.4,.4),vx:0,vy:rf(1,2.5),vz:0,life:rf(.5,1),c:EDEF[g.type].gen,g:true,ng:true});
 if(g.t>0)continue;g.t=g.rate*rf(.7,1.3);if(G.enemies.length>=G.cap)continue;const n=nearest(g);if(!n||n.d>(G.deathCalm?9:42))continue;const a=Math.random()*TAU;spawnEnemy(g.type,g.x+Math.cos(a)*1.5,g.z+Math.sin(a)*1.5)}}
function updateEnemies(dt){cloneTick(dt);const W=G.W,E=G.enemies,wiz=players.filter(p=>p.alive&&(p.hero==='wizard'||p.soulT>0)),kd=Math.pow(.02,dt);
 for(let k=0;k<E.length;k++){const e=E[k];if(e.dead)continue;const D0=EDEF[e.type];if(D0.boss){if(D0.uni){e.flash-=dt;uniAI(e,dt)}else if(D0.hh)hhAI(e,dt);else bossAI(e,dt);continue}if(D0.egg){eggAI(e,dt);continue}if(e.frz>0){e.frz-=dt;if(e.frz<=0)e.stone=0;continue}if(D0.lavam!==undefined&&lavamTick(e,dt))continue;if(D0.rat){ratAI(e,dt);continue}if(D0.sk3){if(e.riseT===undefined)e.riseT=D0.rise||0;if(e.riseT>0){e.riseT-=dt;e.flash-=dt;continue}}e.atk-=dt;e.stun-=dt;e.flash-=dt;
  if(e.kx||e.kz){e.x+=e.kx*dt;e.z+=e.kz*dt;e.kx*=kd;e.kz*=kd;if(Math.abs(e.kx)+Math.abs(e.kz)<.1)e.kx=e.kz=0}
  if(D0.water&&waterAI(e,dt))continue;
  if(D0.blink){e.blink-=dt;if(e.blink<=0){e.hidden=!e.hidden;e.blink=e.hidden?rf(1,1.6):rf(1.8,2.8);burst(e.x,1.4,e.z,0xc070ff,8,2)}}
  const n=cloneTarget(e)||nearest(e);const ox=e.x,oz=e.z;
  if(n&&e.stun<=0){let tx=n.p.x,tz=n.p.z,flee=false;
   if(D0.lob&&n.d<7)flee=true;
   if(n.p.glim){if(n.d>1.3){tx=n.p.x;tz=n.p.z}else{tx=e.x;tz=e.z}}
   else if(!flee&&!(D0.lob&&n.d<11&&los(e.x,e.z,n.p.x,n.p.z))){const ti=Math.floor(e.x/T),tj=Math.floor(e.z/T),id=tj*W+ti,d0=(ti>=0&&tj>=0&&ti<W&&tj<G.H)?G.dist[id]:65535;
    const lk=G.spireLink.size?G.spireLink.get(id):undefined;
    if(lk!==undefined&&G.dist[lk]<d0){tx=ti*T+T/2;tz=tj*T+T/2}
    else if(d0>1&&d0<65535){let best=d0,bi=-1,bj=-1;for(const [a,b] of N8){const ni=ti+a,nj=tj+b;if(blk(ni,nj))continue;if(a&&b&&(blk(ti+a,tj)||blk(ti,tj+b)))continue;const v=G.dist[nj*W+ni];if(v<best){best=v;bi=ni;bj=nj}}if(bi>=0){tx=bi*T+T/2+rf(-.8,.8);tz=bj*T+T/2+rf(-.8,.8)}}
    else if(d0===65535){tx=e.x;tz=e.z}}
   else if(!flee){tx=e.x;tz=e.z}
   let dx=tx-e.x,dz2=tz-e.z;if(flee){dx=e.x-n.p.x;dz2=e.z-n.p.z}const dl=Math.hypot(dx,dz2);
   if(dl>.05){const s=D0.speed*G.spd*(e.hidden?1.4:1)*(G.flood&&G.flood.h>.4?(e.type==='naga'?1.6:D0.water?1:.85):1)*dt;e.x+=dx/dl*s;e.z+=dz2/dl*s}
   const fx=n.p.x-e.x,fz=n.p.z-e.z;e.rot=Math.atan2(flee||dl<.05?fx:dx,flee||dl<.05?fz:dz2);
   if(D0.shoots&&(e.fire-=dt)<=0){e.fire=rf(1.8,3.2);if(n.d<18&&los(e.x,e.z,n.p.x,n.p.z)){const l=Math.hypot(fx,fz)||1;G.eproj.push({x:e.x+fx/l*.6,y:1.5,z:e.z+fz/l*.6,vx:fx/l*13,vz:fz/l*13,life:2.2});sfx('fireball')}}
   if(D0.lob&&(e.fire-=dt)<=0){e.fire=rf(2,3.2);if(n.d<16){const tt=1.1,vy=14*tt/2;G.rocks.push({x:e.x,y:1.4,z:e.z,vx:(n.p.x-e.x)/tt,vy,vz:(n.p.z-e.z)/tt,spin:0});sfx('lob')}}}
  const i=Math.floor(e.x/T),j=Math.floor(e.z/T);if(i>=0&&j>=0&&i<W&&j<G.H){for(let o=G.head[j*W+i];o>=0;o=G.nxt[o]){if(o===k)continue;const f=E[o];if(!f||f.dead)continue;const dx=e.x-f.x,dz2=e.z-f.z,d2=dx*dx+dz2*dz2;if(d2<.72&&d2>1e-6){const d=Math.sqrt(d2),pu=(.85-d)*.5;e.x+=dx/d*pu;e.z+=dz2/d*pu}}}
  collide(e,D0.r);
  if(G.wet&&e.type==='spiderling'&&wetAt(e.x,e.z)&&!wetAt(ox,oz)){e.x=ox;e.z=oz}
  if(G.spires.length&&!D0.boss)spireMove(e,false);
  if(!D0.death)for(const w of wiz){const R=w.soulT>0?Math.max(2.4,wizR(w)):wizR(w),dx=e.x-w.x,dz2=e.z-w.z,d=Math.hypot(dx,dz2);if(w.hero==='wizard'&&w.soulT>0&&d<R+.5&&G.net!=='client'){killEnemy(e,w);break}if(wizPass(e,w))continue;if(d<R&&d>1e-4){e.x=w.x+dx/d*R;e.z=w.z+dz2/d*R;collide(e,D0.r)}}
  if(e.dead)continue;
  e.moving+=((Math.hypot(e.x-ox,e.z-oz)>dt*.5?1:0)-e.moving)*Math.min(1,dt*8);
  if(!(D0.water&&(e.hidden||G.time-(e.riseAt||-9)<1)))for(const p of players){if(!p.alive)continue;if(G.wet&&e.type==='spiderling'&&wetAt(p.x,p.z))continue;const dx=e.x-p.x,dz2=e.z-p.z,d=Math.hypot(dx,dz2),m=p.H.rad+D0.r;if(d>=m)continue;
   if(D0.death){const am=70*dt;hurtPlayer(p,am/G.dmgScale);e.drained+=am;if(Math.random()<.3)spark(p.x,1.3,p.z,0xff2020,.4);sfx('drain');if(e.drained>=220){e.dead=true;burst(e.x,1.5,e.z,0x403848,20,3)}if(d>1e-4){e.x=p.x+dx/d*m;e.z=p.z+dz2/d*m}break}
   if(D0.kami){hurtPlayer(p,D0.touch);e.dead=true;burst(e.x,1.2,e.z,D0.burst,8);break}
   if(e.atk<=0&&!(p.flyT>0)){hurtPlayer(p,D0.touch);e.atk=.75}if(d>1e-4){e.x=p.x+dx/d*m;e.z=p.z+dz2/d*m}}
 }}
function updateProj(dt){
 for(const b of G.proj){if(b.dead)continue;if(b.feather){featherTick(b,dt);continue}b.spin+=dt*16;b.life-=dt;if(b.life<=0){b.dead=true;continue}
  if(b.home){if(!b.tg||b.tg.dead||b.tg.hidden){b.tg=null;let bd=18;const sp=Math.hypot(b.vx,b.vz)||1;for(const e of G.enemies){if(e.dead||e.hidden||EDEF[e.type].boss)continue;const dx=e.x-b.x,dz=e.z-b.z,d=Math.hypot(dx,dz);if(d<bd&&(dx*b.vx+dz*b.vz)/(d*sp)>.35){bd=d;b.tg=e}}}
   if(b.tg){const sp=Math.hypot(b.vx,b.vz)||1,dx=b.tg.x-b.x,dz=b.tg.z-b.z,d=Math.hypot(dx,dz)||1,k=Math.min(1,dt*7);b.vx+=(dx/d*sp-b.vx)*k;b.vz+=(dz/d*sp-b.vz)*k;const n=Math.hypot(b.vx,b.vz)||1;b.vx*=sp/n;b.vz*=sp/n}}
  if(b.hunt){const sp=b.speed||15;if(b.st>0)b.st-=dt;else if(b.seek){const o=b.owner,f=o?fwd(o):{x:0,z:0};let tg=null,bd=18;for(const e of G.enemies){if(e.dead||e.hidden||EDEF[e.type].boss||(b.hit&&b.hit.includes(e)))continue;const d=Math.hypot(e.x-b.x,e.z-b.z);if(d>=bd)continue;if(o){const ex=e.x-o.x,ez=e.z-o.z,el=Math.hypot(ex,ez)||1;if((ex*f.x+ez*f.z)/el<.42)continue}bd=d;tg=e}
    if(tg){const d=bd||1,k=Math.min(1,dt*5);b.vx+=((tg.x-b.x)/d*sp-b.vx)*k;b.vz+=((tg.z-b.z)/d*sp-b.vz)*k;const n=Math.hypot(b.vx,b.vz)||1;b.vx*=sp/n;b.vz*=sp/n}}
   if(b.seek)b.y+=(1.25-b.y)*Math.min(1,dt*3);if(Math.random()<.5)spark(b.x,b.y,b.z,0xffe8a0,.3)}
  if(b.kind==='bolt'&&Math.random()<.7)spark(b.x,b.y,b.z,b.tint,.25);else if(b.glow&&b.tier>=3&&Math.random()<.6)spark(b.x,b.y,b.z,b.glow,.35);
  for(let s=0;s<2&&!b.dead;s++){b.x+=b.vx*dt/2;b.z+=b.vz*dt/2;if(b.vy){b.y+=b.vy*dt/2;if(b.y<.06||b.y>WALLH-.08){b.dead=true;burst(b.x,clamp(b.y,.1,WALLH-.2),b.z,b.kind==='bolt'?b.tint:0xffd080,6,2);break}}const ti=Math.floor(b.x/T),tj=Math.floor(b.z/T);if(blk(ti,tj)&&b.hunt){{const k=tj*G.W+ti;if(G.g[k]===3)hitTile(k,b.dmg,b.owner,b.x,b.z)}b.x-=b.vx*dt/2;b.z-=b.vz*dt/2;if(blk(Math.floor((b.x+b.vx*dt)/T),Math.floor(b.z/T)))b.vx=-b.vx;if(blk(Math.floor(b.x/T),Math.floor((b.z+b.vz*dt)/T)))b.vz=-b.vz;spark(b.x,b.y,b.z,0xffe0a0,.3);continue}if(blk(ti,tj)){b.dead=true;burst(b.x,b.y,b.z,b.kind==='bolt'?b.tint:0xffd080,6,2);if(ti>=0&&tj>=0&&ti<G.W&&tj<G.H)hitTile(tj*G.W+ti,b.dmg*(b.kind==='axe'?2:1),b.owner,b.x,b.z);break}hitTest(b);if(!b.dead&&b.kind==='bolt'&&b.owner&&b.owner.hero==='wizard'&&hasU(b.owner,128))healShot(b);if(!b.dead&&G.orbs&&G.orbs.length)for(const f of G.orbs){if(f.dead||Math.hypot(f.x-b.x,f.z-b.z)>.8+b.r*.4||Math.abs((b.y||1.3)-f.y)>1.2)continue;f.dead=true;burst(f.x,f.y,f.z,0xff4020,14,3.5);sfx('hit');if(b.owner)b.owner.score+=25;if(--b.pierce<0){b.dead=true;break}}}}
 for(const f of G.eproj){if(f.dead)continue;f.life-=dt;f.x+=f.vx*dt;f.z+=f.vz*dt;if(Math.random()<.6)spark(f.x,f.y,f.z,0xff6020,.3);if(f.life<=0||blk(Math.floor(f.x/T),Math.floor(f.z/T))){f.dead=true;burst(f.x,f.y,f.z,0xff7020,6,2);continue}
  for(const w of players)if(w.alive&&(w.hero==='wizard'||w.soulT>0)&&Math.hypot(f.x-w.x,f.z-w.z)<wizR(w)){f.dead=true;burst(f.x,f.y,f.z,0x9fd8ff,8,2)}
  if(f.dead)continue;for(const p of players)if(p.alive&&Math.hypot(f.x-p.x,f.z-p.z)<p.H.rad+.3){hurtPlayer(p,14);f.dead=true;burst(f.x,f.y,f.z,0xff7020,10,3);break}}
 for(const r of G.rocks){if(r.dead)continue;r.vy-=14*dt;r.x+=r.vx*dt;r.y+=r.vy*dt;r.z+=r.vz*dt;r.spin+=dt*8;
  if(r.y<=.25){r.dead=true;burst(r.x,.3,r.z,0x8a8078,10,3);sfx('thud');for(const p of players)if(p.alive&&Math.hypot(r.x-p.x,r.z-p.z)<1.4)hurtPlayer(p,15)}}}
// Wing Knife Throw: while she flies, a wing sweeps forward and flings a feather blade; it falls, sticks where it lands and explodes a moment later.
// One wing at a time (a throw from one blocks the other for a breath), each wing cools for 5 seconds
const WB_CD=5,WBBTN={el:null};
function wingBlade(p,sd){if(p.hero!=='valkyrie'||!p.wings||!hasU(p,32)||!p.alive||!(p.flyH>.1))return;const k=sd<0?0:1;p.wbCd=p.wbCd||[0,0];p.wbAt=p.wbAt||[-9,-9];
 if(p.wbCd[k]>0){if(p.local&&!p.ai&&!(G.time-(p._wbMsg||-9)<1.5)){p._wbMsg=G.time;pmsg(p,(sd<0?'Left':'Right')+' wing ready in '+Math.ceil(p.wbCd[k])+'s')}return}
 if(G.time-Math.max(p.wbAt[0],p.wbAt[1])<.4)return;p.wbCd[k]=WB_CD;p.wbAt[k]=G.time;
 const f=fwd(p),rx=-f.z,rz=f.x,t=p.tier,y=(p.flyH||0)+1.75,sp=17,ox=p.x+rx*sd*.75-f.x*.2,oz=p.z+rz*sd*.75-f.z*.2;
 G.proj.push({kind:'knife',feather:1,x:ox,y,z:oz,vx:(f.x+rx*sd*.1)*sp,vz:(f.z+rz*sd*.1)*sp,vy:1.5,owner:p,hit:null,spin:0,tint:0xffffff,glow:0xfff0c0,tier:Math.max(3,t),speed:sp,dmg:4+t*1.5,pierce:99,life:6,r:.6,knock:2,scale:1,ksc:1.5});
 sfx('swing');sfx('knife');spark(ox,y,oz,0xfff4d0,.6);if(p.local)rumble(p,120,.5)}
function featherTick(b,dt){if(b.stuck>0){b.stuck-=dt;if(Math.random()<.5)spark(b.x+rf(-.1,.1),b.y+.3,b.z+rf(-.1,.1),0xfff0c0,.25);if(b.stuck<=0){b.dead=true;const t=b.tier,Rr=3.2+t*.25,dm=14+t*5;
   burst(b.x,.8,b.z,0xfff2c8,26,5);burst(b.x,.5,b.z,0xffc860,14,3);ring(b.x,b.z,Rr,0xffe8a0);sfx('slam');shake(.15);
   for(const e of G.enemies){if(e.dead||e.hidden)continue;const dx=e.x-b.x,dz=e.z-b.z,d=Math.hypot(dx,dz);if(d<Rr)hurtEnemy(e,dm*(EDEF[e.type].boss?.5:1),b.owner,dx/(d||1)*8,dz/(d||1)*8,.6)}}return}
 b.vy-=12*dt;for(let s2=0;s2<2&&!b.dead;s2++){const nx=b.x+b.vx*dt/2,nz=b.z+b.vz*dt/2;b.y+=b.vy*dt/2;
  if(blk(Math.floor(nx/T),Math.floor(nz/T))){b.stuck=1.1;b.vx*=1e-4;b.vz*=1e-4;b.vy=0;b.y=Math.max(.3,b.y);sfx('clang');return}b.x=nx;b.z=nz;
  if(b.y<=.12){b.stuck=1.1;b.vx*=1e-4;b.vz*=1e-4;b.vy=0;b.y=.12;burst(b.x,.1,b.z,0xc8b8a0,6,2);sfx('thud');return}hitTest(b)}}
function shake(a){for(const q of humans())q.shake=Math.max(q.shake||0,a)}
// Healing Shots: a Wizard's bolt that meets a hurt friend mends them instead of flying on
function healShot(b){for(const q of players){if(q===b.owner||!q.alive||q.hp>=q.max||Math.hypot(q.x-b.x,q.z-b.z)>q.H.rad+.35||Math.abs((b.y||1.3)-1.2)>1.3)continue;q.hp=Math.min(q.max,q.hp+q.max*(b.gat?.012:.06));b.dead=true;burst(b.x,b.y||1.3,b.z,0x8affb0,b.gat?4:12,2);if(!b.gat||Math.random()<.2)sfx('heal');return}}
function boltBurst(b,e0){const R=2.2+b.tier*.45,st=b.tier>=4?1.2+(b.tier-4)*.8:0;ring(e0.x,e0.z,R,b.tier>=4?0x9fe8ff:0xc8a0ff);burst(e0.x,1.2,e0.z,b.tier>=4?0xbff4ff:0xd8b0ff,16,4);
 for(const e of G.enemies){if(e===e0||e.dead||e.hidden||EDEF[e.type].boss)continue;const d=Math.hypot(e.x-e0.x,e.z-e0.z);if(d<R)hurtEnemy(e,b.dmg*.6,b.owner,(e.x-e0.x)/(d||1)*2,(e.z-e0.z)/(d||1)*2,st)}}
// the Wizard's shield: [radius, share of monsters it lets in] for power levels 1-5 (none at level 1, then 1 in 3, 1 in 5, 1 in 8, 1 in 15)
const WIZSH=[[0,1],[2.2,.33],[2.7,.2],[3.2,.125],[3.6,.065]];
const wizR=w=>w.hero==='wizard'?(w.shOff>0?0:WIZSH[clamp(w.tier,1,5)-1][0]):2.4,wizPass=(e,w)=>w.hero==='wizard'?(e.passR===undefined?.5:e.passR)<WIZSH[clamp(w.tier,1,5)-1][1]:e.pass;
function hitTest(b){const ti=Math.floor(b.x/T),tj=Math.floor(b.z/T);
 if(G.lcr&&lcrHit(b))return;
 if(G.hh&&G.hh.head&&hhHeadShot(b)){b.dead=true;return}
 {const Hm=G.hammer;if(Hm&&Hm.owner&&!Hm.owner.dead&&Hm.d>.8&&Math.hypot(b.x-Hm.x,b.z-Hm.z)<1.0+b.r&&Math.abs((b.y||1.4)-Hm.y)<1.3){HEADOK=true;hurtEnemy(Hm.owner,3,b.owner,undefined,undefined,0,true);HEADOK=false;burst(Hm.x,Hm.y,Hm.z,0xffd080,12,4);spark(Hm.x,Hm.y,Hm.z,0xffffff,.3);sfx('clang');b.dead=true;
  const p=b.owner;if(p&&p.local&&!p.ai&&G.time-(p.hamMsg||-99)>20){p.hamMsg=G.time;pmsg(p,'You hit his hammer! That hurts him (worth 3 hits)')}return}}
 for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const i=ti+a,j=tj+c;if(i<0||j<0||i>=G.W||j>=G.H)continue;for(let k=G.head[j*G.W+i];k>=0;k=G.nxt[k]){const e=G.enemies[k];if(!e||e.dead||e.hidden)continue;if(EDEF[e.type].rat){if(Math.abs((b.y||1.3)-((e.y||0)+.45))>.9)continue}else if(b.vy&&(b.y>tallOf(e)+.35||b.y<-.3))continue;const rr=b.r+EDEF[e.type].r,dx=e.x-b.x,dz2=e.z-b.z;if(dx*dx+dz2*dz2>rr*rr)continue;if(b.hit&&b.hit.includes(e))continue;(b.hit||(b.hit=[])).push(e);const vl=Math.hypot(b.vx,b.vz)||1;
 if(EDEF[e.type].hh){hurtEnemy(e,b.dmg,b.owner);const iy=clamp(b.y||1.4,.6,3.8);burst(b.x,iy,b.z,G.boss&&G.boss.ph===1?0xc0c0c0:0xff4020,8,3);spark(b.x,iy,b.z,0xffffff,.25);b.dead=true;return}
 if(EDEF[e.type].uni){hurtEnemy(e,b.dmg,b.owner);if(b.heal&&b.owner&&b.owner.alive)b.owner.hp=Math.min(b.owner.max,b.owner.hp+b.owner.max*.008);const dl=Math.hypot(b.x-e.x,b.z-e.z)||1,iy=clamp(b.y||1.4,.6,3.4);burst(b.x,iy,b.z,0xff7030,8,3);spark(b.x,iy,b.z,0xffffff,.25);b.dead=true;return}
 if(EDEF[e.type].boss){const h=tsHead(e);if(Math.hypot(b.x-h.x,b.z-h.z)>1.25+b.r||Math.abs((b.y||1.4)-h.y)>.95){tsClink(e,b);b.dead=true;return}HEADOK=true;hurtEnemy(e,b.dmg,b.owner);HEADOK=false;if(b.heal&&b.owner&&b.owner.alive)b.owner.hp=Math.min(b.owner.max,b.owner.hp+b.owner.max*.008);burst(h.x,h.y,h.z,0xff5030,10,3.5);spark(h.x,h.y,h.z,0xffffff,.3);b.dead=true;return}
 hurtEnemy(e,b.dmg,b.owner,b.vx/vl*b.knock,b.vz/vl*b.knock,b.stun);if(b.heal&&b.owner&&b.owner.alive){const o=b.owner;o.hp=Math.min(o.max,o.hp+o.max*.008);if(Math.random()<.5)burst(o.x,1.3,o.z,0xffe0a0,3,1)}if(b.kind==='bolt'&&b.tier>=3&&!b.gat)boltBurst(b,e);if(EDEF[e.type].death){b.dead=true;return}
 if(EDEF[e.type].boss){const dl=Math.hypot(b.x-e.x,b.z-e.z)||1,ix=e.x+(b.x-e.x)/dl*1.7,iz=e.z+(b.z-e.z)/dl*1.7,iy=clamp(b.y||1.4,.5,3.6);burst(ix,iy,iz,b.kind==='bolt'?b.tint:0xffc070,9,3.5);spark(ix,iy,iz,0xffffff,.25);b.dead=true;return}if(--b.pierce<0){b.dead=true;return}}}
 for(const g of G.gens)if(Math.hypot(g.x-b.x,g.z-b.z)<1.1+b.r*.5){hurtGen(g,b.dmg,b.owner);b.dead=true;return}
 for(const c of G.chests)if(Math.hypot(c.x-b.x,c.z-b.z)<.8+b.r*.5){openChest(c,b.owner);b.dead=true;return}
 for(const it of G.items){if(it.gone||(it.type!=='food'&&it.type!=='potion'))continue;if(Math.hypot(it.x-b.x,it.z-b.z)>.55+b.r*.4)continue;if(Math.hypot(it.x-b.owner.x,it.z-b.owner.z)<2.2)continue;it.gone=true;G.lg.remove(it.mesh);b.dead=true;
  if(it.type==='food'){burst(it.x,.4,it.z,0x8a3a1c,14,3);if(!b.owner.ai){say(b.owner.H.name+' shot the food!',true);pmsg(b.owner,'You shot the food!')}}else{sfx('potion');blast(b.owner,it.x,it.z,7)}return}}
function updateParts(dt){seekTick(dt);for(const q of G.parts){q.life-=dt;if(!q.ng)q.vy-=14*dt;q.x+=q.vx*dt;q.y=Math.max(.05,q.y+q.vy*dt);q.z+=q.vz*dt}G.parts=G.parts.filter(q=>q.life>0);
 for(const f of G.fx){f.t+=dt;const k=f.t/f.dur;f.m.scale.setScalar(.5+k*f.r);f.m.material.opacity=Math.max(0,.9*(1-k))}G.fx=G.fx.filter(f=>{if(f.t>=f.dur){scene.remove(f.m);f.m.geometry.dispose();f.m.material.dispose();return false}return true});
 const hs=humans().filter(p=>p.alive),ref=hs.length?hs:[G.start];for(const r of ref){if(!r)continue;while(G.embers.length<ref.length*45)G.embers.push({x:r.x+rf(-9,9),y:rf(0,WALLH),z:r.z+rf(-9,9),vy:rf(.1,.5),ph:Math.random()*9,c:Math.random()<.5?[1,.45,.12]:[.5,.42,.35]})}
 for(const m of G.embers){m.y+=m.vy*dt;m.x+=Math.sin(G.time+m.ph)*dt*.3;if(m.y>WALLH){m.y=0;const r=ref[rnd(ref.length)];if(r){m.x=r.x+rf(-9,9);m.z=r.z+rf(-9,9)}}}
 if(G.angel)angelTick(dt);if(G.exit&&!G.exitLocked&&!G.glen&&Math.random()<dt*25)G.parts.push({x:G.exit.x+rf(-1.4,1.4),y:.3,z:G.exit.z+rf(-1.4,1.4),vx:0,vy:rf(1,3),vz:0,life:rf(.8,1.6),c:0x60ff90,g:true,ng:true})}
function animItems(dt){for(const it of G.items){if(it.gone)continue;it.mesh.rotation.y=G.time*1.3+it.ph;it.mesh.position.y=.15+Math.sin(G.time*2.5+it.ph)*.12}
 for(const g of G.gens)g.mesh.scale.setScalar(.55+.45*clamp(g.hp/g.max,0,1));
 if(G.exit){G.exit.beam.material.opacity=.12+Math.sin(G.time*3)*.05;G.exit.disc.rotation.z=G.time*1.6}
 if((G.lightT-=(dt||1/60))<=0){G.lightT=.3;assignLights()}
 for(const l of SL){const c=l.userData.c;if(c)l.intensity=1.25+Math.sin(G.time*11+c.ph)*.18+Math.sin(G.time*23+c.ph)*.1}}
// beating a boss saves your heroes (power, gear, score) so you can continue from the next level
const SAVEK='sgvr_save',SAVEF=['power','tier','score','potions','keys','holy','aim3d','soul','xbow','haxe','axe2','gat','wings','pouch','upg','carry'];
// each hero is saved on the device that plays it, with the level it reached; the newest save of a hero replaces its older one
function saveHeroes(lv,boss,list){if(!list.length)return false;try{const old=JSON.parse(localStorage.getItem(SAVEK)||'null')||{},hs=Object.assign({},old.heroes||{});
 for(const h in hs)if(hs[h]&&hs[h].lv==null){hs[h].lv=old.lv|0;hs[h].boss=old.boss}
 for(const p of list){const o={};for(const f of SAVEF)if(p[f]!==undefined)o[f]=p[f];o.lv=lv;o.boss=boss;o.t=Date.now();hs[p.hero]=o}
 let top=null;for(const h in hs)if(hs[h]&&(!top||(hs[h].lv|0)>(top.lv|0)))top=hs[h];
 localStorage.setItem(SAVEK,JSON.stringify({lv:top.lv|0,boss:top.boss,t:Date.now(),heroes:hs}));return true}catch(e){return false}}
function bossSave(lv,boss){G.ckLv=lv;ckptTake(players);if(saveHeroes(lv,boss,humans().filter(p=>!p.puppet)))for(const q of humans())pmsg(q,'Save point! Next time you can continue from Level '+lv);
 G.svN=(G.svN|0)+1;G.svLv=lv;G.svBoss=boss}
// players who joined from another device save their own hero there when the host reaches a save point
function clientSaveTick(){if(G.net!=='client'||!NET.svPend)return;const sp=NET.svPend;NET.svPend=null;const me=players.filter(p=>p.local&&!p.ai);
 if(saveHeroes(sp[0],sp[1],me))for(const q of me)pmsg(q,'Save point! Your '+q.H.name+' is saved on this device: continue from Level '+sp[0]+' any time')}
function loadSave(){try{const s=JSON.parse(localStorage.getItem(SAVEK)||'null');return s&&s.lv>1?s:null}catch(e){return null}}
// ---------- when the whole party falls, nobody is sent home: after a moment everyone wakes together in the Glen, each hero back exactly as
// they were at the last save point (whatever they picked up since is lost), and the hole leads back down to that save (Level 1 if there was none).
// Solo plays exactly the same way.
function ckptTake(list){for(const p of list){const o={};for(const f of SAVEF)o[f]=p[f];p.ckpt=o}}
function partyFall(){G.wipe=3.6;const lv=G.ckLv||1;banner('The party has fallen…','You will wake in the Glen. The way down leads back to Level '+lv,3.4);say('The party has fallen',true);sfx('drain');
 for(const q of players)if(!q.ai&&!q.local)pmsg(q,'The party has fallen… you will wake in the Glen. The way down leads back to Level '+lv)}
function wakeInGlen(){const lv=G.ckLv||1;
 for(const p of players){const o=p.ckpt||{};for(const f of SAVEF)if(f in o)p[f]=o[f];p.tier=tierOf(p.power||0);p.vm.setTier(p.tier);applyGrowth(p,true);
  p.alive=true;p.hp=p.max;p.shield=p.smax||0;p.deadX=null;p.hurt=0;p.dash=0;p.soulT=0;p.tgold=0;p.body.root.visible=!(p.i===0&&renderer.xr.isPresenting)}
 G.glen=true;G.treasure=false;G.level=lv;G.glenTo=lv;G.transT=0;G.falling=false;buildLevel();$('#timer').hidden=true;
 banner('The Glen Meadow','Back as you were at your last save · the way down leads to Level '+lv,4);say('You wake in the Glen.',true);
 for(const q of players)if(!q.ai&&!q.local)pmsg(q,'You wake in the Glen, back as you were at your last save. The way down leads to Level '+lv)}
function exitReached(){G.transT=1.3;sfx('up');if(G.glen){for(const p of players)if(p.blessed===false)bless(p);G.transT=1.7;/* the fall bottoms out at ~1.4 s; level 1 starts right after so the landing feels instant */G.falling=true;for(const p of players)if(p.alive){p.fallV=0;p.fallY=0;p.fallD=Math.random()*.25}banner('Into the darkness…','',1.6);sfx('whoosh');return}if(G.treasure){for(const p of players)if(p.alive)gainPower(p,50);banner('Treasure claimed!','Your weapons grow stronger',1.6)}else banner('Level '+G.level+' cleared!','',1.4)}
function nextLevel(){if(G.lair&&!G.glen&&!G.treasure)bossSave(G.level+1,G.hell?'Hellhacker':G.lava?'the Dark Unicorn':'the Troll Spider');if(G.glen){G.glen=false;G.treasure=false;G.level=G.glenTo||1}else if(G.treasure){G.treasure=false;G.level++}else if(G.level%2===0)G.treasure=true;else G.level++;
 for(const p of players){if(!p.alive){p.alive=true;p.hp=Math.max(p.hp,p.max*.5);p.body.root.visible=!(p.i===0&&renderer.xr.isPresenting);p.shield=p.smax||0}p.dash=0}buildLevel();$('#timer').hidden=!G.treasure}
function timeUp(){G.timer=0;for(const p of players)p.score-=p.tgold;banner("Time's up!",'The treasure gold is lost · potions, food, charms and keys stay with you',2.2);G.transT=1.6}
// the treasure room's countdown: big real-gold numbers in the middle of the view (straight ahead in VR), and at 11 seconds a call to hurry to the exit
// before the gold is lost (only the gold: potions, food, charms and keys are kept)
const TT={n:null,h:null,el:null,last:'',vrT:0};
function treasureTimer(dt){const el=TT.el||(TT.el=$('#timer'));if(!el)return;const on=!!(G&&G.treasure&&!G.over&&G.timer>0),vr=renderer.xr.isPresenting;
 if(!on){if(!el.hidden)el.hidden=true;if(XR.tmr)XR.tmr.visible=false;return}
 const sec=Math.max(0,Math.ceil(G.timer)),hurry=sec<=11;
 if(hurry&&!G.hurry){G.hurry=1;sfx('clang');sfx('gen');for(const q of humans()){pmsg(q,'Hurry to the exit or the treasure gold is lost!');rumble(q,250,.7)}}
 el.hidden=vr;const key=sec+'|'+(hurry?1:0);if(!vr&&key!==TT.last){TT.last=key;{const n=TT.n||(TT.n=$('#tNum'));n.textContent=sec;n.dataset.n=sec}(TT.h||(TT.h=$('#tHurry'))).textContent=hurry?'Hurry to the exit!':'';el.classList.toggle('low',hurry)}
 if(vr&&XR.tmrC){XR.tmr.visible=true;TT.vrT-=dt||.016;if(TT.vrT<=0){TT.vrT=.08;vrTimerDraw(sec,hurry)}}}
function vrTimerDraw(sec,hurry){const c=XR.tmrC,x=c.getContext('2d'),W=c.width,Hh=c.height,t=performance.now()/1000;x.clearRect(0,0,W,Hh);
 const txt=String(sec);x.font='900 150px Cinzel, serif';x.textAlign='center';x.textBaseline='middle';const cy=hurry?92:118,tw=x.measureText(txt).width;
 // molten gold: a shine band sweeps across the numbers
 const sh=((t*.45)%1.6)-.3,g=x.createLinearGradient(W/2-tw/2,0,W/2+tw/2,0);const st=(o,c2)=>g.addColorStop(clamp(o,0,1),c2);
 st(0,'#8a5410');st(sh-.18,'#c88a1c');st(sh-.06,'#ffe9a0');st(sh,'#fffbe8');st(sh+.06,'#f4c24a');st(sh+.2,'#a86a10');st(1,'#d8962a');
 x.shadowColor='rgba(255,200,80,.85)';x.shadowBlur=26;x.fillStyle=g;x.fillText(txt,W/2,cy);x.shadowBlur=0;x.lineWidth=3;x.strokeStyle='rgba(90,50,6,.9)';x.strokeText(txt,W/2,cy);
 // sparkles and little rainbow glints, like light catching cut gold
 for(let k=0;k<7;k++){const ph=(t*1.3+k*.37)%1,a=Math.sin(ph*PI),px=W/2-tw/2+((k*97+Math.floor(t*1.3+k*.37)*53)%Math.max(1,Math.round(tw))),py=cy-55+((k*61+Math.floor(t*1.3+k*.37)*29)%110),r=4+10*a;
  x.globalAlpha=a;x.strokeStyle=k%3===0?'#bfe8ff':k%3===1?'#ffd0f0':'#fffbe6';x.lineWidth=2.2;x.beginPath();x.moveTo(px-r,py);x.lineTo(px+r,py);x.moveTo(px,py-r);x.lineTo(px,py+r);x.stroke();
  x.fillStyle='#fff';x.beginPath();x.arc(px,py,2+2*a,0,TAU);x.fill()}x.globalAlpha=1;
 if(hurry){const a=.6+.4*Math.abs(Math.sin(t*6));x.globalAlpha=a;x.font='800 40px Cinzel, serif';x.fillStyle='#ffe08a';x.shadowColor='#ff7a1a';x.shadowBlur=14;x.fillText('Hurry to the exit!',W/2,205);x.shadowBlur=0;x.globalAlpha=1}
 XR.tmr.material.map.needsUpdate=true}
function gameOver(){G.over=true;advertise();showTouch();if(document.pointerLockElement)document.exitPointerLock();say('Game over',true);
 setTimeout(()=>{$('#overSub').textContent=`The party fell on ${G.treasure?'a treasure room after level '+G.level:'level '+G.level}.`;$('#finalScores').innerHTML=players.map(p=>`<tr><td style="color:${p.H.css}">${p.H.name}${p.ai?' (ally)':''} · ${p.H.tiers[p.tier-1]}</td><td>${p.score.toLocaleString()} gold · ${p.kills} foes</td></tr>`).join('');$('#over').hidden=false;$('#againBtn').focus();if(renderer.xr.isPresenting){try{renderer.xr.getSession().end()}catch(e){}}},1400)}
function update(dt){
 G.time+=dt;if(G.bannerT>0){G.bannerT-=dt;if(G.bannerT<=0)$('#banner').classList.remove('show')}
 if(G.demo){const s=G.start;menuCam.position.set(s.x,1.8,s.z);menuCam.rotation.set(0,G.time*.12,0);animItems(dt);updateParts(dt);return}
 if(G.net==='client'){clientUpdate(dt);return}
 if(G.net==='host')hostNet(dt);
 if(G.transT>0){G.transT-=dt;if(G.falling&&G.glen)for(const p of players){if(!p.alive)continue;if((p.fallD-=dt)>0)continue;const a=Math.min(1,dt*5);p.x+=(G.exit.x-p.x)*a*.6;p.z+=(G.exit.z-p.z)*a*.6;p.fallV+=22*dt;p.fallY=Math.min(14,p.fallY+p.fallV*dt);if(p.local&&!p.ai)G.flash=0}
  if(G.transT<=0){G.falling=false;for(const p of players){p.fallY=0;p.fallV=0}nextLevel();if(XR.tmr)XR.tmr.visible=false;return}}
 if(G.treasure&&G.transT<=0&&!G.over){G.timer-=dt;treasureTimer(dt);if(G.timer<=0)timeUp()}else treasureTimer(dt);
 if((G.flowT-=dt)<=0){computeFlow();G.flowT=.25}
 buildBuckets();
 for(const p of players)updatePlayer(p,dt);heroSpace();
 spawnFromGens(dt);updateEnemies(dt);updateProj(dt);updateParts(dt);animItems(dt);
 G.enemies=G.enemies.filter(e=>!e.dead);for(const b of G.proj)if(b.glim&&!b.glimDone&&(b.dead||b.life<.04)){b.glimDone=1;b.dead=true;if(G.net!=='client'&&b.owner){const x=b.x-b.vx*.03,z=b.z-b.vz*.03;glimmer(b.owner,x,z)}}G.proj=G.proj.filter(b=>!b.dead);G.eproj=G.eproj.filter(b=>!b.dead);G.rocks=G.rocks.filter(r=>!r.dead);if(G.items.length>40)G.items=G.items.filter(i=>!i.gone);
 G.flash=Math.max(0,G.flash-dt*2.2);soulFx(dt);cloneDraw();spireTick();allyTick(dt);clientSaveTick();if(G.net!=='client')for(const q of players)doorTouch(q);
 for(const p of players)if(!p.ckpt)ckptTake([p]);
 const hs=players.filter(p=>!p.ai);if(!G.over&&!G.wipe&&hs.length&&hs.every(p=>!p.alive))partyFall();
 if(G.wipe>0){G.wipe-=dt;if(G.wipe<=0){G.wipe=0;wakeInGlen()}}
}
const ITEMGLOW={potion:[.25,.45,1],key:[.9,.7,.25],treasure:[.9,.7,.2],charm:[1,.3,.6],food:[.5,.3,.1]};
function flushAll(){K3D.n=0;for(const k in POOLS)POOLS[k].n=0;for(const k in GL)GL[k].n=0;for(const k in MPOOL)MPOOL[k].n=0;if(EELTOP)for(const P of EELTOP)P.n=0;for(const k in SKTOP)SKTOP[k].n=0;
 const put=(k,x,y,z,ry,rx,rz,s,sz,col)=>{const P=POOLS[k];if(P.n>=P.max)return;D.position.set(x,y,z);D.rotation.set(rx,ry,rz);D.scale.set(s,s,s*sz);D.updateMatrix();P.m.setMatrixAt(P.n,D.matrix);P.m.setColorAt(P.n,TC.setHex(col).convertSRGBToLinear());P.n++};
 const t=G.time;
 // Heavenly Whirlwind: both axes circle the Barbarian like helicopter blades
 for(const p of players)if(p.heliT>0&&p.alive){if(!HAXE.ok){haxeLoad();continue}D.rotation.order='YXZ';D.rotation.order='XYZ';for(let k=0;k<6;k++){const a=t*4.2+k*PI/3+p.i,R=k%2?2.1:2.9,y=k%2?1.65:1.05;const x=p.x+Math.sin(a)*R,z=p.z+Math.cos(a)*R,yy=y+Math.sin(t*3+k)*.06;put('haxe',x,yy,z,a+PI/2,t*9+k*1.3,0,(1+p.tier*.1)*.55,1,0xffffff);
   GL.halo.add(x,yy,z,.3,.27,.18);if(Math.random()<.6){const bx=x-Math.cos(a)*.35,bz=z+Math.sin(a)*.35;spark(bx+rf(-.15,.15),yy+rf(-.3,.3),bz+rf(-.15,.15),Math.random()<.5?0xffffff:0xffe8a0,.3)}}}
 tsDraw();ratDraw();lavamDraw();uniDraw(Math.min(.05,UNI.dt||.016));sk3Draw(Math.min(.05,UNI.dt||.016));hhDraw(Math.min(.05,UNI.dt||.016));
 for(const e of G.enemies){if(e.dead)continue;const D0=EDEF[e.type];if(D0.boss||D0.egg||D0.rat||D0.sk3||D0.lavam!==undefined)continue;
  if(D0.water&&drawWater(e,t))continue;
  if(e.hidden){if(Math.random()<.3)GL.spark.add(e.x+rf(-.4,.4),rf(.3,2),e.z+rf(-.4,.4),.5,.25,.7);continue}
  const fl=e.type==='ghost'||e.type==='death',y=fl?.12+Math.sin(t*3+e.ph)*.12:Math.abs(Math.sin(t*9+e.ph))*.08*e.moving;
  const rz=fl?Math.sin(t*2+e.ph)*.08:Math.sin(t*9+e.ph)*.09*e.moving,rx=.12*e.moving+(e.flash>0?-.25:0);
  const MP=MPOOL[e.type];if(MP&&MP.ok){if(MP.n<MP.max){const i=MP.n++;D.position.set(e.x,D0.water?waterY(e,t):(MSPR[e.type].f?.15+Math.sin(t*2.6+e.ph)*.12:Math.abs(Math.sin(t*8+e.ph))*.05*e.moving),e.z);D.rotation.set(0,0,0);D.scale.set(1,1,1);D.updateMatrix();MP.m.setMatrixAt(i,D.matrix);MP.yaw.array[i]=e.rot;const fl=e.flash>0,fr=e.frz>0,st=fr&&e.stone;MP.tint.array[i*3]=st?.62:fr?.6:fl?1.3:.88;MP.tint.array[i*3+1]=st?.62:fr?.88:fl?.45:.84;MP.tint.array[i*3+2]=st?.62:fr?1.35:fl?.4:.82}continue}
  put(e.type,e.x,y,e.z,e.rot,rx,rz,1,1,e.frz>0?(e.stone?0x8a8a8a:0x9fd8ff):e.flash>0?0xff6050:0xffffff);
  const s=Math.sin(e.rot),c=Math.cos(e.rot),ey=y+D0.ey,ez=D0.ez,ex=D0.ex,col=D0.eye,br=e.type==='ghost'?1.4:1.2;
  GL.eye.add(e.x+s*ez+c*ex,ey,e.z+c*ez-s*ex,col[0]*br,col[1]*br,col[2]*br);GL.eye.add(e.x+s*ez-c*ex,ey,e.z+c*ez+s*ex,col[0]*br,col[1]*br,col[2]*br);
  if(e.type==='sorcerer')GL.orb.add(e.x+c*.6+s*.3,y+2.2,e.z-s*.6+c*.3,.6,.3,.8)}
 shotLights();
 for(const b of G.proj){if(b.dead)continue;const ry=Math.atan2(b.vx,b.vz);
  if(b.kind==='axe'){if(b.alt&&!HAXE.ok)haxeLoad();if(b.alt&&HAXE.ok){D.rotation.order='YXZ';put('haxe',b.x,b.y,b.z,b.spin*1.6,PI/2,0,b.scale*.55,1,0xffffff);D.rotation.order='XYZ'}else{const vr3=renderer.xr.isPresenting;if(vr3&&!NAXE.ok)naxeLoad();if(vr3&&NAXE.ok){naxe4k();put('naxe',b.x,b.y,b.z,ry,b.spin,0,b.scale*.55,1,b.tint||0xffffff);if(b.tier>=3)GL.halo.add(b.x,b.y,b.z,.16,.12,.08)}else put(b.tier>=5?'axe5':'axe',b.x,b.y,b.z,ry,b.spin,0,b.scale*.55,1,b.tint)}}else if(b.kind==='knife'){if(b.feather)GL.halo.add(b.x,b.y,b.z,.3,.27,.18);const kk=b.tier>=5?'knife5':'knife',KP=MPOOL[kk];if(k3dPut(b)){}else if(KP&&KP.ok&&KP.n<KP.max){const i=KP.n++;D.position.set(b.x,b.y-MSPR[kk].h/2,b.z);D.rotation.set(0,0,0);D.scale.set(1,1,1);D.updateMatrix();KP.m.setMatrixAt(i,D.matrix);KP.yaw.array[i]=0;KP.tint.array[i*3]=KP.tint.array[i*3+1]=KP.tint.array[i*3+2]=1}else put(kk,b.x,b.y,b.z,ry,b.spin*1.4,0,1.5,1,b.tint)}
  else if(b.kind==='arrow')put('arrow',b.x,b.y,b.z,ry,0,0,1,1,b.tint);else if(b.kind==='fire'){put('fire',b.x,b.y,b.z,0,0,0,1,1,0xff7020);GL.orb.add(b.x,b.y,b.z,1,.45,.1)}else if(b.kind==='rock')put('rock',b.x,b.y,b.z,b.spin,b.spin*.7,0,1,1,0xffffff);else{put('bolt',b.x,b.y,b.z,ry,0,0,b.scale,5,b.tint);const c=RGB(b.tint);GL.orb.add(b.x,b.y,b.z,c[0],c[1],c[2])}
  if(b.glow&&b.tier>=3&&b.kind!=='bolt'){const c=RGB(b.glow);GL.orb.add(b.x,b.y,b.z,c[0]*.6,c[1]*.6,c[2]*.6)}}
 for(const f of G.eproj)if(!f.dead){put('fire',f.x,f.y,f.z,0,0,0,1+Math.sin(t*20)*.1,1,0xff7020);GL.orb.add(f.x,f.y,f.z,1,.45,.1)}
 for(const r of G.rocks)if(!r.dead)put('rock',r.x,r.y,r.z,r.spin,r.spin*.7,0,1,1,0xffffff);
 for(const q of G.parts){const c=RGB(q.c),a=clamp(q.life*1.6,0,1);if(q.g)GL.spark.add(q.x,q.y,q.z,c[0]*a,c[1]*a,c[2]*a);else put('part',q.x,q.y,q.z,q.life*9,q.life*7,0,clamp(q.life*1.6,.2,1),1,q.c)}
 for(const m of G.embers){const tw=.35+.35*Math.sin(t*3+m.ph);GL.spark.add(m.x,m.y,m.z,m.c[0]*tw,m.c[1]*tw,m.c[2]*tw)}
 for(const s of G.sconces){const f=.85+Math.sin(t*14+s.ph)*.1+Math.random()*.08;GL.flame.add(s.x,s.y+Math.sin(t*9+s.ph)*.03,s.z,f,f*.9,f*.8)}
 for(const it of G.items){if(it.gone)continue;const c=ITEMGLOW[it.type];if(c){const k=.35+.15*Math.sin(t*3+it.ph);GL.halo.add(it.x,it.mesh.position.y+.5,it.z,c[0]*k,c[1]*k,c[2]*k)}}
 for(const g of G.gens)GL.halo.add(g.x,.9,g.z,g.c[0]*.5,g.c[1]*.5,g.c[2]*.5);
 for(const c of G.chests)GL.halo.add(c.x,.7,c.z,.35,.25,.08);
 for(const p of players)if(p.ai&&p.alive){const c=RGB(parseInt(p.H.css.slice(1),16));GL.orb.add(p.x,2.55,p.z,c[0]*.5,c[1]*.5,c[2]*.5)}
 if(G.exit&&!G.exitLocked){if(!G.glen){GL.halo.add(G.exit.x,.8,G.exit.z,.25,.9,.45);GL.halo.add(G.exit.x,2.4,G.exit.z,.12,.45,.22)}}
 if(K3D.m){K3D.m.count=K3D.n;K3D.m.instanceMatrix.needsUpdate=true}for(const k in POOLS){const P=POOLS[k];P.m.count=P.n;P.m.instanceMatrix.needsUpdate=true;if(P.m.instanceColor)P.m.instanceColor.needsUpdate=true}
 if(EELTOP)for(const P of EELTOP){P.m.count=P.n;P.m.instanceMatrix.needsUpdate=true}for(const k in SKTOP){const P=SKTOP[k];P.m.count=P.n;P.m.instanceMatrix.needsUpdate=true}
 for(const k in MPOOL){const P=MPOOL[k];P.m.count=P.n;P.m.instanceMatrix.needsUpdate=true;P.yaw.needsUpdate=true;P.tint.needsUpdate=true}
 for(const k in GL)GL[k].end()}

// ---------- HUD
function rects(n){const W=innerWidth,H=innerHeight,w2=Math.floor(W/2),h2=Math.floor(H/2);if(n<=1)return[{x:0,y:0,w:W,h:H}];if(n===2)return[{x:0,y:0,w:W,h:h2},{x:0,y:h2,w:W,h:H-h2}];return[{x:0,y:0,w:w2,h:h2},{x:w2,y:0,w:W-w2,h:h2},{x:0,y:h2,w:w2,h:H-h2},{x:w2,y:h2,w:W-w2,h:H-h2}]}
function buildHud(){const h=$('#hud'),hs=humans();
 h.innerHTML=hs.map(p=>`<div class="ph" id="ph${p.i}" style="--c:${p.H.css}"><div class="fpw fpw-${p.hero}">${p.hero==='wizard'?'<div class="wzb"><img class="fp" alt=""><img class="fp2" alt=""></div>':p.hero==='barbarian'?'<img class="fp" alt=""><img class="hx hxL" alt=""><img class="hx hxR" alt="">':'<img class="fp" alt="">'}</div><div class="vgn"></div><div class="flash"></div><div class="vig"></div><div class="angelsay"><img src="${V('sprites/angel_face.webp')}" alt=""><div><b>Angel Princess</b><p></p></div></div><div class="cross"></div><div class="top"><b class="nm">${p.H.name}</b><span class="tier"></span><span class="score"></span></div><canvas class="mini" width="132" height="132"></canvas><div class="minilv"></div><div class="msg"></div><div class="bars"><div class="allies"></div><div class="inv"></div><div class="bar hp"><i></i><b class="shd"></b><em></em></div><div class="bar sec"><i></i><em></em></div></div><div class="dead"><div>${p.H.name} has fallen<br><small>Back on the next level if a friend reaches the exit, or sooner if a friend with Soul Awakening calls you back</small></div></div></div>`).join('')+(hs.length===3?'<div class="ph" id="phmap"><canvas class="bigmap" width="300" height="300"></canvas></div>':'');
 for(const p of hs){const r=$('#ph'+p.i),q=s=>r.querySelector(s);p.el={root:r,say:q('.angelsay'),fp:q('.fp'),fp2:q('.fp2'),hxL:q('.hxL'),hxR:q('.hxR'),wzb:q('.wzb'),fpw:q('.fpw'),flash:q('.flash'),vig:q('.vig'),tier:q('.tier'),score:q('.score'),mini:q('.mini'),minilv:q('.minilv'),msg:q('.msg'),inv:q('.inv'),allies:q('.allies'),hpI:q('.hp i'),hpB:q('.bar.hp'),shd:q('.shd'),secB:q('.bar.sec'),hpE:q('.hp em'),secI:q('.sec i'),secE:q('.sec em')}}
 layoutHud()}
function layoutHud(){const hs=humans(),R=rects(hs.length);hs.forEach((p,i)=>{const s=p.el&&p.el.root.style,r=R[i];if(!s)return;s.left=r.x+'px';s.top=r.y+'px';s.width=r.w+'px';s.height=r.h+'px'});const m=$('#phmap');if(m){const r=R[3];Object.assign(m.style,{left:r.x+'px',top:r.y+'px',width:r.w+'px',height:r.h+'px'})}}
let hudT=0;
function hudTick(dt){if(!G||G.demo||!players.length||!G.lg)return;fpTick();const hs=humans();for(const p of hs){if(p.el){p.el.vig.style.opacity=p.hurt*(SAFE.on?.3:.8);p.el.flash.style.opacity=G.flash*(SAFE.on?.1:.85)}}
 if((hudT-=dt)>0)return;hudT=.1;const allies=players.filter(p=>p.ai);
 for(const p of hs){const e=p.el,H=p.H;if(!e)continue;e.root.classList.toggle('isdead',!p.alive);
  e.hpI.style.transform=`scaleX(${clamp(p.hp/p.max,0,1)})`;e.hpE.textContent=Math.ceil(p.hp)+' health'+(H.sec!=='shield'&&p.smax?' · shield '+Math.ceil(p.shield):'');
  {const pw=e.root.clientWidth||innerWidth,base=Math.min(340,pw*.58),w=Math.min(pw-28,base*(p.max/H.hp));if(e.hpW!==Math.round(w)){e.hpW=Math.round(w);e.hpB.style.width=e.hpW+'px';e.secB.style.width=Math.round(base)+'px'}e.shd.style.transform=`scaleX(${clamp(p.smax?p.shield/p.smax:0,0,1)})`}
  let f,t;if(H.sec==='shield'){f=p.shield/(p.smax||1);t='Shield '+Math.ceil(p.shield)}else if(H.sec==='mana'){f=p.mana/100;t='Magic '+Math.floor(p.mana)}else{f=1-Math.max(0,p.cd1)/H.a1cd;t=H.a1+(p.cd1>0?' '+p.cd1.toFixed(1)+'s':' ready')}
  e.secI.style.transform=`scaleX(${clamp(f,0,1)})`;e.secE.textContent=t;
  const pow=H.sec==='cool'?'':' · '+H.a1+(p.cd1>0?' '+p.cd1.toFixed(1)+'s':' ready');
  if(p===hs[0]){const vt=$('#voiceInd');if(vt){const tk=voiceOK()?voiceTalkers():'';vt.hidden=!(VOICE.talking||tk)||renderer.xr.isPresenting;vt.textContent=VOICE.talking?'🎙 Talking':'🔊 '+tk;vt.classList.toggle('me',VOICE.talking)}}
  e.inv.textContent=`Keys ${p.keys} · Potions ${p.potions} · Food ${p.pouch}${p.charms?' · Charms '+p.charms:''}${pow}${p.buffT>0?' · '+{might:'Might',haste:'Haste',ward:'Warding'}[p.buff]+' '+Math.ceil(p.buffT)+'s':''}`;
  const team=players.filter(q=>q!==p&&!q.local);e.allies.textContent=team.length?'Team: '+team.map(a=>`${a.H.name}${a.ai?' (ally)':''} ${a.alive?Math.round(a.hp/a.max*100)+'%':'fallen'}`).join(' · '):'';
  e.tier.textContent=H.tiers[p.tier-1]+' (power '+p.tier+'/5)';e.score.textContent=p.score.toLocaleString()+' gold';
  drawMini(e.mini,p);const lt=G.glen?'The Glen':'Level '+G.level+(G.treasure?' · Treasure':'')+(G.floors?' · Floor '+(floorOfX(p.x)+1)+'/'+G.floors.n:'');if(e.minilv.textContent!==lt)e.minilv.textContent=lt}
 const bm=document.querySelector('.bigmap');if(bm)drawMini(bm,null);bossBar();
 if(renderer.xr.isPresenting&&XR.hud)drawVRHud()}
function bossFrac(){if(G.net==='client')return G.tsNet&&!((G.lava||G.hell)&&G.tsNet[0]===0)?G.tsNet[1]/1000:-1;const b=G.boss;return b&&!b.dead&&G.tsAwake?clamp(b.type==='hellhacker'&&b.ph===1?b.cl/b.clMax:b.hp/b.max,0,1):-1}
function bossName(){if(G&&G.hell){const ph=G.net==='client'?(G.tsNet&&G.tsNet[2]):(G.boss&&G.boss.ph);return ph===1?'HELLHACKER · CLEAVER':'HELLHACKER'}return G&&G.lava?'DARK UNICORN':'TROLL SPIDER'}
function bossBar(){const f=bossFrac(),el=$('#bossbar');if(el){const nm=bossName(),b=el.querySelector('b');if(b&&b.textContent!==nm)b.textContent=nm;el.hidden=f<0||renderer.xr.isPresenting;if(f>=0)el.querySelector('span').style.transform=`scaleX(${f})`}
 if(XR.bossM){XR.bossM.visible=f>=0;if(f>=0){const x=XR.bossC.getContext('2d');x.clearRect(0,0,512,64);x.fillStyle='rgba(10,4,4,.65)';x.fillRect(0,0,512,64);x.fillStyle='#e8c0b0';x.font='bold 22px serif';x.textAlign='center';x.fillText(bossName(),256,22);x.fillStyle='#3a0806';x.fillRect(16,32,480,22);x.fillStyle='#d8261a';x.fillRect(16,32,480*f,22);XR.bossM.material.map.needsUpdate=true}}}
function banner(t,s,d){$('#bT').textContent=t;$('#bS').textContent=s||'';$('#banner').classList.add('show');G.bannerT=d||2}

// ---------- VR
// VR HUD: locked to your view, up in the corners and see-through, so it follows your head without sitting on your wrist or over the action.
// Upper left: health, shield/magic, keys, potions, food. Upper right: the mini map.
function drawVRHud(){const p=players[0],c=XR.hudC,x=c.getContext('2d'),H=p.H;x.clearRect(0,0,512,300);
 x.fillStyle='rgba(10,6,4,.55)';x.beginPath();x.roundRect?x.roundRect(0,0,512,300,22):x.rect(0,0,512,300);x.fill();
 x.fillStyle=H.css;x.font='bold 34px serif';x.fillText(H.name,18,44);x.textAlign='right';x.fillStyle='#ffe2a0';x.font='bold 34px serif';x.fillText('Level '+G.level,496,44);x.textAlign='left';
 {const rc=roomCode(),tk=voiceTalkers();x.font='bold 24px sans-serif';if(rc){x.fillStyle='#ffc35a';x.fillText('Room '+rc,18,262)}if(VOICE.talking||tk){x.textAlign='right';x.fillStyle=VOICE.talking?'#7dff9a':'#bfe0ff';x.fillText(VOICE.talking?'🎙 Talking':'🔊 '+tk,496,262);x.textAlign='left'}}
 const bar=(y,f,bg,fg,t)=>{x.fillStyle=bg;x.fillRect(18,y,476,30);x.fillStyle=fg;x.fillRect(18,y,476*clamp(f,0,1),30);x.fillStyle='#fff';x.font='bold 22px sans-serif';x.fillText(t,28,y+23)};
 bar(60,p.hp/p.max,'#4a0806','#e94a3a',Math.ceil(p.hp)+' / '+p.max+' health');
 let f,t;if(H.sec==='shield'){f=p.shield/(p.smax||1);t='Shield '+Math.ceil(p.shield)}else if(H.sec==='mana'){f=p.mana/100;t='Magic '+Math.floor(p.mana)}else{f=p.smax?p.shield/p.smax:(p.cd1>0?1-p.cd1/(H.cd1||5):1);t=p.smax?'Shield '+Math.ceil(p.shield):H.a1+(p.cd1>0?' '+p.cd1.toFixed(1)+'s':' ready')}
 bar(98,f,'#0b2238',H.sec==='mana'?'#6a8cff':'#4fb6e8',t);
 x.font='bold 30px sans-serif';const items=[['🗝',p.keys,'#ffd060'],['🧪',p.potions,'#ff7ad0'],['🍖',p.pouch,'#ffb070'],['✨',p.charms|0,'#b0e8ff']];let ix=18;
 for(const [ic,n,col] of items){x.fillStyle=col;x.fillText(ic+' '+n,ix,170);ix+=104}x.fillStyle='#ffd34a';x.font='bold 24px sans-serif';x.textAlign='right';x.fillText('💰 '+p.score.toLocaleString(),496,212);x.textAlign='left';
 x.font='22px sans-serif';x.fillStyle='#e8dcc8';x.fillText(H.tiers[p.tier-1]+' ('+p.tier+'/5)',18,212);
 XR.hud.material.map.needsUpdate=true;
 if(XR.map){const m=XR.mapC,y=m.getContext('2d');drawMini(m,p);y.fillStyle='rgba(10,6,4,.75)';y.fillRect(0,m.height-44,m.width,44);y.fillStyle='#ffd890';y.font='bold 30px sans-serif';y.textAlign='center';y.fillText('Level '+G.level+(G.floors?' · Floor '+(floorOfX(p.x)+1)+'/'+G.floors.n:''),m.width/2,m.height-12);y.textAlign='left';y.globalCompositeOperation='destination-over';y.fillStyle='rgba(10,6,4,.6)';y.fillRect(0,0,m.width,m.height);y.globalCompositeOperation='source-over';XR.map.material.map.needsUpdate=true}}
function roomCode(){return NET.code&&NET.nr?NET.code.slice(1).toUpperCase():''}
for(let i=0;i<2;i++){const c=renderer.xr.getController(i);c.addEventListener('connected',e=>{c.userData.hand=e.data.handedness;if(e.data.handedness==='right')XR.right=c;if(e.data.handedness==='left')XR.left=c});c.addEventListener('disconnected',()=>{if(XR.right===c)XR.right=null;if(XR.left===c)XR.left=null});XR.c.push(c)}
function onVRStart(){if(CINE.on&&CINE.stop&&!CINE.vr)CINE.stop();const p=players[0];if(!p)return;showTouch();for(const c of XR.c)p.dolly.add(c);for(const q of players)setLayer(q.body.root,0);p.body.root.visible=false;applyQuality();
 const hp=(w,h,cv)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,opacity:.9,depthTest:false,depthWrite:false,fog:false}));m.renderOrder=999;m.frustumCulled=false;p.cam.add(m);return m};
 XR.hudC=document.createElement('canvas');XR.hudC.width=512;XR.hudC.height=300;XR.hud=hp(.34,.2,XR.hudC);XR.hud.position.set(-.37,.25,-.9);XR.hud.rotation.order='YXZ';XR.hud.rotation.set(.3,.38,0);
 XR.mapC=document.createElement('canvas');XR.mapC.width=384;XR.mapC.height=384;XR.map=hp(.28,.28,XR.mapC);XR.map.position.set(-.37,-.27,-.9);XR.map.rotation.order='YXZ';XR.map.rotation.set(-.3,.38,0);
 XR.tmrC=document.createElement('canvas');XR.tmrC.width=512;XR.tmrC.height=256;XR.tmr=hp(.36,.18,XR.tmrC);XR.tmr.position.set(0,.1,-1.05);XR.tmr.rotation.x=.1;XR.tmr.visible=false;
  XR.bossC=document.createElement('canvas');XR.bossC.width=512;XR.bossC.height=64;XR.bossM=hp(.36,.045,XR.bossC);XR.bossM.position.set(0,.34,-.9);XR.bossM.rotation.x=-.3;XR.bossM.visible=false;$('#hud').hidden=true}
function onVREnd(){vrMenuClose();vrArtHide();wizHide();const p=players[0];$('#hud').hidden=false;for(const k of ['hud','map','bossM'])if(XR[k]){if(XR[k].parent)XR[k].parent.remove(XR[k]);XR[k]=null};if(!p)return;p.cam.add(p.vm.root);p.vm.root.position.set(0,0,0);setLayer(p.vm.root,20);players.forEach(q=>setLayer(q.body.root,10+q.i));p.body.root.visible=p.alive;applyQuality();showTouch();if(running())setPause(true)}
async function enterVR(){if(!navigator.xr){menuMsg('This browser has no VR support. Open the page in your headset’s browser.');return}
 if(voiceOK()&&!VOICE.track&&!VOICE.denied&&!VOICE.vrAsked){VOICE.vrAsked=1;voiceMic();menuMsg('Allow the microphone for voice chat, then press Enter VR again');if(G&&!G.demo)banner('Microphone','Allow it for voice chat, then press Enter VR again',5);return}
 try{const s=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','bounded-floor']});if(!G||G.demo)startGame(true);renderer.xr.setReferenceSpaceType('local-floor');await renderer.xr.setSession(s);onVRStart();if(!COMF.cal||!COMF.posSet)setTimeout(calStart,1500);watchXR(s)}
 catch(err){menuMsg('VR could not start here. Open this page directly in your headset’s browser, then press Enter VR.')}}
if(navigator.xr&&navigator.xr.isSessionSupported)navigator.xr.isSessionSupported('immersive-vr').then(ok=>{document.body.classList.toggle('hasvr',!!ok);if(ok)$('#vrNote').textContent='VR headset detected. Press Enter VR: Player 1 wears the headset.'}).catch(()=>{});

// ---------- render loop
function render(){renderer.shadowMap.needsUpdate=true;
 if(renderer.xr.isPresenting){for(const k in GL)GL[k].scale(1);renderer.setScissorTest(false);if(players[0]){faceBills(players[0].cam);vrArtTick(players[0]);vigTick(players[0]);vrDeadTick(players[0])}renderer.render(scene,players[0]?players[0].cam:menuCam);return}
 const W=innerWidth,H=innerHeight,hs=humans();
 if(!G||G.demo||!hs.length||!G.lg){for(const k in GL)GL[k].scale(1);renderer.setScissorTest(false);renderer.setViewport(0,0,W,H);menuCam.aspect=W/H;menuCam.updateProjectionMatrix();renderer.render(scene,menuCam);return}
 const R=rects(hs.length);renderer.setScissorTest(true);
 if(hs.length===3){renderer.setViewport(0,0,W,H);renderer.setScissor(0,0,W,H);renderer.clear()}
 hs.forEach((p,i)=>{const r=R[i],y=H-r.y-r.h;for(const k in GL)GL[k].scale(r.h/H);renderer.setViewport(r.x,y,r.w,r.h);renderer.setScissor(r.x,y,r.w,r.h);p.cam.aspect=r.w/r.h;p.cam.updateProjectionMatrix();faceBills(p.cam);renderer.render(scene,p.cam);renderer.shadowMap.needsUpdate=false});
 renderer.setScissorTest(false)}
let last=performance.now();
renderer.setAnimationLoop(()=>{const now=performance.now(),gap=now-last,dt=Math.min(.05,gap/1000);last=now;if(gap>3000&&renderer.xr.isPresenting)autoPause();pollPads();
 if(G&&G.lg&&!G.demo&&!G.paused){poolTick(dt);floodTick(dt);tsTick(dt);UNI.dt=dt;if(G.hell)hhTick(dt);if(G.lava){uniTick(dt);lavamRiseTick(dt);if(G.net!=='client')lavamRegrowTick(dt);lcrTick(dt)}if(G.wet)wetTick(dt);if(G.market||G.portals.length)marketTick(dt)}
 if(G&&renderer.xr.isPresenting){vrMenuTick();if(HSW_ON)headsetWatch(dt);if(players[0]&&!G.paused)kneelTick(players[0],dt)}
 if(G&&G.paused&&G.net==='host'&&!G.over)hostNet(dt);
 if(G&&(!G.paused||G.net==='client'))update(dt);pressed.clear();TOUCH.dx=TOUCH.dy=0;TOUCH.e={};mouse.dx=mouse.dy=0;mouse.rp=mouse.mp=false;
 if(G&&G.lg)flushAll();hudTick(dt);music();glenScreenTick();glenAngel3dTick();render()});
addEventListener('resize',()=>{if(!renderer.xr.isPresenting)renderer.setSize(innerWidth,innerHeight);if(players.length)layoutHud()});

// ---------- online co-op across devices (computer, headset, phone)
const DEV=/OculusBrowser|Quest|Pico/i.test(navigator.userAgent)?'VR headset':COARSE?'phone':'computer';
const LAN={h:null};
const NET={vis:'wifi',p2p:false,room:null,nr:null,mode:null,code:null,myId:'c'+Math.random().toString(36).slice(2,9),sendT:0,adT:0,lastTick:-1,hostSeen:0,cnt:{a1:0,a2:0,pt:0,ea:0,sk:0},hosts:[]};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const b64=u8=>{let s='';for(let i=0;i<u8.length;i++)s+=String.fromCharCode(u8[i]);return btoa(s)};
const unb64=s=>{try{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}catch(e){return new Uint8Array(0)}};
const ET=['ghost','grunt','demon','lobber','sorcerer','death','gargoyle','naga','eel','drowned','drownbrute','tspider','egg','spiderling','gremlin','ratbat','lava0','lava1','lava2','lava3','hdog','skelh','skelw'],PK=['axe','axe5','arrow','knife','knife5','bolt','fire','rock'],PSPD=[22,22,46,35,35,36,13,9],IT=['food','potion','charm','key','treasure'];
const q11=v=>clamp(Math.round(v*8),0,2047),angQ=(a,n)=>((Math.round(a/TAU*n)%n)+n)%n;
function pack(list,fn){const u=new Uint8Array(list.length*4),dv=new DataView(u.buffer);list.forEach((o,i)=>dv.setUint32(i*4,fn(o)>>>0));return b64(u)}
function unpack(s,fn){const u=unb64(typeof s==='string'?s:''),dv=new DataView(u.buffer),out=[];for(let i=0;i+3<u.length;i+=4)out.push(fn(dv.getUint32(i)));return out}
const packE=e=>q11(e.x)<<21|q11(e.z)<<10|angQ(e.rot,8)<<7|Math.max(0,ET.indexOf(e.type))<<2|(e.flash>0?2:0)|(e.hidden?1:0);
function hostSnap(){const rem=players.filter(p=>p.net&&p.alive);let E=G.enemies.filter(e=>!e.dead);E=E.filter(e=>e.type!=='unicorn'&&e.type!=='hellhacker');const BE=E.filter(e=>e.type==='tspider');if(BE.length)E=BE.concat(E.filter(e=>e.type!=='tspider'));
 if(E.length>260&&!BE.length)E=E.map(e=>[rem.length?Math.min(...rem.map(p=>(p.x-e.x)**2+(p.z-e.z)**2)):0,e]).sort((a,b)=>a[0]-b[0]).slice(0,260).map(a=>a[1]);
 const J=[];for(let bi=G.proj.length-1;bi>=0;bi--){const b=G.proj[bi];if(!b.dead&&J.length<220)J.push([b.kind==='axe'?(b.tier>=5?1:0):b.kind==='arrow'?2:b.kind==='knife'?(b.tier>=5?4:3):5,b.x,b.z,Math.atan2(b.vx,b.vz),b.tier>=3,b.y])}
 for(const f of G.eproj)if(!f.dead&&J.length<260)J.push([6,f.x,f.z,Math.atan2(f.vx,f.vz),0,1.5]);for(const r of G.rocks)if(!r.dead&&J.length<280)J.push([7,r.x,r.z,Math.atan2(r.vx,r.vz),0,r.y]);
 const pj=o=>q11(o[1])<<21|q11(o[2])<<10|o[0]<<7|angQ(o[3],64)<<1|(o[4]?1:0);
 const s={v:1,mk:G.mktGo|0,fh:G.flood?Math.round(G.flood.h*100):0,ps:G.paused?1:0,t:++G.tick,sd:G.seed,lv:G.level,tr:G.treasure?1:0,gl:G.glen?1:0,tm:Math.max(0,Math.ceil(G.timer||0)),ov:G.over?1:0,fl:Math.round(G.flash*10),
  P:players.map(p=>[p.netId,p.hero,Math.round(p.x*10),Math.round(p.z*10),Math.round(p.yaw*100),Math.max(0,Math.ceil(p.hp)),Math.ceil(p.shield),Math.floor(p.mana),p.keys,p.potions,p.pouch,p.score,p.tier,p.alive?1:0,Math.round(p.anim*10),Math.round(Math.max(0,p.cd1)*10),p.buffT>0?['might','haste','ward'].indexOf(p.buff)+1:0,Math.ceil(Math.max(0,p.buffT)),p.kills,p.moving>.5?1:0,Math.round((p.spawn?p.spawn.x:p.x)*10),Math.round((p.spawn?p.spawn.z:p.z)*10),p.ai?1:0,Math.round((p.pfz||0)*10),p.carry|0,p.aim3d?1:0,p.charms|0,Math.round(Math.max(0,.9-(G.time-(p.spcAt||-9)))*10),p.holy?1:0,p.soul?1:0,Math.ceil(Math.max(0,p.soulT||0)),Math.round((p.scar||0)*1000),p.xbow?1:0,p.axe2?1:0,p.vrp&&G.time-(p.vrpAt||-9)<1?p.vrp:0,p.wings?1:0,Math.round(Math.max(0,p.flyT||0)*10),p.haxe?1:0,Math.round(Math.max(0,p.heliT||0)*10),p.gat?1:0,(p.outR?1:0)|(p.outL?2:0),Math.round((p.gspin||0)*10),Math.round(Math.max(0,p.shOff||0)),p.upg|0,p.gfly?Math.round((p.gAlt||0)*10)+1:0,Math.round(p.power||0)]),
  E:pack(E,packE),J:pack(J,pj),Jy:J.map(o=>String.fromCharCode(48+clamp(Math.round((o[5]||1.25)*10),0,70))).join(''),I:pack(G.items.filter(i=>!i.gone).slice(0,90),i=>q11(i.x)<<21|q11(i.z)<<10|Math.max(0,IT.indexOf(i.type))),
  Gn:G.gens.map(g=>g.id+'.'+Math.round(clamp(g.hp/g.max,0,1)*9)).join(','),C:G.chests.map(c=>c.id).join(','),
  B:G.boss&&!G.boss.dead&&G.boss.type==='unicorn'?uniSnapB(G.boss):G.boss&&!G.boss.dead&&G.boss.type==='hellhacker'?hhSnapB(G.boss):G.boss&&!G.boss.dead&&G.tsAwake?[['idle','wind','slam','orbturn','orb','lay','roar','vanish','appear','throwwind','catch'].indexOf(G.boss.bs),Math.round(G.boss.hp/G.boss.max*1000),Math.round((G.boss.fade===undefined?1:G.boss.fade)*100),Math.round(Math.min(G.boss.bt,9)*100)]:0,
  Hm:G.hammer?[Math.round(G.hammer.x*10),Math.round(G.hammer.y*10),Math.round(G.hammer.z*10),G.hammer.back?1:0]:0,Ob:(G.orbs||[]).filter(f=>!f.dead).slice(0,30).map(f=>[Math.round(f.x*10),Math.round(f.z*10)]),Wv:(G.waves||[]).map(w=>[Math.round(w.x*10),Math.round(w.z*10),Math.round(w.dx*100),Math.round(w.dz*100),Math.round(w.d*10)]),Rm:G.remains||[],Lc:G.lcr?G.lcr.map(c=>Math.max(0,c.hp)):0,U:G.lava&&G.uh?uniSnapU():0,Hh:G.hell&&G.hh?hhSnapH():0,
  D:[...G.doorMesh.keys()].map(k=>k.toString(36)).join(','),K:[...G.crack.keys()].map(k=>k.toString(36)).join(','),F:G.fxq.splice(0,14)};
 while(JSON.stringify(s).length>3900&&E.length>20){E=E.slice(0,Math.floor(E.length*.8));s.E=pack(E,packE)}
 {const R=[];E.forEach((e,i)=>{if(e.type==='ratbat')R.push([i,Math.round((e.y||0)*10),Math.max(0,RATST.indexOf(e.st))])});if(R.length)s.Ry=R}
 if(G.quake)s.Qz={w:(G.warns||[]).map(w=>[Math.round(w.x*10),Math.round(w.z*10),Math.round(w.k*100)]),q:(G.quakes||[]).map(k=>[Math.round(k.x*10),Math.round(k.z*10),Math.round(k.t*100)])};
 if(G.clones&&G.clones.length)s.Gl=G.clones.map(c=>[Math.round(c.x*10),Math.round(c.z*10),Math.round(c.t*10),Math.round(c.rot*100),c.tier]);
if(G.svN)s.sp=[G.svN,G.svLv|0,String(G.svBoss||'')];
 if(G.ally){const A=G.ally;s.Ag=[Math.round(A.x*10),Math.round(A.z*10),Math.round(A.y*10),Math.round(A.yaw*100),Math.round(A.lean*100),A.mode==='lead'?1:0]}
 return s}
function removePlayer(p){scene.remove(p.dolly);scene.remove(p.body.root);scene.remove(p.light);if(p.bubble)scene.remove(p.bubble);players=players.filter(q=>q!==p)}
function allyCount(){return players.filter(p=>p.ai).length}
function addAlly(){if(!G||G.net==='client'||players.length>=4)return null;const used=new Set(players.map(q=>q.hero)),free=HK.filter(k=>!used.has(k)),h=free.length?free[0]:HK[(Math.random()*HK.length)|0];
 const usedI=new Set(players.map(q=>q.i));let i=0;while(usedI.has(i))i++;const p=makePlayer(h,'ai',i);applyGrowth(p,true);p.grown=true;
 // the same catch-up a friend gets: the team's weapon power and the host's light, flight and satchel
 const hs=players.filter(q=>!q.ai),host=players.find(q=>q.local&&!q.ai)||hs[0];let pw=0;for(const q of hs)pw=Math.max(pw,q.power||0);if(pw>(p.power||0)){p.power=pw;p.tier=tierOf(pw);p.vm.setTier(p.tier)}
 if(host){if(host.holy)p.holy=true;if(host.aim3d)p.aim3d=true;p.carry=Math.max(p.carry|0,host.carry|0)}
 const near=players.find(q=>q.local&&q.alive)||players[0];let x=near?near.x:G.start.x,z=near?near.z:G.start.z;for(const [ox,oz] of [[1.2,0],[-1.2,0],[0,1.2],[0,-1.2]])if(!blockedAt(x+ox,z+oz,.4)){x+=ox;z+=oz;break}
 p.x=x;p.z=z;p.spawn={x,z};players.push(p);applyQuality();burst(x,1.4,z,0xffe0a0,16,3);sfx('up');for(const q of humans())pmsg(q,'A computer '+p.H.name+' joins the team');NET.adT=0;return p}
function removeAlly(){const a=[...players].reverse().find(q=>q.ai);if(!a)return null;burst(a.x,1.4,a.z,0xffe0a0,12,3);removePlayer(a);for(const q of humans())pmsg(q,'The computer '+a.H.name+' leaves the team');NET.adT=0;return a}
// pause menus: one button that adds an ally each press while there are seats, then clears them all
function cycleAllies(){if(!G||G.net==='client')return;if(players.length<4)addAlly();else while(allyCount())removeAlly();allyLbl()}
function allyLbl(){const b=$('#allyBtn');if(!b)return;const cl=!G||G.net==='client'||G.demo;b.hidden=cl;if(cl)return;const n=allyCount();b.textContent='Computer allies: '+n+(players.length<4?' (press to add one)':n?' (press to remove all)':' (team is full)')}
function advertise(){if(!NET.room)return;try{const r=NET.room.presence({host:NET.mode==='host'&&G&&!G.demo&&!G.over?{code:NET.code,dv:DEV,lv:G.level,n:players.filter(p=>!p.ai).length,vis:NET.vis,lan:LAN.h}:null});if(r&&r.catch)r.catch(()=>{})}catch(e){}}
function hostNet(dt){if(!NET.nr)return;let any=false;
 for(const pr of NET.nr.peers()){if(pr.sameTab)continue;const m=pr.presence&&pr.presence.me;if(!m||typeof m.id!=='string'||!HEROES[m.h])continue;any=true;
  let p=players.find(q=>q.netId===m.id);
  if(!p&&!G.over&&players.length>=4&&allyCount()){const a=[...players].reverse().find(q=>q.ai);if(a){removePlayer(a);for(const q of humans())pmsg(q,'The computer '+a.H.name+' steps aside for a friend')}}
  if(!p&&!G.over&&players.length<4){const used=new Set(players.map(q=>q.i));let i=0;while(used.has(i))i++;p=makePlayer(m.h,'net',i);p.netId=m.id;applyGrowth(p,true);p.grown=true;
     // catch them up to the team: weapon power of the strongest player here, the host's Weapons of Light / True Flight / satchel,
     // and the 250,000 gold everyone got if this game was started at the Troll Spider
     const bsv=m.sv&&typeof m.sv==='object'?m.sv:null;
     if(bsv){for(const f of SAVEF){const v=bsv[f];if(typeof v==='number'&&isFinite(v))p[f]=Math.max(0,Math.min(v,1e9));else if(typeof v==='boolean')p[f]=v}p.tier=clamp(tierOf(p.power||0),1,5);p.vm.setTier(p.tier);applyGrowth(p,true);p.broughtSave=true}
     else {const hs=players.filter(q=>!q.ai),host=players.find(q=>q.local&&!q.ai)||hs[0];let pw=0;for(const q of hs)pw=Math.max(pw,q.power||0);
      if(pw>(p.power||0)){p.power=pw;p.tier=tierOf(pw);p.vm.setTier(p.tier)}
      if(host){if(host.holy)p.holy=true;if(host.aim3d)p.aim3d=true;p.carry=Math.max(p.carry|0,host.carry|0)}
      if(G.startLv===30)p.score=Math.max(p.score|0,250000)}const h=players.find(q=>q.local&&q.alive)||players[0];p.x=h?h.x+1:G.start.x;p.z=h?h.z:G.start.z;p.spawn={x:p.x,z:p.z};p.nc={a1:m.a1|0,a2:m.a2|0,pt:m.pt|0,ea:m.ea|0,fc:m.fc|0};players.push(p);applyQuality();
   for(const q of humans())pmsg(q,p.H.name+' joined from the '+String(m.dv||'other device').slice(0,20)+(p.broughtSave?', with their saved hero':''));say(p.H.name+' has joined the game',true);sfx('up');NET.adT=0}
  if(p){p.netMe=m;p.netSeen=G.time}}
 for(const p of players.slice())if(p.net&&G.time-(p.netSeen||0)>6){for(const q of humans())pmsg(q,p.H.name+' left the game');removePlayer(p);NET.adT=0}
 if(any&&(NET.sendT-=dt)<=0){NET.sendT=.05;try{const r=NET.nr.presence({g:hostSnap()});if(r&&r.catch)r.catch(()=>{})}catch(e){}}
 if((NET.adT-=dt)<=0){NET.adT=3;advertise()}}
// a paused host whose screen is off or tab hidden still keeps the other devices connected
setInterval(()=>{if(G&&G.paused&&G.net==='host'&&!G.over)hostNet(.25)},250);
const newCode=()=>'g'+String(Math.floor(100000+Math.random()*900000));
function prepRoom(){if(!NET.room||NET.pre||NET.preBusy)return;NET.preBusy=true;const code=newCode();Promise.resolve(NET.room.join(code)).then(nr=>{NET.pre={code,nr};NET.preBusy=false}).catch(()=>{NET.preBusy=false})}
async function startHosting(){if(!NET.room)return;NET.mode='host';G.net='host';if(NET.pre){NET.code=NET.pre.code;NET.nr=NET.pre.nr;NET.pre=null;advertise();showRoomInfo();return}NET.code=newCode();try{NET.nr=await NET.room.join(NET.code);advertise();showRoomInfo()}catch(e){NET.nr=null}}
async function joinGame(code,vr){if(!NET.room)return;const sess=null;unlockMusic();NET.wantVR=!!(vr&&navigator.xr);
 const s=slots[0],ctrl=(s.ctrl==='off'||s.ctrl==='ai')?(COARSE?'touch':'km'):s.ctrl;
 {const sv=loadSave(),e=sv&&sv.heroes&&sv.heroes[s.hero],cb=$('#joinSave');NET.bring=null;NET.svSeen=undefined;NET.svPend=null;if(e&&cb&&cb.checked&&!cb.disabled){const o={};for(const f of SAVEF)if(e[f]!==undefined)o[f]=e[f];NET.bring=o;NET.bringUntil=performance.now()+30000}}
 initAudio();teardown();G=newState();G.net='client';NET.mode='client';NET.code=code;NET.lastTick=-1;NET.hostSeen=performance.now();NET.cnt={a1:0,a2:0,pt:0,ea:0,fc:0};
 const p=makePlayer(s.hero,ctrl,0);p.netId=NET.myId;players=[p];applyQuality();buildHud();$('#menu').hidden=true;banner('Joining the game…','Waiting for the dungeon from the host',4);if(!vr)playIntro([s.hero],true,()=>{});
 try{NET.nr=await NET.room.join(code)}catch(e){toMenu();menuMsg('Could not join that game. Try again.');return}
 if(sess){try{renderer.xr.setReferenceSpaceType('local-floor');await renderer.xr.setSession(sess);onVRStart();watchXR(sess)}catch(e){}}
 showTouch()}
function syncStats(p,a){const hp=a[5];if(a[8]>p.keys||a[9]>p.potions||a[10]>p.pouch||a[11]>p.score+0)rumble(p,40,.22);if(hp<p.hp-1){p.hurt=Math.min(1,p.hurt+.4);sfx('hurt');rumble(p,100,.5)}else if(hp>p.hp+60)pmsg(p,'Health +'+Math.round(hp-p.hp));
 if(a[8]>p.keys)pmsg(p,'Key: opens doors and golden chests');if(a[9]>p.potions)pmsg(p,'Potion');if(a[10]>p.pouch)pmsg(p,'Food stored for later');if(a[11]>p.score)sfx('gold');
 if(a[12]>p.tier&&a[12]<=5){p.tier=a[12];p.vm.setTier(p.tier);pmsg(p,'Upgraded: '+p.H.tiers[p.tier-1]+'!');sfx('up')}
 {const fz=(a[23]|0)/10;if(fz>(p.pfz||0)+.5){p.pfz=fz;pmsg(p,'Frozen solid by his orb! 4 seconds');rumble(p,600,.9)}}
 if((a[24]|0)>(p.carry|0)){pmsg(p,'Your satchel grows: carry '+['double','triple','unlimited'][(a[24]|0)-1]+' potions, charms and food');sfx('up')}if(a[25]&&!p.aim3d){pmsg(p,'True Flight: your weapons now fly wherever you aim');sfx('up')}if(a[28]&&!p.holy){pmsg(p,'Weapons of Light: faster, harder hitting weapons');sfx('up')}if(a[29]&&!p.soul){pmsg(p,'Soul Awakening: stand where a friend fell and hold Power');sfx('up')}if((a[30]|0)>(p.soulT||0)+2){pmsg(p,'A friend called your soul back!');sfx('up')}{const sc=(a[31]|0)/1000;if(sc!==(p.scar||0)){p.scar=sc;p.scarLv=G.level;p.max=Math.max(1,Math.round(p.H.hp*(growth()-sc)));p.smax=p.smax}}if(a[32]&&!p.xbow){pmsg(p,'The Heavenly Crossbow is yours');sfx('up')}p.xbow=!!a[32];if(a[33]&&!p.axe2){pmsg(p,'A second axe! Now you throw two at once');sfx('up')}p.axe2=!!a[33];if(a[35]&&!p.wings){pmsg(p,'Angel wings! Press Dash to fly for a few seconds');sfx('up')}p.wings=!!a[35];if(a[37]&&!p.haxe){pmsg(p,'The Heavenly Axe is yours');sfx('up')}p.haxe=!!a[37];p.heliT=(a[38]|0)/10;if(a[39]&&!p.gat){pmsg(p,'The Heavenly Gatling Staff is yours');sfx('up')}p.gat=!!a[39];p.outR=!!((a[40]|0)&1);p.outL=!!((a[40]|0)&2);if(!(p.shOff>0))p.shOff=a[42]|0;p.upg=a[43]|0;if(a[45]!==undefined)p.power=a[45]|0;p.gfly=(a[44]|0)>0;p.gAlt=p.gfly?((a[44]|0)-1)/10:0;p.flyT=(a[36]|0)/10;p.holy=!!a[28];p.soul=!!a[29];p.soulT=a[30]|0;p.carry=a[24]|0;p.aim3d=!!a[25];p.charms=a[26]|0;
 const was=p.alive;if(was&&!a[13]){p.deadX=p.x;p.deadZ=p.z;p.deadAt=G.time}p.hp=hp;p.shield=a[6];p.mana=a[7];p.keys=a[8];p.potions=a[9];p.pouch=a[10];p.score=a[11];p.alive=!!a[13];p.cd1=a[15]/10;p.buff=[null,'might','haste','ward'][a[16]]||null;p.buffT=a[17];p.kills=a[18];
 if(was&&!p.alive){say(p.H.name+' has fallen',true);rumble(p,500,1)}if(!was&&p.alive)p.body.root.visible=!renderer.xr.isPresenting}
function applySnap(s){if(!s||typeof s!=='object')return;
 if(!G.lg||s.sd!==G.seed||s.lv!==G.level||!!s.tr!==G.treasure||!!s.gl!==!!G.glen){if(G.lg&&G.lair&&!G.glen&&!G.treasure&&(s.lv>G.level||s.tr))bossSave(G.level+1,G.hell?'Hellhacker':G.lava?'the Dark Unicorn':'the Troll Spider');G.seed=s.sd|0;G.level=clamp(s.lv|0,1,99);G.treasure=!!s.tr;G.glen=!!s.gl;for(const q of players.filter(q=>q.puppet))removePlayer(q);buildLevel();
  const me=(s.P||[]).find(a=>a[0]===NET.myId),p=players[0];if(me){p.x=me[20]/10;p.z=me[21]/10}else{p.x=G.start.x;p.z=G.start.z}p.yaw=0;showTouch()}
 if((s.mk|0)&&!G.mktSeen&&G.market){G.mktGo=s.mk;teamToMarket()}G.timer=s.tm|0;if(G.flood)G.flood.h=(s.fh|0)/100;G.tsNet=s.B||null;if(s.Lc&&G.lcr)s.Lc.forEach((h,i)=>{const c=G.lcr[i];if(!c)return;if(h<c.hp)c.shake=.25;c.hp=h;if(h<=0&&!c.broken)lcrBreak(c,false)});G.uniNet=s.U?uniUnU(s.U):null;G.hhNet=s.Hh?hhUnH(s.Hh):null;G.hmNet=s.Hm||null;G.tsOrb=s.Ob||null;G.tsRem=s.Rm||null;G.waves=(s.Wv||[]).map(w=>({x:w[0]/10,z:w[1]/10,dx:w[2]/100,dz:w[3]/100,d:w[4]/10,w:1.7}));if(s.B)G.tsSeen=1;else if(G.tsSeen&&G.exitLocked){G.exitLocked=false;G.tsSeen=0;if(G.exit&&G.exit.g)G.exit.g.visible=true;banner('The Troll Spider is dead!','The exit has opened in the middle of his lair',4)}G.flash=Math.max(G.flash,(s.fl|0)/10);
 const seen=new Set();
 for(const a of Array.isArray(s.P)?s.P:[]){if(!Array.isArray(a)||!HEROES[a[1]])continue;seen.add(a[0]);
  if(a[0]===NET.myId){syncStats(players[0],a);continue}
  let q=players.find(x=>x.puppet&&x.netId===a[0]);if(!q){const used=new Set(players.map(x=>x.i));let i=0;while(used.has(i))i++;if(i>3)continue;q=makePlayer(a[1],'puppet',i);q.netId=a[0];applyGrowth(q,true);q.grown=true;q.x=a[2]/10;q.z=a[3]/10;players.push(q);applyQuality()}
  q.tx=a[2]/10;q.tz=a[3]/10;q.yaw=a[4]/100;q.hp=a[5];q.anim=a[14]/10;q.moving=a[19];q.tier=a[12];q.ai=!!a[22];q.xbow=!!a[32];if(Array.isArray(a[34])&&a[34].length===13){q.vrp=a[34];q.vrpAt=G.time}else q.vrp=null;q.axe2=!!a[33];q.wings=!!a[35];q.haxe=!!a[37];q.heliT=(a[38]|0)/10;q.gat=!!a[39];q.outR=!!((a[40]|0)&1);q.outL=!!((a[40]|0)&2);q.gspin=(a[41]|0)/10;q.shOff=a[42]|0;q.upg=a[43]|0;q.gfly=(a[44]|0)>0;q.gAlt=q.gfly?((a[44]|0)-1)/10:0;q.flyT=(a[36]|0)/10;q.holy=!!a[28];q.soul=!!a[29];q.soulT=a[30]|0;const wasA=q.alive!==false;q.alive=!!a[13];if(wasA&&!q.alive){q.deadAt=G.time;q.deadX=a[2]/10;q.deadZ=a[3]/10}if((a[27]|0)>0&&!(G.time-(q.spcAt||-9)<.9))q.spcAt=G.time-(.9-a[27]/10);q.body.root.visible=q.alive||(q.hero==='valkyrie'&&G.time-(q.deadAt||-99)<5)}
 for(const q of players.slice())if(q.puppet&&!seen.has(q.netId))removePlayer(q);
 const NE=unpack(s.E,v=>({x:(v>>>21)/8,z:((v>>>10)&2047)/8,rot:((v>>>7)&7)/8*TAU,type:ET[(v>>>2)&31]||'ghost',flash:v&2?.1:0,hidden:!!(v&1)}));
 const old=G.enemies;G.enemies=NE.map((n,i)=>{const o=old[i];if(o&&o.type===n.type&&Math.hypot(o.x-n.x,o.z-n.z)<3){o.tx=n.x;o.tz=n.z;o.rot=n.rot;o.flash=n.flash;if(o.hidden&&!n.hidden&&EDEF[o.type].water)surface(o);o.hidden=n.hidden;return o}return Object.assign(n,{tx:n.x,tz:n.z,ph:Math.random()*6,moving:0})});
 if(s.Qz&&typeof s.Qz==='object'){G.quake=true;G.warns=(s.Qz.w||[]).map(w=>({x:w[0]/10,z:w[1]/10,k:w[2]/100}));const old=G.quakes||[];G.quakes=(s.Qz.q||[]).map(q=>{const x=q[0]/10,z=q[1]/10,o=old.find(k=>Math.abs(k.x-x)<.2&&Math.abs(k.z-z)<.2);return Object.assign(o||{x,z},{t:q[2]/100})})}else if(G.quake){G.quake=false;G.warns=[];G.quakes=[]}
 G.clones=(Array.isArray(s.Gl)?s.Gl:[]).map(g=>({glim:1,x:g[0]/10,z:g[1]/10,t:g[2]/10,rot:g[3]/100,tier:g[4]}));if(Array.isArray(s.sp)){if(NET.svSeen===undefined)NET.svSeen=s.sp[0];else if(s.sp[0]!==NET.svSeen){NET.svSeen=s.sp[0];NET.svPend=[s.sp[1]|0,String(s.sp[2]||'a boss').slice(0,30)]}}else if(NET.svSeen===undefined)NET.svSeen=0;if(Array.isArray(s.Ag)){const a=s.Ag,A=G.ally||(G.ally={x:a[0]/10,z:a[1]/10,y:a[2]/10,yaw:a[3]/100,lean:0,net:1,arrived:0});A.nx=a[0]/10;A.nz=a[1]/10;A.ny=a[2]/10;A.nyaw=a[3]/100;A.nlean=a[4]/100;A.mode=a[5]?'lead':'fight'}else if(G.ally&&G.ally.net)G.ally=null;
 for(const r of Array.isArray(s.Ry)?s.Ry:[]){const e=G.enemies[r[0]];if(e&&e.type==='ratbat'){e.ty=r[1]/10;e.st=RATST[r[2]]||'crawl';if(e.y===undefined)e.y=e.ty}}
 G.proj=unpack(s.J,v=>{const k=(v>>>7)&7,d=((v>>>1)&63)/64*TAU,kind=PK[k];return{kind:kind.replace('5',''),tier:kind.endsWith('5')?5:(v&1?3:1),x:(v>>>21)/8,z:((v>>>10)&2047)/8,y:k===7?1.6:1.25,vx:Math.sin(d)*PSPD[k],vz:Math.cos(d)*PSPD[k],spin:Math.random()*6,scale:1.2,tint:k===5?0xbfe4ff:0xffffff,glow:v&1?0x9fe8ff:0}});if(typeof s.Jy==='string')G.proj.forEach((b,i)=>{const c=s.Jy.charCodeAt(i);if(c>=48)b.y=(c-48)/10});
 const NI=unpack(s.I,v=>({x:(v>>>21)/8,z:((v>>>10)&2047)/8,type:IT[v&7]||'treasure'}));
 for(let i=0;i<Math.max(NI.length,G.items.length);i++){const n=NI[i],o=G.items[i];
  if(n&&o&&!o.gone&&o.type===n.type){o.x=n.x;o.z=n.z;o.mesh.position.x=n.x;o.mesh.position.z=n.z;continue}
  if(o&&!o.gone){G.lg.remove(o.mesh);o.gone=true}if(n){const m=new THREE.Mesh(ITEMGEO[n.type],IMAT[n.type]);m.position.set(n.x,0,n.z);G.lg.add(m);G.items[i]={type:n.type,x:n.x,z:n.z,mesh:m,ph:Math.random()*6}}}
 G.items.length=NI.length;
 const gs=new Map(String(s.Gn||'').split(',').filter(Boolean).map(t=>{const [a,b]=t.split('.');return[+a,+b]}));
 for(const g of G.gens){if(!gs.has(g.id)){if(!g.dead){g.dead=true;G.lg.remove(g.mesh)}}else g.hp=g.max*gs.get(g.id)/9}G.gens=G.gens.filter(g=>!g.dead);
 const cs=new Set(String(s.C||'').split(',').filter(Boolean).map(Number));for(const c of G.chests)if(!cs.has(c.id)&&!c.open){c.open=true;G.lg.remove(c.mesh);if(c.glow)G.lg.remove(c.glow)}G.chests=G.chests.filter(c=>!c.open);
 let ch=false;const ds=new Set(String(s.D||'').split(',').filter(Boolean).map(t=>parseInt(t,36)));for(const [k,m] of [...G.doorMesh])if(!ds.has(k)){G.lg.remove(m);G.doorMesh.delete(k);G.g[k]=0;ch=true}
 const ks=new Set(String(s.K||'').split(',').filter(Boolean).map(t=>parseInt(t,36)));for(const [k,c] of [...G.crack])if(!ks.has(k)){G.lg.remove(c.mesh);G.crack.delete(k);G.g[k]=0;ch=true}if(ch)drawMapBase();
 for(const f of Array.isArray(s.F)?s.F:[]){if(!Array.isArray(f))continue;if(f[0]===0){burst(f[1]/4,f[2]/4,f[3]/4,f[4]|0,Math.min(40,f[5]|0),5);sfx('kill')}else if(f[0]===2){shockFx(f[1]/4,f[2]/4,f[3]/4,(f[4]|0)/100)}else{ring(f[1]/4,f[3]/4,Math.min(30,f[5]|0),f[4]|0);sfx('slam')}}
 if(s.ov&&!G.over){G.over=true;if(document.pointerLockElement)document.exitPointerLock();showTouch();showOver('Game over','The party has fallen.')}}
function showOver(t,sub){$('#vrReady').hidden=true;if(renderer.xr.isPresenting){try{renderer.xr.getSession().end()}catch(e){}}$('#over h2').textContent=t;$('#overSub').textContent=sub;$('#finalScores').innerHTML=players.map(p=>`<tr><td style="color:${p.H.css}">${p.H.name}${p.ai?' (ally)':''} · ${esc(p.H.tiers[p.tier-1])}</td><td>${p.score.toLocaleString()} gold · ${p.kills} foes</td></tr>`).join('');$('#over').hidden=false;$('#againBtn').focus()}
function clientLocal(p,inp,dt){if(p.shOff>0)p.shOff-=dt;if(p.cdS>0)p.cdS-=dt;if(inp.fire&&!p.netFire)NET.cnt.fc=(NET.cnt.fc|0)+1;p.netFire=inp.fire;p.netFire2=!!inp.fire2;p.netDual=!!inp.dual;if(p.hero==='wizard'&&p.gat)gatSpin(p,!!inp.fire&&p.alive,dt);if(inp.fire2&&(p.cool2||0)<=0&&(valkDual(p)||valkFlat(p))){p.animL=1;p.cool2=p.hero==='barbarian'?p.H.rate:Math.max(.14,.32-p.tier*.035);sfx(p.hero==='barbarian'?'axe':'knife')}
 const wzStaff=p.hero==='wizard'&&!p.holy&&!p.gat;if(p.hero==='wizard'&&p.gat){if(p.gover>0&&inp.fire&&p.cool<=0){p.anim2=1;p.staffAt=performance.now();p.cool=.55;sfx('swing')}}else if(inp.fire&&p.cool<=0&&!(p.hero==='wizard'&&!wzStaff&&p.mana<2)){if(wzStaff){p.anim2=1;p.staffAt=performance.now();p.cool=.55;sfx('swing')}else{p.anim=1;p.cool=(p.hero==='barbarian'&&p.haxe?.2:p.H.rate)*(p.buff==='haste'&&p.buffT>0?.62:1);if(p.hero==='elf')p.draw=0;sfx(p.hero==='elf'&&p.xbow?'swish':{barbarian:'axe',elf:'arrow',wizard:'magic',valkyrie:'knife'}[p.hero])}}
 if(inp.a1){NET.cnt.a1++;if(p.cd1<=0){if(p.hero==='elf'){p.spcAt=G.time;sfx('potion')}if(p.hero==='barbarian'){p.shake=.5;rumble(p,350,1)}if(p.hero==='valkyrie'){p.anim=1;p.spcAt=G.time}if(p.hero==='wizard'&&p.mana>=25)p.healAt=performance.now()}}
 if(inp.shock)NET.cnt.sk=(NET.cnt.sk|0)+1;p._dh=!!inp.dashHold;if(inp.wingL)NET.cnt.wl=(NET.cnt.wl|0)+1;if(inp.wingR)NET.cnt.wr=(NET.cnt.wr|0)+1;if(inp.a2){NET.cnt.a2++;if(p.hero==='elf'&&p.xbow){p.anim2=1;sfx('swing')}else if(p.hero==='wizard'&&p.gat){gatLoad();seeker(p)}else if(p.hero==='wizard'){p.anim2=1;p.staffAt=performance.now();sfx('swing')}}
 if(inp.pot)NET.cnt.pt++;if(inp.eat)NET.cnt.ea++;
 if(p.hp<p.max*.1&&G.time>p.nextDie){p.nextDie=G.time+20;p.nextWarn=G.time+10;say(p.H.name+' is about to die!',true)}else if(p.hp<p.max*.25&&G.time>p.nextWarn){p.nextWarn=G.time+25;say(p.H.name+' needs food, badly!',true)}}
function clientUpdate(dt){const nr=NET.nr;let hp=null;
 if(nr)for(const pr of nr.peers())if(!pr.sameTab&&pr.presence&&pr.presence.g){hp=pr;break}
 if(hp){const s=hp.presence.g;if(s&&s.t!==NET.lastTick){const first=NET.lastTick<0;NET.hostSeen=performance.now();NET.lastTick=s.t;applySnap(s);if(first&&NET.wantVR&&!renderer.xr.isPresenting){NET.wantVR=false;$('#vrReady').hidden=false}}if(s&&s.ps&&!(G.bannerT>.3))banner('The host paused the game','It carries on when they resume',1)}
 else if(nr&&NET.lastTick<0&&!G.over&&!(G.bannerT>.3)&&performance.now()-NET.hostSeen>3000){banner('Connecting to the host…','Keep the host’s game open. This can take a few seconds',1)}
 if(nr&&performance.now()-NET.hostSeen>(NET.lastTick<0?35000:15000)&&!G.over){G.over=true;if(document.pointerLockElement)document.exitPointerLock();showTouch();showOver('Connection lost','The host’s game ended or this device lost the connection.')}

 if(nr&&(NET.sendT-=dt)<=0){NET.sendT=.05;const p=players[0];let ay=p.yaw,y=p.yaw,ap=p.pitch;
  if(renderer.xr.isPresenting){p.cam.getWorldDirection(_v);y=ay=Math.atan2(-_v.x,-_v.z);ap=Math.asin(clamp(_v.y,-1,1));const xa=p.hero==='elf'&&p.xbow?xbAimVR(p):null;if(xa){ay=Math.atan2(-xa.dx,-xa.dz);ap=Math.asin(xa.dy)}else if(vrHandAim(p)&&VRART.on&&XR.right){vrAimVec(p,_v);if(Math.hypot(_v.x,_v.z)>.01){ay=Math.atan2(-_v.x,-_v.z);ap=Math.asin(clamp(_v.y/(_v.length()||1),-1,1))}}else if(XR.right&&!VRART.on){XR.right.getWorldQuaternion(_q);_v.set(0,0,-1).applyQuaternion(_q);if(Math.hypot(_v.x,_v.z)>.01){ay=Math.atan2(-_v.x,-_v.z);ap=Math.asin(clamp(_v.y,-1,1))}}}
  try{const r=nr.presence({me:{id:NET.myId,h:p.hero,...(NET.bring&&performance.now()<NET.bringUntil?{sv:NET.bring}:{}),dv:DEV,s:G.seed,x:+p.x.toFixed(2),z:+p.z.toFixed(2),y:+y.toFixed(3),ay:+ay.toFixed(3),ap:+ap.toFixed(3),...(renderer.xr.isPresenting?{vr:1}:{}),...(valkDual(p)&&XR.left?(()=>{XR.left.getWorldQuaternion(_q);_v.set(0,0,-1).applyQuaternion(_q);return{vr:1,f2:p.alive&&p.netFire2?1:0,ay2:+Math.atan2(-_v.x,-_v.z).toFixed(3),ap2:+Math.asin(clamp(_v.y/(_v.length()||1),-1,1)).toFixed(3)}})():renderer.xr.isPresenting?{vr:1}:{}),mv:p.moving>.5?1:0,f:p.alive&&p.netFire?1:0,...(p.netDual&&!(valkDual(p)&&XR.left)?{dl:1,f2:p.alive&&p.netFire2?1:0}:{}),fc:NET.cnt.fc|0,hd:p.holdNow?1:0,vb:p.vrp||0,a1:NET.cnt.a1,a2:NET.cnt.a2,sk:NET.cnt.sk|0,bl:NET.cnt.bl|0,dh:(players[0]&&players[0]._dh)?1:0,hs:(players[0]&&players[0]._hsSafe)?1:0,wl:NET.cnt.wl|0,wr:NET.cnt.wr|0,pt:NET.cnt.pt,ea:NET.cnt.ea,as:(p.ctrl==='touch'||p.ctrl.startsWith('gp'))?1:0}});if(r&&r.catch)r.catch(()=>{})}catch(e){}}
 if(!G.lg)return;
 for(const p of players){if(p.puppet){const k=Math.min(1,dt*12);p.x+=(p.tx-p.x)*k;p.z+=(p.tz-p.z)*k;syncPlayer(p,false,dt)}else updatePlayer(p,dt)}heroSpace();
 for(const e of G.enemies){if(e.tx===undefined)continue;const k=Math.min(1,dt*14),ox=e.x,oz=e.z;if(e.ty!==undefined)e.y+=(e.ty-e.y)*k;e.x+=(e.tx-e.x)*k;e.z+=(e.tz-e.z)*k;e.moving+=((Math.hypot(e.x-ox,e.z-oz)>dt*.4?1:0)-e.moving)*Math.min(1,dt*6)}
 for(const b of G.proj){b.x+=b.vx*dt;b.z+=b.vz*dt;b.spin+=dt*16}
 updateParts(dt);animItems(dt);G.flash=Math.max(0,G.flash-dt*2.2);soulFx(dt);cloneDraw();spireTick();allyTick(dt);clientSaveTick();if(G.net!=='client')for(const q of players)doorTouch(q);
 treasureTimer(dt);
}
function lobbyHosts(peers){return peers.filter(p=>!p.sameTab&&p.presence&&p.presence.host&&typeof p.presence.host.code==='string'&&/^g[a-z0-9]{1,12}$/.test(p.presence.host.code)).map(p=>p.presence.host)
 .filter(h=>!NET.p2p||!h.vis||h.vis==='public'||(h.vis==='wifi'&&LAN.h&&h.lan===LAN.h)).sort((a,b)=>(b.lan===LAN.h)-(a.lan===LAN.h))}
function renderLobby(){const box=$('#netList');if(!box)return;$('#joinCodeVR').hidden=!navigator.xr;if(!NET.room){box.innerHTML='';return}const hs=NET.hosts;
 $('#netStatus').textContent=hs.length?'Open games. Pick your hero in Player 1 above, then join:':NET.p2p?'No open games right now. Start one with “Enter the Glen”. Phones, tablets and headsets on the same WiFi will see it here, or friends can type your room code.':'No game running yet. Start one on any device with “Enter the Glen”. Then open this same page on your other devices (headset, phone, tablet); the game shows up here to join.';
 box.innerHTML=hs.map(h=>{const here=LAN.h&&h.lan===LAN.h;return`<div class="game"><span>Game on the ${esc(h.dv)} · Level ${h.lv|0} · ${h.n|0}/4 heroes${here?'<i class="tag">On your WiFi</i>':h.vis==='public'?'<i class="tag pub">Public</i>':''}</span>${(h.n|0)>=4?'<em>Full</em>':`<button class="alt" data-join="${esc(h.code)}">Join</button>${navigator.xr?`<button class="alt" data-joinvr="${esc(h.code)}">Join in VR</button>`:''}`}</div>`}).join('')}
$('#netList').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=b.dataset.join||b.dataset.joinvr;if(c&&/^g[a-z0-9]{1,12}$/.test(c))joinGame(c,!!b.dataset.joinvr)});
// room codes: shown to the host on the pause screen, typed (or opened as a link / QR) by friends
function codeOf(raw){let c=String(raw||'').toLowerCase().replace(/[^a-z0-9]/g,'');if(c&&c[0]!=='g')c='g'+c;return/^g[a-z0-9]{4,12}$/.test(c)?c:null}
function showRoomInfo(){const ri=$('#roomInfo');if(!ri||!NET.code)return;const shown=NET.code.slice(1).toUpperCase(),link=location.href.split(/[?#]/)[0]+'?join='+shown;
 ri.innerHTML=`Room code<b>${esc(shown)}</b>${NET.p2p&&/^https:/.test(location.href)?`<img alt="QR code to join this game" src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(link)}">Scan with a phone, or open the page and type the code.`:'Friends type this code under “Play together”.'}`;ri.hidden=false}
function joinByCode(vr){const c=codeOf($('#joinCode').value);if(!c){menuMsg('Type the room code shown on the host’s pause screen.');return}if(!NET.room){menuMsg('Online play is still connecting. Try again in a moment.');return}joinGame(c,vr)}
$('#joinCodeBtn').addEventListener('click',()=>joinByCode(false));$('#joinCodeVR').addEventListener('click',()=>joinByCode(true));
$('#joinCode').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();joinByCode(false)}});
// on-screen number pad, so codes can be entered with a VR controller pointer, a mouse or a finger without the system keyboard
for(const b of document.querySelectorAll('#codePad button')){b.addEventListener('pointerdown',e=>e.preventDefault());b.addEventListener('click',()=>{const inp=$('#joinCode'),k=b.dataset.k;
 if(k==='del')inp.value=inp.value.slice(0,-1);else if(k==='go')joinByCode(false);else if(k==='govr')joinByCode(true);else if(inp.value.replace(/\D/g,'').length<6)inp.value=inp.value.replace(/\D/g,'')+k;try{sfx('pick')}catch(x){}})}
{const sel=$('#netVis');try{const v=localStorage.getItem('sgvr_vis');if(v&&[...sel.options].some(o=>o.value===v))sel.value=v}catch(x){}NET.vis=sel.value;sel.addEventListener('change',()=>{NET.vis=sel.value;try{localStorage.setItem('sgvr_vis',sel.value)}catch(x){}advertise()})}
{const q=new URLSearchParams(location.search).get('join');if(q&&codeOf(q)){$('#joinCode').value=q.toUpperCase();setTimeout(()=>menuMsg('Pick your hero in Player 1, then press Join next to the room code.'),50)}}

// devices on the same WiFi share one public address; only a scrambled tag of it is shared, never the address itself
(async()=>{try{const r=await fetch('https://api.ipify.org?format=json',{cache:'no-store'});const j=await r.json();let h=7;for(const c of String(j.ip)+'|sgvr')h=(Math.imul(h,31)+c.charCodeAt(0))|0;LAN.h=(h>>>0).toString(36)}catch(e){LAN.h=null}advertise();
 if(NET.room)NET.hosts=lobbyHosts(NET.room.peers?NET.room.peers():[]);renderLobby()})();

// ---------- voice chat: hold to talk (V on a keyboard, Y on the left VR controller, Share/Select on a gamepad, the Talk button on a phone).
// Works in online games played from the game's own website; every player in the game hears you.
const VOICE={stream:null,track:null,asking:false,talking:false,denied:false,peers:new Map(),said:0};
const voiceOK=()=>!!(NET.nr&&NET.nr.voice);
VOICE.open=(()=>{try{return localStorage.getItem('sgvr_openmic')==='1'}catch(e){return false}})();VOICE.latch=false;VOICE.prev=false;VOICE.taps=[];
// push to talk; tap it 3 times quickly to keep the mic on, 3 more to turn it off; or open mic from the menu
function voicePTT(down){const now=performance.now();if(down&&!VOICE.prev){VOICE.taps=VOICE.taps.filter(t=>now-t<(renderer.xr.isPresenting?1700:1300));VOICE.taps.push(now);if(VOICE.taps.length>=3){VOICE.taps=[];VOICE.latch=!VOICE.latch;const p=humans()[0];if(p)pmsg(p,VOICE.latch?'Mic stays on (tap Talk 3 times to turn it off)':'Mic off · hold Talk to speak');sfx('key')}}VOICE.prev=down;
 return down||((VOICE.latch||VOICE.open)&&voiceOK())}
function setOpenMic(v){VOICE.open=v;try{localStorage.setItem('sgvr_openmic',v?'1':'0')}catch(e){}const b=$('#micBtn');if(b)b.textContent='Voice: '+(v?'open mic':'push to talk')}
function voiceTalk(on){if(on===VOICE.talking&&!(on&&!VOICE.track))return;const p=humans()[0];
 if(on&&!voiceOK()){if(p&&performance.now()-VOICE.said>4000){VOICE.said=performance.now();pmsg(p,NET.nr?'Voice chat works when you play online from the game’s website':'Voice chat is for online games')}return}
 if(on&&!VOICE.track){if(VOICE.denied){if(p&&performance.now()-VOICE.said>4000){VOICE.said=performance.now();pmsg(p,'The microphone is blocked. Allow it in the browser to talk')}return}voiceMic();return}
 VOICE.talking=on;if(VOICE.track)VOICE.track.enabled=on;if(on)sfx('key')}
async function voiceMic(){if(VOICE.asking||!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return;VOICE.asking=true;const p=humans()[0];if(p)pmsg(p,'Allow the microphone to use voice chat');
 try{const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});VOICE.stream=st;VOICE.track=st.getAudioTracks()[0];VOICE.track.enabled=false;if(NET.nr&&NET.nr.voice)NET.nr.voice.add(st);if(p)pmsg(p,'Voice chat ready: hold to talk')}
 catch(e){VOICE.denied=true;if(p)pmsg(p,'No microphone: voice chat is off')}VOICE.asking=false}
function voiceStop(){if(VOICE.stream){for(const t of VOICE.stream.getTracks())try{t.stop()}catch(e){}}VOICE.stream=VOICE.track=null;VOICE.talking=false;for(const id of [...VOICE.peers.keys()])voiceDrop(id)}
function voicePlay(st,id,pres){voiceDrop(id);const el=new Audio();el.autoplay=true;el.srcObject=st;try{const r=el.play();if(r&&r.catch)r.catch(()=>{})}catch(e){}
 let an=null;try{if(AC){const src=AC.createMediaStreamSource(st);an=AC.createAnalyser();an.fftSize=256;src.connect(an)}}catch(e){}VOICE.peers.set(id,{el,an,pres,buf:an?new Uint8Array(an.fftSize):null,lv:0})}
function voiceDrop(id){const v=VOICE.peers.get(id);if(!v)return;try{v.el.pause();v.el.srcObject=null}catch(e){}VOICE.peers.delete(id)}
// who is talking right now (by the sound of their voice)
function voiceTalkers(){const out=[];for(const v of VOICE.peers.values()){if(!v.an)continue;v.an.getByteTimeDomainData(v.buf);let m=0;for(const b of v.buf)m=Math.max(m,Math.abs(b-128));v.lv=Math.max(m,v.lv*.85);if(v.lv>10){const pr=v.pres()||{};const h=pr.me?pr.me.h:pr.g&&pr.g.P&&pr.g.P[0]?pr.g.P[0][1]:null;out.push(h&&HEROES[h]?HEROES[h].name:'A friend')}}return out.join(', ')}

// online play outside claude.ai: peer-to-peer rooms through Trystero (no game server needed)
const P2P_APP='super-gauntlet-vr-v1';
async function loadTrystero(){if(window.__TRYSTERO)return window.__TRYSTERO;for(const u of ['https://esm.run/trystero@0.21.8','https://esm.sh/trystero@0.21.8']){try{const m=await import(u);if(m&&m.joinRoom)return m}catch(e){}}return null}
function p2pRoom(T,name){const room=T.joinRoom({appId:P2P_APP},name),[send,get]=room.makeAction('pres'),others=new Map(),subs=[];let mine={},vs=null;
 try{room.onPeerStream((st,id)=>voicePlay(st,id,()=>others.get(id)))}catch(e){}
 const list=()=>[...others.values()].map(v=>({sameTab:false,presence:v}));
 const fire=()=>{const l=list();for(const f of subs)try{f({peers:l})}catch(e){}};
 get((d,id)=>{if(d&&typeof d==='object'&&!Array.isArray(d)){others.set(id,d);fire()}});
 room.onPeerJoin(id=>{try{send(mine,id)}catch(e){}if(vs)try{room.addStream(vs,id)}catch(e){}});room.onPeerLeave(id=>{others.delete(id);voiceDrop(id);fire()});
 return{presence(o){mine=Object.assign({},mine,o);try{send(mine)}catch(e){}return Promise.resolve()},peers:list,onPeers(f){subs.push(f);return()=>{}},
  leave(){try{room.leave()}catch(e){}others.clear();voiceStop();return Promise.resolve()},join:async code=>p2pRoom(T,'game-'+code),
  voice:name==='lobby'?null:{add(st){vs=st;try{room.addStream(st)}catch(e){}}}}}
(async()=>{try{let r=null;
 if(window.claude&&window.claude.use){try{r=await window.claude.use('room')}catch(e){r=null}}
 if(!r){const T=await loadTrystero();if(!T){$('#netStatus').textContent='Online play could not connect. Check the internet connection and reload the page.';return}r=p2pRoom(T,'lobby');NET.p2p=true}
 NET.room=r;setTimeout(prepRoom,500);$('#netVis').closest('.netrow').hidden=!NET.p2p;r.onPeers(ch=>{NET.hosts=lobbyHosts(ch.peers);renderLobby()},()=>{NET.room=null;renderLobby()});advertise();renderLobby()}catch(e){$('#netStatus').textContent='Online play could not start on this device.'}})();

// ---------- touch controls (phones and tablets)
const TOUCH={mx:0,my:0,dx:0,dy:0,fire:false,e:{},h:{}};
{const st=$('#tStick'),knob=st.querySelector('i');let sid=null,lid=null,lx=0,ly=0;
 const mv=e=>{const r=st.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let x=(e.clientX-cx)/60,y=(e.clientY-cy)/60;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}TOUCH.mx=x;TOUCH.my=y;knob.style.transform=`translate(${x*45}px,${y*45}px)`};
 st.addEventListener('pointerdown',e=>{sid=e.pointerId;try{st.setPointerCapture(e.pointerId)}catch(x){}mv(e);e.preventDefault()});st.addEventListener('pointermove',e=>{if(e.pointerId===sid)mv(e)});
 const end=e=>{if(e.pointerId===sid){sid=null;TOUCH.mx=TOUCH.my=0;knob.style.transform=''}};st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);
 const lk=$('#tLook');lk.addEventListener('pointerdown',e=>{lid=e.pointerId;lx=e.clientX;ly=e.clientY;try{lk.setPointerCapture(e.pointerId)}catch(x){}});lk.addEventListener('pointermove',e=>{if(e.pointerId!==lid)return;TOUCH.dx+=e.clientX-lx;TOUCH.dy+=e.clientY-ly;lx=e.clientX;ly=e.clientY});
 const le=e=>{if(e.pointerId===lid)lid=null};lk.addEventListener('pointerup',le);lk.addEventListener('pointercancel',le);
 for(const b of document.querySelectorAll('#tBtns .tb')){const k=b.dataset.b;b.addEventListener('pointerdown',e=>{e.preventDefault();initAudio();if(k==='fire')TOUCH.fire=true;else if(k==='talk')TOUCH.talk=true;else TOUCH.e[k]=true;TOUCH.h[k]=true});const up=()=>{TOUCH.h[k]=false;if(k==='fire')TOUCH.fire=false;if(k==='talk')TOUCH.talk=false};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('pointerleave',up)}
 $('#tPause').addEventListener('click',()=>{if(running())setPause(true)})}
// automatic controls: the game follows whatever you used last: keyboard/mouse, a controller, or the touch screen (VR runs on its own)
function autoCtrl(c){if(typeof renderer!=='undefined'&&renderer.xr&&renderer.xr.isPresenting)return;if(slots[0].ctrl!==c){slots[0].ctrl=c;try{saveSlots()}catch(e){}const sel=document.getElementById('ctl0');if(sel)sel.value=c}
 const hs=typeof humans==='function'&&G&&!G.demo?humans():[];if(hs.length===1&&hs[0].ctrl!==c){hs[0].ctrl=c;try{showTouch()}catch(e){}if(c!=='km'&&document.pointerLockElement)try{document.exitPointerLock()}catch(e){}}}
addEventListener('touchstart',()=>autoCtrl('touch'),{passive:true});
addEventListener('keydown',e=>{if(!e.repeat&&!(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)))autoCtrl('km')});
addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')autoCtrl('km')});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&(Math.abs(e.movementX)+Math.abs(e.movementY)>6||document.pointerLockElement))autoCtrl('km')});
function showTouch(){const p=humans()[0];const on=!!(p&&p.ctrl==='touch'&&running()&&!(G&&G.paused)&&!renderer.xr.isPresenting);$('#touch').hidden=!on;document.body.classList.toggle('touching',on);if(on){$('#tBtns [data-b=talk]').hidden=!voiceOK();{const b2=$('#tBtns [data-b=a2]');const l2=p.hero==='wizard'?(p.gat?'Seeker':'Staff'):p.hero==='barbarian'&&p.haxe?'Whirlwind':p.hero==='elf'&&p.xbow?'Bash':'';b2.hidden=!l2;if(l2)b2.textContent=l2}$('#tBtns [data-b=a1]').textContent=p.H.a1;$('#tBtns [data-b=a1]').hidden=p.blessed===false;$('#tBtns [data-b=dash]').textContent=p.hero==='wizard'?'Blink':'Dash'}}

// ---------- menu
const CTRL=[['off','Not playing'],['km','Mouse + keyboard (WASD)'],['k2','Keyboard 2 (IJKL)'],['touch','Touch screen (phone / tablet)'],['gp0','Controller 1 (PS4 / Xbox)'],['gp1','Controller 2'],['gp2','Controller 3'],['gp3','Controller 4'],['ai','Computer ally']];
const slots=[{hero:'barbarian',ctrl:'km'},{hero:'elf',ctrl:'off'},{hero:'wizard',ctrl:'off'},{hero:'valkyrie',ctrl:'off'}];
try{const s=JSON.parse(localStorage.getItem('sgvr-slots')||'null');if(Array.isArray(s)&&s.length===4)s.forEach((v,i)=>{if(v&&HEROES[v.hero])slots[i].hero=v.hero;if(v&&CTRL.some(c=>c[0]===v.ctrl))slots[i].ctrl=v.ctrl})}catch(e){}
if(COARSE&&slots[0].ctrl==='km')slots[0].ctrl='touch';
for(let i=1;i<4;i++)if(slots[i].ctrl!=='ai')slots[i].ctrl='off';if(!slots[0].ctrl||slots[0].ctrl==='off'||slots[0].ctrl==='ai'||slots[0].ctrl==='k2')slots[0].ctrl=COARSE||TOUCHDEV?'touch':'km';
const TOUCHDEV=COARSE||(navigator.maxTouchPoints>0&&!(window.matchMedia&&matchMedia('(pointer:fine)').matches));
if(TOUCHDEV&&slots[0].ctrl==='km')slots[0].ctrl='touch';
const saveSlots=()=>{try{localStorage.setItem('sgvr-slots',JSON.stringify(slots))}catch(e){}};
const stat=(l,f)=>`<div class="stat"><span>${l}</span><div><i style="width:${Math.round(f*100)}%"></i></div></div>`;
function refreshJoinSave(){const row=$('#joinSaveRow'),cb=$('#joinSave'),tx=$('#joinSaveTxt');if(!row||!cb||!tx)return;const sv=loadSave(),h=slots[0]&&slots[0].hero,H=HEROES[h];
 if(!sv||!H){row.hidden=true;return}row.hidden=false;const e=sv.heroes&&sv.heroes[h];
 if(e){if(cb.disabled)cb.checked=true;cb.disabled=false;tx.textContent='Join with my saved '+H.name+' (saved at Level '+((e.lv|0)||sv.lv)+')'}else{cb.disabled=true;cb.checked=false;tx.textContent='No saved '+H.name+' on this device: you will join fresh (pick a hero you saved to bring it)'}}
function renderSlots(){renderSlots0();try{refreshJoinSave()}catch(e){}}
function renderSlots0(){$('#slots').innerHTML=slots.map((s,i)=>{const H=HEROES[s.hero];return `<div class="slot ${s.ctrl!=='off'?'on':''}" style="--c:${H.css}"><div class="sh"><b>Player ${i+1}</b><span>${s.ctrl==='off'?'Not joined':H.name+(s.ctrl==='ai'?' (computer)':'')}</span></div><div class="heroes">${HK.map(k=>`<button class="hb" data-s="${i}" data-h="${k}" aria-pressed="${k===s.hero}" style="--c:${HEROES[k].css}">${ICON[k]}<span>${HEROES[k].name}</span></button>`).join('')}</div><p class="blurb">${H.blurb}</p>${stat('Health',H.hp/1000)}${stat('Speed',H.speed/7.2)}${i===0?`<p class="autoin">Controls: automatic. Use keyboard and mouse, a controller, the touch screen or VR, and switch any time.</p><select id="ctl0" data-s="0" hidden>${CTRL.map(c=>`<option value="${c[0]}"${c[0]===s.ctrl?' selected':''}>${c[1]}</option>`).join('')}</select>`:`<label>Join as<select id="ctl${i}" data-s="${i}">${[['off','Not playing'],['ai','Computer ally']].map(c=>`<option value="${c[0]}"${c[0]===s.ctrl?' selected':''}>${c[1]}</option>`).join('')}</select></label>`}</div>`}).join('')}
$('#slots').addEventListener('click',e=>{const b=e.target.closest('.hb');if(!b)return;const i=+b.dataset.s;slots[i].hero=b.dataset.h;if(slots[i].ctrl==='off'){const used=new Set(slots.map(s=>s.ctrl));const free=CTRL.map(c=>c[0]).find(c=>c!=='off'&&c!=='ai'&&!used.has(c)&&(c[0]!=='g'||(navigator.getGamepads&&navigator.getGamepads()[+c[2]])));slots[i].ctrl=free||(i===0?'km':'ai')}saveSlots();renderSlots();const nb=document.querySelector(`.hb[data-s="${i}"][data-h="${b.dataset.h}"]`);if(nb)nb.focus()});
$('#slots').addEventListener('change',e=>{const s=e.target.closest('select');if(!s)return;const i=+s.dataset.s,v=s.value;if(v!=='off'&&v!=='ai')slots.forEach((o,j)=>{if(j!==i&&o.ctrl===v)o.ctrl='off'});slots[i].ctrl=v;saveSlots();renderSlots();const n=$('#ctl'+i);if(n)n.focus()});
function menuMsg(t){$('#menuMsg').textContent=t}
const SHOWCASE='__SHOWCASE__'==='1';
function startGame(vr){let act=slots.filter(s=>s.ctrl!=='off').map(s=>({hero:s.hero,ctrl:s.ctrl}));
 if(!act.some(a=>a.ctrl!=='ai')){if(vr)act.unshift({hero:slots[0].hero,ctrl:'km'});else{menuMsg('At least one player needs real controls (keyboard or controller). The others can be computer allies.');return}}
 act=act.filter(a=>a.ctrl!=='ai').concat(act.filter(a=>a.ctrl==='ai'));
 menuMsg('');initAudio();unlockMusic();teardown();G=newState();players=act.map((s,i)=>makePlayer(s.hero,s.ctrl,i));
 // testing: start deeper in, with the weapon power you'd have earned by then
 {const sv=(($('#startLv')||{}).value)==='save'?loadSave():null,q=+(new URLSearchParams(location.search).get('level'))||0,sel=sv?sv.lv:+(($('#startLv')||{}).value)||1,sl=clamp(Math.round(q||sel),1,99);if(sl>1){G.level=sl;G.startLv=sl;const pw=sl>=25?2000:sl>=20?1800:sl>=10?1050:sl>=7?420:0;for(const p of players){p.power=pw;p.tier=tierOf(pw);p.vm.setTier(p.tier)}
    // starting straight at the Troll Spider (level 30): you'd have shopped by then, so everyone gets two satchel upgrades (carry triple),
    // Weapons of Light, True Flight (needed to hurt him at all) and 250,000 gold
    if(sl===30&&!sv)for(const p of players){p.carry=Math.max(p.carry|0,2);p.holy=true;p.aim3d=true;p.score=Math.max(p.score|0,250000)}}
  if(sv)for(const p of players){const o=sv.heroes&&sv.heroes[p.hero];if(!o)continue;for(const f of SAVEF)if(o[f]!==undefined)p[f]=o[f];p.tier=tierOf(p.power);p.vm.setTier(p.tier);applyGrowth(p,true)}}
 // Showcase (Claude artifact only): everyone at full power with all heavenly gear
 if(SHOWCASE&&$('#showcase')&&$('#showcase').checked){for(const p of players){p.power=Math.max(p.power,TIERP[TIERP.length-1]);p.tier=5;p.vm.setTier(5);p.holy=p.aim3d=p.soul=true;p.score=Math.max(p.score,1000000);p.potions=Math.max(p.potions,3);p.keys=Math.max(p.keys,3);
  if(p.hero==='elf')p.xbow=true;if(p.hero==='barbarian'){p.haxe=p.axe2=true}if(p.hero==='wizard')p.gat=true;if(p.hero==='valkyrie')p.wings=true;p.upg=255;applyGrowth(p,true)}}
 G.glenTo=G.level;G.ckLv=G.level;ckptTake(players);G.glen=!(new URLSearchParams(location.search).get('level'));
 applyQuality();buildLevel();buildHud();$('#menu').hidden=true;$('#timer').hidden=true;
 startHosting();showTouch();const hn=humans().map(p=>p.H.name),an=players.filter(p=>p.ai).map(p=>p.H.name);
 const go=()=>{if(!vr&&players[0].ctrl==='km')lockPointer();say('Welcome, '+hn.join(' and ')+(an.length?'. Your allies: '+an.join(' and '):'')+'. '+(G.glen?'The Glen Meadow.':'Level '+G.level+'.'),true)};
 if(!G.glen)go();else playIntro(humans().map(p=>p.hero),players.length>1,go,vr)}
// ---------- the story movies: each hero's two scenes, then the meeting at the pit (party) or the angel alone (solo); any key, click or tap skips
const MOV={valkyrie:['01','05'],barbarian:['02','06'],elf:['03','07'],wizard:['04','08']},CINE={on:false};
// ---------- VR cinema: the story movies play on a big, gently curved screen in the dark, about 9 m in front of you.
// It is drawn over everything (the Glen is hidden behind black) and goes away when the films end, opening onto the Glen.
function cinemaOpen(){const p=players[0];if(!p||!p.dolly)return null;const g=new THREE.Group(),R=14,W=12.5,Hh=W*9/16,th=W/R;
 const black=new THREE.Mesh(new THREE.SphereGeometry(30,24,16),new THREE.MeshBasicMaterial({color:0x000000,side:THREE.BackSide,transparent:true,opacity:1,depthTest:false,depthWrite:false,fog:false}));black.renderOrder=9990;black.frustumCulled=false;g.add(black);
 const scr=new THREE.Mesh(new THREE.CylinderGeometry(R,R,Hh,48,1,true,PI-th/2,th),new THREE.MeshBasicMaterial({color:0x000000,side:THREE.BackSide,transparent:true,opacity:1,depthTest:false,depthWrite:false,fog:false,toneMapped:false}));scr.renderOrder=9991;scr.frustumCulled=false;
 const eye=p.cam.position.y||1.6;scr.position.set(0,eye+.3,R-9);g.add(scr);black.position.y=eye;p.dolly.add(g);const tex=new Map(),t0=performance.now();let pr=true;
 return{show(v){let t=tex.get(v);if(!t){t=new THREE.VideoTexture(v);t.encoding=THREE.sRGBEncoding;t.repeat.x=-1;t.offset.x=1;tex.set(v,t)}scr.material.map=t;scr.material.color.setHex(0xffffff);scr.material.needsUpdate=true},
  // trigger or A/X skips, once the press that started the game has been let go
  skip(){const s=renderer.xr.getSession&&renderer.xr.getSession();if(!s)return false;let d=false;for(const src of s.inputSources){const b=src.gamepad&&src.gamepad.buttons;if(b&&((b[0]&&b[0].pressed)||(b[4]&&b[4].pressed)))d=true}const r=d&&!pr&&performance.now()-t0>1500;pr=d;return r},
  close(){p.dolly.remove(g);try{for(const t of tex.values())t.dispose();scr.geometry.dispose();black.geometry.dispose()}catch(e){}}}}
function playIntro(heroes,party,done,vr){const list=[],vrc=vr||renderer.xr.isPresenting?cinemaOpen():null;CINE.vr=!!vrc;for(const h of [...new Set(heroes)])if(MOV[h])list.push(...MOV[h]);list.push(party?'09_1':'09_2');
 // two video players take turns: the next clip loads hidden while this one plays, and a clip only shows once it is really playing (no white play-button screen)
 const BLANK='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
 let el=$('#cine');if(!el){el=document.createElement('div');el.id='cine';el.innerHTML='<video playsinline preload="auto" disablepictureinpicture></video><video playsinline preload="auto" disablepictureinpicture></video><button class="tb cskip">Skip ▶▶</button>';document.body.appendChild(el)}
 const vs=[...el.querySelectorAll('video')],sk=el.querySelector('.cskip');for(const v of vs){v.poster=BLANK;v.controls=false;v.style.opacity=0}
 let i=0,cur=0,ended=false;CINE.on=true;el.hidden=false;el.classList.remove('out');requestAnimationFrame(()=>el.classList.add('in'));
 const load=(v,n)=>{v.src=V('movies/'+list[n]+'.mp4');v.load()};
 const finish=CINE.stop=()=>{if(ended)return;ended=true;CINE.on=false;CINE.playing=false;clearInterval(CINE.ramp);for(const v of vs){try{v.pause()}catch(e){}v.onended=v.onerror=v.onplaying=null}el.classList.remove('in');el.classList.add('out');setTimeout(()=>{el.hidden=true;el.classList.remove('out');for(const v of vs){v.removeAttribute('src');v.style.opacity=0}},700);removeEventListener('keydown',key,true);clearInterval(pad);if(vrc)vrc.close();done&&done()};
 const play=()=>{if(ended)return;if(i>=list.length){finish();return}const v=vs[cur],o=vs[1-cur],id=list[i];i++;
  // the Elf and Barbarian scenes start quieter (30%) and rise slowly to 69%; the Wizard's stay at 30%
  const wiz=id==='04'||id==='08',soft=['02','03','06','07'].includes(id);v.volume=soft||wiz?.3:1;clearInterval(CINE.ramp);if(soft){const t0=performance.now();CINE.ramp=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/5000);v.volume=.3+(.69-.3)*k;if(k>=1)clearInterval(CINE.ramp)},100)}
  v.onplaying=()=>{CINE.playing=true;v.style.opacity=1;if(vrc)vrc.show(v);o.style.opacity=0;try{o.pause()}catch(e){}if(i<list.length)load(o,i)};v.onended=()=>{CINE.playing=false;cur=1-cur;play()};v.onerror=()=>{cur=1-cur;play()};
  const r=v.play();if(r&&r.catch)r.catch(()=>{v.muted=true;const r2=v.play();if(r2&&r2.catch)r2.catch(()=>{cur=1-cur;play()})})};
 const key=e=>{if(e.key==='Escape'||e.key===' '||e.key==='Enter'){e.preventDefault();e.stopPropagation();finish()}};addEventListener('keydown',key,true);
 sk.onclick=e=>{e.stopPropagation();finish()};const pad=setInterval(()=>{if(vrc&&vrc.skip())finish();for(const gp of (navigator.getGamepads?navigator.getGamepads():[]))if(gp&&gp.buttons&&(gp.buttons[9]&&gp.buttons[9].pressed||gp.buttons[1]&&gp.buttons[1].pressed))finish()},120);
 load(vs[0],0);setTimeout(play,4600)}
function quitWarning(){const others=players.filter(q=>q.net).length;if(NET.mode==='host'&&others)return'You are the host. Quitting ends the game for everyone ('+others+(others>1?' other players':' other player')+').';if(NET.mode==='client')return'You will leave this game. The others keep playing.';return'Your progress in this dungeon will be lost.'}
function toMenu(){$('#quitAsk').hidden=true;$('#vrReady').hidden=true;NET.wantVR=false;const ri=$('#roomInfo');if(ri){ri.hidden=true;ri.innerHTML=''}if(NET.nr){try{const r=NET.nr.leave();if(r&&r.catch)r.catch(()=>{})}catch(e){}NET.nr=null}NET.mode=null;advertise();setTimeout(prepRoom,300);$('#over h2').textContent='Game over';if(document.pointerLockElement)document.exitPointerLock();if(renderer.xr.isPresenting){try{renderer.xr.getSession().end()}catch(e){}}teardown();G=newState();G.demo=true;buildLevel();$('#pause').hidden=true;$('#over').hidden=true;$('#menu').hidden=false;$('#banner').classList.remove('show');renderSlots();renderLobby();showTouch();$('#startBtn').focus()}
// headset off, system menu open, app switched or tab hidden: pause; put the headset back on: resume after a short countdown
let autoPaused=false,autoT=0;
function autoPause(){if(running()&&!G.paused){setPause(true);autoPaused=true;clearTimeout(autoT)}}
// Headset taken off: the Quest often keeps the game running with no signal at all, so watch the headset itself. A head is never perfectly still;
// a headset set down on a table barely moves. Still for 4 seconds while playing = auto pause; picked back up = the pause menu comes up in front of you
const HSW={ap:null,aq:null,t:0},HSW_SAFE=1,HSW_PAUSE=2.5;
// headset-off auto pause: parked until the game is ready for the VR store (set HSW_ON=true to bring it back)
const HSW_ON=false;
function headsetWatch(dt){const p=players[0];if(!renderer.xr.isPresenting||!p||!p.cam||!G||G.demo||!G.lg){HSW.ap=null;HSW.t=0;if(p)p._hsSafe=false;return}
 const c=p.cam;if(!HSW.ap){HSW.ap=c.position.clone();HSW.aq=c.quaternion.clone();HSW.t=0;return}
 const moved=c.position.distanceTo(HSW.ap)>.004||Math.abs(c.quaternion.x*HSW.aq.x+c.quaternion.y*HSW.aq.y+c.quaternion.z*HSW.aq.z+c.quaternion.w*HSW.aq.w)<.99998;
 if(moved){HSW.ap.copy(c.position);HSW.aq.copy(c.quaternion);if(HSW.t>=HSW_PAUSE&&autoPaused)autoResume();HSW.t=0;p._hsSafe=false;return}
 // after a second of stillness nothing can hurt you (a head on a body is never this still, so it only covers taking it off); then the game pauses
 HSW.t+=dt;p._hsSafe=HSW.t>=HSW_SAFE;if(HSW.t>=HSW_PAUSE&&running()&&!G.paused&&!CINE.on&&!(CAL&&CAL.on)&&!(p._kn>0))autoPause()}/* kneeling quietly for the angel isn't taking the headset off */
function autoResume(){if(!autoPaused||!G||!G.paused)return;clearTimeout(autoT);if(renderer.xr.isPresenting)vrMenuOpen();banner('Paused','Press Resume when you are ready',3)}
function watchXR(s){s.addEventListener('visibilitychange',()=>{if(s.visibilityState==='visible')autoResume();else autoPause()});s.addEventListener('end',()=>{onVREnd();autoPause();autoPaused=false})}
document.addEventListener('visibilitychange',()=>{if(document.hidden)autoPause();else if(!renderer.xr.isPresenting)autoPaused=false});
function setPause(v){{const vb=$('#vrBack');if(vb)vb.hidden=!(v&&XRSUP.ok&&!renderer.xr.isPresenting)}if(renderer.xr.isPresenting){if(v&&G&&!G.demo)vrMenuOpen();else vrMenuClose()}else vrMenuClose();if(!v){autoPaused=false;clearTimeout(autoT)}if(!G||G.demo)return;G.paused=v;$('#pause').hidden=!v;if(v)allyLbl();showTouch();if(v){if(document.pointerLockElement)document.exitPointerLock();$('#resumeBtn').focus()}}
const musicLbl=()=>{$('#musicBtn').textContent=$('#music2').textContent='Music: '+(musicOn?'on':'off')};
$('#startBtn').addEventListener('click',()=>startGame(false));
{const sv=loadSave(),sl=$('#startLv');if(sv&&sl){const o=document.createElement('option');o.value='save';o.textContent='Continue · Level '+sv.lv+' (you beat '+sv.boss+')';sl.insertBefore(o,sl.firstChild);sl.value='save';const b=document.createElement('button');b.type='button';b.id='clearSave';b.textContent='Delete save';b.style.cssText='margin-left:8px;padding:4px 10px;font-size:.85em;background:#5a1e1e;color:#fff;border:1px solid #a44;border-radius:6px;cursor:pointer';b.onclick=()=>{if(!b.sure){b.sure=1;b.dataset.t=b.textContent;b.textContent='Tap again to delete your save';clearTimeout(b.to);b.to=setTimeout(()=>{b.sure=0;b.textContent=b.dataset.t},4000);return}clearTimeout(b.to);try{localStorage.removeItem(SAVEK)}catch(e){}o.remove();sl.value='1';b.remove();menuMsg('Save deleted. You will start fresh from Level 1.')};sl.insertAdjacentElement('afterend',b)}}
if(SHOWCASE){const sl=$('#startLv');if(sl&&sl.parentElement){const l=document.createElement('label');l.innerHTML='<input type="checkbox" id="showcase"> <b>Showcase</b>: every hero fully powered with their heavenly gear';l.style.cssText='display:block;margin:6px 0;color:#ffe08a';sl.parentElement.parentElement.insertBefore(l,sl.parentElement.nextSibling)}}
$('#vrBtn').addEventListener('click',enterVR);$('#vrReadyBtn').addEventListener('click',()=>{$('#vrReady').hidden=true;enterVR()});$('#vrReadyNo').addEventListener('click',()=>{$('#vrReady').hidden=true});$('#vrBack').addEventListener('click',()=>{setPause(false);enterVR()});
$('#musicBtn').addEventListener('click',()=>{musicOn=!musicOn;musicLbl()});$('#music2').addEventListener('click',()=>{musicOn=!musicOn;musicLbl()});$('#micBtn').addEventListener('click',()=>setOpenMic(!VOICE.open));function howOpen(){const d=$('#howHelp');if(d&&!d.children.length){const src=document.querySelector('.help:not(#howHelp)');if(src)d.innerHTML=src.innerHTML}$('#howto').hidden=false}$('#howBtn').addEventListener('click',howOpen);$('#allyBtn').addEventListener('click',()=>{cycleAllies()});
$('#ctlBtn2').addEventListener('click',howOpen);$('#howClose').addEventListener('click',()=>{$('#howto').hidden=true});setOpenMic(VOICE.open);
$('#quality').value=quality;$('#quality').addEventListener('change',e=>{quality=e.target.value;try{localStorage.setItem('sgvr-q',quality)}catch(x){}applyQuality()});
$('#resumeBtn').addEventListener('click',()=>{setPause(false);initAudio();bgmT=-9999;music();if(players[0]&&players[0].ctrl==='km'&&!renderer.xr.isPresenting)lockPointer()});
$('#quitBtn').addEventListener('click',()=>{$('#quitMsg').textContent=quitWarning();$('#quitAsk').hidden=false;$('#quitNo').focus()});$('#quitYes').addEventListener('click',()=>{$('#quitAsk').hidden=true;toMenu()});$('#quitNo').addEventListener('click',()=>{$('#quitAsk').hidden=true;$('#resumeBtn').focus()});$('#againBtn').addEventListener('click',toMenu);
renderSlots();applyQuality();G=newState();G.demo=true;buildLevel();

// ---------- pause menu inside the headset: click the left thumbstick to open it; thumbstick up/down to choose, trigger or A/X to press
const XRSUP={ok:false};try{if(navigator.xr&&navigator.xr.isSessionSupported)navigator.xr.isSessionSupported('immersive-vr').then(v=>{XRSUP.ok=!!v}).catch(()=>{})}catch(e){}
const VRM={mesh:null,c:null,sel:0,prev:{},nav:0,items:[]};
function vrMenuItems(){return[['resume','Resume'],['turn','Turning: '+({snap30:'snap 30°',snap45:'snap 45°',smooth:'smooth'}[COMF.turn])],['vig','Comfort vignette: '+(COMF.vig?'on':'off')],['hands','Hands: '+(VRART.on?'my art':'3D models')],['seat','Play position: '+(COMF.seat?'seated (lifted to standing)':'standing')],['hgt','View height: '+((COMF.hAdj||0)>0?'+':'')+(COMF.hAdj||0)+' cm'],['body','See my body: '+(COMF.body?'on':'off')],['cal','Fit body to me'+(COMF.cal?' (done)':'')],['wiz','Wizard staff hand: '+(COMF.wizSwap?'right':'left')],['xbl','Elf crossbow hand: '+(COMF.xbLeft?'left':'right')],['mic','Voice: '+(VOICE.open?'open mic':'push to talk')],...(G&&G.net!=='client'?[['ally','Computer allies: '+allyCount()+(players.length<4?' (add one)':allyCount()?' (remove all)':'')]]:[]),['music','Music: '+(musicOn?'on':'off')],['help','Controls & how to play'],['quit',VRM.sure?'Press again to quit':'Quit to hero select']]}
function vrMenuDraw(){const c=VRM.c,x=c.getContext('2d');VRM.items=vrMenuItems();x.clearRect(0,0,1024,1300);
 x.fillStyle='rgba(14,9,6,.92)';x.strokeStyle='#ffc35a';x.lineWidth=6;x.beginPath();x.roundRect?x.roundRect(6,6,1012,1288,28):x.rect(6,6,1012,1288);x.fill();x.stroke();
 x.textAlign='center';x.fillStyle='#ffc35a';x.font='bold 64px serif';x.fillText('Paused',512,86);
 const rc=roomCode();if(rc){x.fillStyle='#e8d6b4';x.font='30px sans-serif';x.fillText(NET.mode==='host'?'Friends join with this room code':'You are in game',512,140);x.fillStyle='#fff1d0';x.font='bold 96px sans-serif';x.fillText(rc,512,236);
  x.fillStyle='#bfae90';x.font='26px sans-serif';x.fillText('Open the game on another device, type the code under “Play together”',512,282)}
 else{x.fillStyle='#bfae90';x.font='28px sans-serif';x.fillText('Not playing online right now',512,170)}
 if(VRM.help){vrHelpDraw(x);VRM.mesh.material.map.needsUpdate=true;return}
 const sp=VRM.items.length>14?61:70,hh=sp-8;VRM.items.forEach(([k,t],i)=>{const y=292+i*sp,on=i===VRM.sel;x.fillStyle=on?'#c8741e':'rgba(255,255,255,.08)';x.fillRect(212,y,600,hh);x.strokeStyle=on?'#ffe0a0':'rgba(255,220,160,.35)';x.lineWidth=on?5:2;x.strokeRect(212,y,600,hh);x.fillStyle='#fff4dc';x.font='bold '+(sp<70?33:36)+'px sans-serif';x.fillText(t,512,y+hh*.7)});
 if(VRM.sure){x.fillStyle='#ff9a70';x.font='bold 26px sans-serif';x.fillText(quitWarning(),512,1230)}x.fillStyle='#9d8c70';x.font='24px sans-serif';x.fillText('Thumbstick up/down to choose · trigger or A/X to press · click left stick to resume',512,1266);x.textAlign='left';VRM.mesh.material.map.needsUpdate=true}
// ---------- fit the body to the player (like Asgard's Wrath): stand tall, arms straight out to the sides, pull both triggers.
// It measures your eye height and the span between your hands; the hero's body is sized to match and remembered on this device.
const CAL={on:false,mesh:null,c:null,hold:0,doneT:0};
function calDraw(lines,col){const c=CAL.c,x=c.getContext('2d');x.clearRect(0,0,1024,512);x.fillStyle='rgba(14,9,6,.9)';x.strokeStyle='#ffc35a';x.lineWidth=6;x.beginPath();x.roundRect?x.roundRect(6,6,1012,500,28):x.rect(6,6,1012,500);x.fill();x.stroke();
 x.textAlign='center';x.fillStyle='#ffc35a';x.font='bold 60px serif';x.fillText('Fit your body',512,86);x.fillStyle=col||'#fff1d0';x.font='38px sans-serif';lines.forEach((t,i)=>x.fillText(t,512,170+i*62));
 // a little T-pose figure
 x.strokeStyle='#ffe0a0';x.lineWidth=7;x.lineCap='round';x.beginPath();x.arc(512,384,15,0,TAU);x.moveTo(512,399);x.lineTo(512,452);x.moveTo(440,414);x.lineTo(584,414);x.moveTo(512,452);x.lineTo(494,494);x.moveTo(512,452);x.lineTo(530,494);x.stroke();CAL.mesh.material.map.needsUpdate=true}
function calStart(mode){const p=players[0];if(!p||!renderer.xr.isPresenting)return;if(CINE.on){setTimeout(()=>calStart(mode),1000);return}CAL.mode=mode||(COMF.posSet?'fit':'pos');if(!CAL.mesh){CAL.c=document.createElement('canvas');CAL.c.width=1024;CAL.c.height=512;
  CAL.mesh=new THREE.Mesh(new THREE.PlaneGeometry(.9,.45),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(CAL.c),transparent:true,depthTest:false,fog:false}));CAL.mesh.renderOrder=1000;CAL.mesh.frustumCulled=false}
 p.cam.add(CAL.mesh);CAL.mesh.position.set(0,-.05,-1.1);CAL.mesh.visible=true;CAL.on=true;CAL.hold=0;CAL.doneT=0;
 if(CAL.mode==='pos'){CAL.hold=-1;calDraw(['Are you standing or sitting?','Right trigger: I am standing','Left trigger: I am sitting (you will stand tall in the game)'])}else calDraw([COMF.seat?'Sit up straight and look ahead.':'Stand up straight and look ahead.','Hold both arms straight out to your sides,','then pull both triggers together.'])}
// ---------- if the fit stops matching the player (a taller or shorter person put the headset on, or the arms reach past the hero's),
// a small panel offers a refit: hold both grips for 2 seconds. It never interrupts on its own and asks at most every 3 minutes.
const CW={tall:0,arm:0,offer:0,hold:0,last:-999};
function calWatch(p,now,dt){if(!COMF.cal||!XR.left||!XR.right||!p.alive)return;const t=G.time;
 if(CW.offer>0){CW.offer-=dt;if(now.g&&now.lg){CW.hold+=dt;if(CW.hold>2){CW.offer=0;CW.hold=0;calEnd();calStart('fit');return}}else CW.hold=0;if(CW.offer<=0)calEnd();return}
 const eye=p.cam.position.y+(p._sy||0)-(p._lift||0),L=XR.left.position,Rr=XR.right.position,span=Math.hypot(L.x-Rr.x,L.y-Rr.y,L.z-Rr.z);
 // standing taller than the fit for a while, or hands spread clearly wider than the fitted arms can reach
 CW.tall=!COMF.seat&&eye>COMF.cal.eye+.13?CW.tall+dt:Math.max(0,CW.tall-dt*2);if(span>COMF.cal.span+.22)CW.arm+=dt;else CW.arm=Math.max(0,CW.arm-dt*.05);
 if((CW.tall>8||CW.arm>1.2)&&t-CW.last>180){CW.last=t;CW.tall=CW.arm=0;CW.offer=7;CW.hold=0;calPanel();calDraw(['Your body fit looks off.','Hold both grips for 2 seconds to fit it again,','or keep playing and this goes away.'],'#ffe0a0')}}
function calPanel(){const p=players[0];if(!CAL.mesh){CAL.c=document.createElement('canvas');CAL.c.width=1024;CAL.c.height=512;CAL.mesh=new THREE.Mesh(new THREE.PlaneGeometry(.9,.45),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(CAL.c),transparent:true,depthTest:false,fog:false}));CAL.mesh.renderOrder=1000;CAL.mesh.frustumCulled=false}
 p.cam.add(CAL.mesh);CAL.mesh.position.set(0,-.05,-1.1);CAL.mesh.visible=true}
function calEnd(){CAL.on=false;if(CAL.mesh){CAL.mesh.visible=false;if(CAL.mesh.parent)CAL.mesh.parent.remove(CAL.mesh)}}
function calTick(p,now,dt){if(!renderer.xr.isPresenting){calEnd();return}
 if(CAL.doneT>0){CAL.doneT-=dt;if(CAL.doneT<=0){if(CAL.next){const n=CAL.next;CAL.next=null;calStart(n)}else calEnd()}return}
 if(CAL.mode==='pos'){if(CAL.hold===-1){if(!now.rt&&!now.lt)CAL.hold=0;return}if(now.rt||now.lt){const seat=!!now.lt&&!now.rt;setComf('seat',seat);setComf('posSet',true);p._hy=null;rumble(p,150,.5);calDraw([seat?'Seated play is on.':'Standing play is on.',seat?'You will see the world from standing height.':'The game uses your real height.','Change it, or the view height, in the pause menu.'],'#b8ffb0');CAL.doneT=2.2;CAL.next=COMF.cal?null:'fit'}return}
 if(!(now.rt&&now.lt)){CAL.hold=0;return}CAL.hold+=dt;if(CAL.hold<.35||!XR.left||!XR.right)return;CAL.hold=-9;
 const L=XR.left.position,Rr=XR.right.position,eye=p.cam.position.y+(p._sy||0)-(p._lift||0),span=Math.hypot(L.x-Rr.x,L.y-Rr.y,L.z-Rr.z),hy=(L.y+Rr.y)/2;
 // sanity: arms really out to the sides, at about shoulder height
 if(span<.8||span>2.6||eye<.9||eye>2.3||Math.abs(hy-(eye-.25))>.4){calDraw(['That didn’t look like arms straight out.','Stand tall, arms out level with your shoulders,','and pull both triggers again.'],'#ffb08a');rumble(p,120,.3);return}
 setComf('cal',{eye:+eye.toFixed(3),span:+span.toFixed(3)});p._eyeRef=null;rumble(p,250,.8);sfx('heal');
 const ft=m=>{const i=m*39.37;return Math.floor(i/12)+'′'+Math.round(i%12)+'″'};calDraw(['Done! Your body now fits you.','You are about '+ft(eye+.12)+' tall','Redo it any time from the pause menu.'],'#b8ffb0');CAL.doneT=2.5}
function vrMenuOpen(){const p=players[0];if(!p)return;if(!VRM.mesh){VRM.c=document.createElement('canvas');VRM.c.width=1024;VRM.c.height=1300;
  VRM.mesh=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.396),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(VRM.c),transparent:true,depthTest:false,fog:false}));VRM.mesh.renderOrder=999;VRM.mesh.frustumCulled=false}
 VRM.sel=0;VRM.sure=false;VRM.help=false;const pos=new THREE.Vector3(),dir=new THREE.Vector3();p.cam.getWorldPosition(pos);p.cam.getWorldDirection(dir);dir.y=0;if(dir.lengthSq()<1e-4)dir.set(0,0,-1);dir.normalize?dir.normalize():0;
 VRM.mesh.position.set(pos.x+dir.x*1.3,pos.y-.05,pos.z+dir.z*1.3);VRM.mesh.rotation.set(0,Math.atan2(-dir.x,-dir.z),0);if(VRM.mesh.parent!==scene)scene.add(VRM.mesh);VRM.mesh.visible=true;vrMenuDraw()}
function vrHelpDraw(x){x.textAlign='center';x.fillStyle='#ffc35a';x.font='bold 56px serif';x.fillText('VR controls',512,90);x.textAlign='left';
 const L=[['Left stick','Walk where you look'],['Right stick','Turn'],['Right trigger','Fire where you point'],['Grip','Hero power (left grip eats food)'],['A','Dash (the Wizard blinks)'],['B','Drink a potion'],['Left trigger','Wizard staff · Valkyrie left-hand throw'],['Y (hold)','Talk · tap 3 times to keep the mic on'],['Click left stick','Pause menu']];
 L.forEach(([a,b],i)=>{const y=180+i*62;x.fillStyle='#ffd890';x.font='bold 34px sans-serif';x.fillText(a,90,y);x.fillStyle='#f2e6cf';x.font='32px sans-serif';x.fillText(b,400,y)});
 x.fillStyle='#ffc35a';x.font='bold 40px serif';x.fillText('How to win',90,780);x.fillStyle='#e8dcc4';x.font='29px sans-serif';
 ['Find the green exit portal on every level. Go deeper to score more.','Your health slowly trickles away as you walk: eat food to live.','Bone piles are generators: smash them or enemies never stop.','Keys open doors and big golden chests. Potions wipe the screen.','Stick together: friends can heal, revive and share loot.'].forEach((t,i)=>x.fillText('• '+t,90,840+i*50));
 x.textAlign='center';x.fillStyle='#9d8c70';x.font='26px sans-serif';x.fillText('Press any button to go back',512,1266);x.textAlign='left'}
function vrMenuClose(){if(VRM.mesh)VRM.mesh.visible=false}
function vrMenuTick(){const s=renderer.xr.getSession();if(!s)return;const now={};let sy=0;
 for(const src of s.inputSources){const gp=src.gamepad;if(!gp)continue;const b=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed),ax=gp.axes,y=ax.length>=4?ax[3]:ax[1]||0;
  if(src.handedness==='left'){now.ls=b(3);now.lt=b(0);now.x=b(4)}else{now.rt=b(0);now.a=b(4)}if(Math.abs(y)>Math.abs(sy))sy=y}
 const pr=VRM.prev,hit=k=>now[k]&&!pr[k];VRM.prev=now;
 if(hit('ls')){if(running()&&!G.paused)setPause(true);else if(G.paused){setPause(false);bgmT=-9999;music()}return}
 if(!G.paused||!VRM.mesh||!VRM.mesh.visible)return;
 const d=sy>.6?1:sy<-.6?-1:0;if(d&&d!==VRM.nav){VRM.sure=false;VRM.sel=(VRM.sel+d+VRM.items.length)%VRM.items.length;vrMenuDraw();try{sfx('pick')}catch(e){}}VRM.nav=d;
 if(VRM.help){if(hit('rt')||hit('a')||hit('x')||hit('lt')||d){VRM.help=false;vrMenuDraw()}return}
 if(hit('rt')||hit('a')||hit('x')||hit('lt')){const k=VRM.items[VRM.sel][0];
  if(k==='resume'){setPause(false);bgmT=-9999;music()}else if(k==='music'){musicOn=!musicOn;musicLbl();vrMenuDraw()}else if(k==='ally'){cycleAllies();vrMenuDraw()}else if(k==='hands'){setVRArt(!VRART.on);vrMenuDraw()}else if(k==='turn'){setComf('turn',{snap30:'snap45',snap45:'smooth',smooth:'snap30'}[COMF.turn]);vrMenuDraw()}else if(k==='vig'){setComf('vig',!COMF.vig);vrMenuDraw()}else if(k==='seat'){setComf('seat',!COMF.seat);setComf('posSet',true);if(players[0])players[0]._hy=null;vrMenuDraw()}else if(k==='hgt'){const st=[0,10,20,30,40,60,80,-40,-30,-20,-10],i=st.indexOf(COMF.hAdj||0);setComf('hAdj',st[(i+1)%st.length]);vrMenuDraw()}else if(k==='body'){setComf('body',!COMF.body);vrMenuDraw()}else if(k==='cal'){setPause(false);bgmT=-9999;music();calStart('fit')}else if(k==='wiz'){setComf('wizSwap',!COMF.wizSwap);vrMenuDraw()}else if(k==='xbl'){setComf('xbLeft',!COMF.xbLeft);vrMenuDraw()}else if(k==='mic'){setOpenMic(!VOICE.open);vrMenuDraw()}else if(k==='help'){VRM.help=true;vrMenuDraw()}
  else if(k==='quit'){if(!VRM.sure){VRM.sure=true;vrMenuDraw()}else{VRM.sure=false;vrMenuClose();try{s.end()}catch(e){}toMenu()}}}}

// ---------- your first-person art inside the headset: the same shots as on the screen, held in front of your view
const VRART={on:true,planes:{},tex:{},hero:null};
try{const v=localStorage.getItem('sgvr_vrart');if(v)VRART.on=v==='1'}catch(e){}
function setVRArt(v){VRART.on=!!v;try{localStorage.setItem('sgvr_vrart',VRART.on?'1':'0')}catch(e){}const p=players[0];if(p&&p.vm)p.vm.root.visible=!VRART.on;if(!VRART.on)vrArtHide()}
function vrTex(n){let t=VRART.tex[n];if(!t){t=VRART.tex[n]=texLoader.load('fp/'+n+'.webp');t.encoding=THREE.sRGBEncoding}return t}
function vrPlane(w,h){const g=new THREE.PlaneGeometry(w,h);g.translate(0,h/2,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({transparent:true,alphaTest:.03,depthTest:false,depthWrite:false,fog:false}));m.renderOrder=990;m.frustumCulled=false;return m}
function vrArtHide(){for(const k in VRART.planes){const P=VRART.planes[k];P.a.visible=false;if(P.b)P.b.visible=false}}
const VRH=1.3,VRZ=-.72,VRW=VRH*16/9;// the flat screen's frame, rebuilt at arm's length
// VR Wizard: your right hand is his glowing magic hand on its sleeve; your left holds the staff on the other sleeve.
// Each hand turns freely at the wrist with the controller, and each sleeve reaches back from the wrist toward your shoulder.
const WH={hand:null,staff:null,sr:null,sl:null};const _wq=new THREE.Quaternion(),_wp=new THREE.Vector3(),_m4=new THREE.Matrix4(),_X=new THREE.Vector3(),_Y=new THREE.Vector3(),_Z=new THREE.Vector3(),_hd=new THREE.Vector3(),_sh=new THREE.Vector3(),_cr=new THREE.Vector3(),_wr=new THREE.Vector3(),_f=new THREE.Vector3();
const WHD={hand:{w:.155,h:.195,g:[.731,.81],cuff:[.731,.81],dir:[.68,-.73],L:.47,T:.17},staff:{w:.2215,h:.56,g:[.55,.74],cuff:[.484,.847],dir:[-.334,-.943],L:.52,T:.19},tuck:.02};
let p0=null;
function wizHide(){for(const k in WH)if(WH[k])WH[k].visible=false;hmHide('')}
function whMesh(name,w,h,ax,ay,order){const g=new THREE.PlaneGeometry(w,h);g.translate((.5-ax)*w,(ay-.5)*h,0);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:vrTex(name),transparent:true,alphaTest:.05,side:THREE.DoubleSide,fog:false}));m.frustumCulled=false;m.renderOrder=order;scene.add(m);return m}
function faceBasis(pos,dir){p0.cam.getWorldPosition(_Z);_Z.sub(pos);if(_Z.lengthSq()<1e-6)_Z.set(0,0,1);_Z.normalize();_Y.copy(dir).addScaledVector(_Z,-dir.dot(_Z));if(_Y.lengthSq()<1e-6)_Y.set(0,1,0);_Y.normalize();_X.crossVectors(_Y,_Z).normalize();_m4.makeBasis(_X,_Y,_Z);return _m4}
// The sleeve rides on the hand picture itself and is drawn over it: its cuff covers the wrist band and it runs the way that opening faces,
// so arm and hand always line up whichever way the hand turns.
function whSleeve(parent,name,D,right){const g=new THREE.PlaneGeometry(1,1);g.translate(right?.47:-.47,-.212,0);
 const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:vrTex(name),transparent:true,alphaTest:.05,side:THREE.DoubleSide,fog:false}));m.frustumCulled=false;m.renderOrder=988;
 const k=WHD.tuck;m.scale.set(D.L,D.T,1);m.position.set((D.cuff[0]-D.g[0])*D.w-D.dir[0]*k,(D.g[1]-D.cuff[1])*D.h-D.dir[1]*k,.002);
 m.rotation.z=right?Math.atan2(D.dir[1],D.dir[0]):Math.atan2(-D.dir[1],-D.dir[0]);parent.add(m);return m}
// 3D Wizard arms (from the user's Tripo models), loaded only when the Wizard is played in VR. Until they arrive the picture arms show.
// 3D arms (from the user's Tripo models), loaded only when that hero is played in VR. Until they arrive the picture arms show.
const HM={wizard:{state:0,f:['wiz_arm_r','wiz_arm_l']},valkyrie:{state:0,f:['valk_arm_r','valk_arm_l']},
 elf:{state:0,f:['elf_arm_r','elf_arm_l'],tx:{r:{fist:'elf_fist',open:'elf_open'},l:{bow:'elf_bow'}}},
 barbarian:{state:0,f:['barb_arm_r','barb_arm_l'],tx:{r:{hand:'barb_axe1',axe:'barb_axe1',hand5:'barb_axe5',axe5:'barb_axe5',empty:'barb_open_r'},l:{hand:'barb_open_l'}}}};
function wmPart(buf){const dv=new DataView(buf),jl=dv.getUint32(0,true),meta=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,jl)));let o=4+jl;const al=n=>n+((4-n%4)%4),out={};
 for(const m of meta){const q=new Uint16Array(buf,o,m.nv*3);o+=al(m.nv*6);const uq=new Uint16Array(buf,o,m.nv*2);o+=al(m.nv*4);const idx=m.i32?new Uint32Array(buf,o,m.ni):new Uint16Array(buf,o,m.ni);o+=al(m.ni*(m.i32?4:2));
  const pos=new Float32Array(m.nv*3),uv=new Float32Array(m.nv*2);for(let i=0;i<m.nv;i++){for(let k=0;k<3;k++)pos[i*3+k]=m.mn[k]+q[i*3+k]/65535*(m.mx[k]-m.mn[k]);uv[i*2]=uq[i*2]/65535;uv[i*2+1]=uq[i*2+1]/65535}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(new THREE.BufferAttribute(idx,1));g.computeVertexNormals();out[m.name]=g}
 return out}
function hmLoad(hero){const M=HM[hero];if(!M||M.state)return;M.state=1;
 const TC={},tex=(n,lin)=>{if(TC[n])return TC[n];const t=texLoader.load('fp/'+n+'.jpg');if(!lin)t.encoding=THREE.sRGBEncoding;t.nm=n;return TC[n]=t};
 // Phong so Tripo's bumpy-detail (normal) maps show: leather grain, knuckles, engraving
 const mat=t=>new THREE.MeshPhongMaterial({map:t,normalMap:t&&t.nm?tex(t.nm+'_n',1):null,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.4,shininess:14,specular:0x262220,side:THREE.DoubleSide});
 const MC={},grp=(parts,t,t2,tx)=>{const g=new THREE.Group();g.parts={};const m=mat(t);for(const k in parts){const own=tx&&tx[k];const x=new THREE.Mesh(parts[k],k==='disk'?new THREE.MeshBasicMaterial({map:t,side:THREE.DoubleSide}):/^(dagger|axe)/.test(k)?mat(own?tex(own):t):own?(MC[own]||(MC[own]=mat(tex(own)))):k==='empty'?mat(t2):m);x.frustumCulled=false;x.renderOrder=986;g.add(x);g.parts[k]=x}g.visible=false;return g};
 Promise.all(M.f.map(n=>fetch(V('fp/'+n+'.txt')).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const b=atob(t.trim()),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}))).then(([br,bl])=>{
  const tx=M.tx||{},tl=tx.l?null:tex(M.f[1]),tr=tx.r?null:tex(M.f[0]);M.r=grp(wmPart(br),tr,tl,tx.r);M.l=grp(wmPart(bl),tl,null,tx.l);
  if(M.f[0]==='valk_arm_r'){const tw=new THREE.Group();tw.scale.x=-1;tw.parts={};for(const k of ['hand','dagger','empty']){const src=M.r.parts[k];if(!src)continue;const x=new THREE.Mesh(src.geometry,src.material);x.frustumCulled=false;x.renderOrder=986;tw.add(x);tw.parts[k]=x}tw.visible=false;M.l.add(tw);M.l.twin=tw}M.state=2}).catch(()=>{M.state=3})}
function vrHandAim(p){return p.hero==='wizard'||bodyHands(p)||(p.hero==='valkyrie'||p.hero==='barbarian'||p.hero==='elf'&&XR.left)&&HM[p.hero].state===2}
// where a VR shot comes from: the right controller, or for the Elf the bow (nock to grip while drawn, else where the bow hand points)
const wizSwap=p=>p.hero==='wizard'&&COMF.wizSwap&&XR.left&&XR.right,xbSwap=p=>p.hero==='elf'&&p.xbow&&COMF.xbLeft&&XR.left&&XR.right,handSwap=p=>wizSwap(p)||xbSwap(p),magicHand=p=>handSwap(p)?XR.left:XR.right;
function vrAimVec(p,v){if(p.hero==='elf'&&XR.left&&!p.xbow){if(ELF.drawn)return v.copy(ELF.grip).sub(ELF.nock).normalize();XR.left.getWorldQuaternion(_q);return v.set(0,0,-1).applyQuaternion(_q)}magicHand(p).getWorldQuaternion(_q);return v.set(0,0,-1).applyQuaternion(_q)}
function vrAimPos(p,v){return (p.hero==='elf'&&XR.left&&!p.xbow?XR.left:magicHand(p)).getWorldPosition(v)}
// Elf: bow in the left hand (its limbs bend as you draw), string from tip to tip, arrow nocked from the right fist; on release the open hand shows
const ELF={drawn:false,nock:new THREE.Vector3(),grip:new THREE.Vector3()},EB={u:[-.119,.993,0],a:[-.03,-.004,1],tT:[-.014,.463,.118],tB:[.096,-.452,.118]},_nl=new THREE.Vector3(),_tg=new THREE.Vector3();
function elfArrow(){const g=new THREE.Group(),wood=new THREE.MeshLambertMaterial({color:0x8a5a30}),head=new THREE.MeshLambertMaterial({color:0xb8c0c8,emissive:0x000000}),fl=new THREE.MeshLambertMaterial({color:0x3f7a3a,side:THREE.DoubleSide});
 const sh=new THREE.Mesh(new THREE.CylinderGeometry(.0045,.0045,.7,6),wood);sh.rotation.x=PI/2;sh.position.z=.35;g.add(sh);
 const hd=new THREE.Mesh(new THREE.ConeGeometry(.012,.05,6),head);hd.rotation.x=PI/2;hd.position.z=.72;g.add(hd);g.head=hd;
 for(let k=0;k<3;k++){const pv=new THREE.Group();pv.rotation.z=k*TAU/3;const f=new THREE.Mesh(new THREE.PlaneGeometry(.08,.022),fl);f.rotation.y=PI/2;f.position.set(0,.012,.07);pv.add(f);g.add(pv)}
 g.traverse(o=>{o.frustumCulled=false;o.renderOrder=986});return g}
// the Heavenly Crossbow (bought in the market): in the 3D Elf's hand, in the VR right hand, and in front of the camera on PC and phone
const XB={state:0,tp:null,fp:null,mat:null};
function xbLoad(){if(XB.state)return;XB.state=1;const get=n=>fetch(V('fp/'+n+'.txt')).then(r=>{if(!r.ok)throw 0;return r.text()}).then(b64buf);
 Promise.all([get('elf3d_xbow'),get('elf_xbow_fp')]).then(([a,b])=>{const A=wmPart(a),B=wmPart(b),mk=P=>{const g=P.xbow;g.morphAttributes.position=[P.xbowr.attributes.position];return g};XB.tp=mk(A);XB.fp=mk(B);
  const t=texLoader.load('fp/elf_xbow.jpg');t.encoding=THREE.sRGBEncoding;sharpTex(t);XB.mat=new THREE.MeshStandardMaterial({map:t,metalness:.12,roughness:.7,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.08,morphTargets:true});XB.state=2}).catch(()=>{XB.state=3;setTimeout(()=>{XB.state=0},15000)})}
// the new models: the Heavenly Axe, the Wizard's staff and the Valkyrie's wings, each loaded the first time it is needed
const HAXE={state:0,ok:0,h:null,mat:null},WSTF={state:0,geo:null,mat:null},WING={state:0,l:null,r:null,mat:null};
// a glow that follows the texture (bright parts glow, dark carving stays dark) instead of washing the whole thing one flat colour
// crisp detail when a weapon is seen at an angle
function sharpTex(t){try{t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())}catch(e){}}
function texGlow(m){if(m&&m.map&&m.emissiveMap!==m.map){m.emissiveMap=m.map;m.needsUpdate=true}}
function fpModel(o,file,done,texName){if(o.state)return;o.state=1;fetch(V('fp/'+file+'.txt')).then(r=>{if(!r.ok)throw 0;return r.text()}).then(b64buf).then(b=>{const P=wmPart(b),t=texLoader.load('fp/'+(texName||file)+'.jpg');t.encoding=THREE.sRGBEncoding;sharpTex(t);done(P,t);o.state=2}).catch(()=>{o.state=3;setTimeout(()=>{o.state=0},15000)})}
function haxeLoad(){fpModel(HAXE,'haxe',(P,t)=>{HAXE.h=P.haxe_h;HAXE.mat=new THREE.MeshStandardMaterial({map:t,metalness:.2,roughness:.62,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.1});const pl=POOLS.haxe;if(pl){pl.m.geometry=P.haxe_t;pl.m.material.map=t;pl.m.material.needsUpdate=true}HAXE.ok=1})}
const HAXE_LM=[0.0651,-0.0027,0.9979,0,0.0365,0.9993,0.0003,0,0.9972,-0.0364,-0.0651,0,-0.0031,-0.0054,0.0005,1];
const XB_RM=[-0.27593,-0.16262,0.0795,0,-0.15715,0.14329,-0.25233,0,0.08982,-0.24884,-0.19725,0,-0.01392,0.03273,0.01862,1];
const HAXEV={state:0,geo:null,mat:null};
// ---------- the Barbarian's axe for power levels 1-5 (the Heavenly Axe stays the bought weapon). Each power level tints it.
// One model in three placements like the Heavenly Axe: on his body's hand, thrown, and in VR hands. VR uses the 4K picture.
const NAXE={state:0,ok:0,h:null,t:null,mat:null,tex:null,k4:0},NAXEV={state:0,geo:null,mat:null};
function naxeLoad(){fpModel(NAXE,'naxe',(P,t)=>{NAXE.h=P.naxe_h;NAXE.t=P.naxe_t;NAXEV.geo=P.naxe_v;NAXE.tex=t;NAXE.mat=new THREE.MeshStandardMaterial({map:t,metalness:.25,roughness:.6,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.08});
  NAXE.matM=NAXE.mat.clone();NAXE.matM.side=THREE.DoubleSide;NAXEV.mat=NAXE.mat.clone();NAXEV.mat.side=THREE.DoubleSide;const pl=POOLS.naxe;if(pl){pl.m.geometry=P.naxe_t;pl.m.material.map=t;texGlow(pl.m.material);pl.m.material.emissiveIntensity=.08;pl.m.material.needsUpdate=true}NAXE.ok=1;NAXEV.state=2})}
function naxevLoad(){naxeLoad()}
function naxe4k(){if(NAXE.k4||!NAXE.ok||!renderer.xr.isPresenting)return;NAXE.k4=1;texLoader.load(V('fp/naxe_4k.jpg'),t=>{t.encoding=THREE.sRGBEncoding;sharpTex(t);for(const m of [NAXE.mat,NAXE.matM,NAXEV.mat,POOLS.naxe&&POOLS.naxe.m.material])if(m){m.map=t;m.emissiveMap=t;m.needsUpdate=true}},undefined,()=>{NAXE.k4=0})}
// power-level colour: a tint over the steel and wood, and from level 3 a glow in the hero's colour
function naxeTier(m,p){const t=p.tier||1;m.color.setHex((p.H.tint&&p.H.tint[t-1])||0xffffff);m.emissive.setHex(t>=3?(p.H.glow&&p.H.glow[t-1])||0xff8040:0xffffff);m.emissiveIntensity=t>=3?.32:.08}
function haxevLoad(){fpModel(HAXEV,'haxe_v',(P,t)=>{HAXEV.geo=P.haxe_v;HAXEV.mat=new THREE.MeshStandardMaterial({map:t,metalness:.2,roughness:.62,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.1,side:THREE.DoubleSide})},'haxe')}
// ---------- Heavenly Gatling Staff: staff body, a spinning barrel, and the winged cap (the Heavenly Seeker)
const GAT={state:0,body:null,bar:null,cap:null,mat:null,snd:{}};
function gatLoad(){fpModel(GAT,'gstaff',(P,t)=>{GAT.body=P.gbody;GAT.bar=P.gbar;GAT.cap=P.gcap;GAT.mat=new THREE.MeshStandardMaterial({map:t,metalness:.2,roughness:.6,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.1,side:THREE.DoubleSide})})}
function gatMesh(){const g=new THREE.Group(),b=new THREE.Mesh(GAT.body,GAT.mat),r=new THREE.Mesh(GAT.bar,GAT.mat);for(const m of [b,r]){m.frustumCulled=false;g.add(m)}g.bar=r;
 const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:haloTex(),color:0xfff0b0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));fl.position.set(0,0,-.6);fl.scale.set(.35,.35,1);g.add(fl);g.flash=fl;return g}
function gatPose(g,p){const now=G.time,dt=clamp(now-(g.lt===undefined?now:g.lt),0,.1);g.lt=now;g.bar.rotation.z-=(p.gspin||0)*42*(dt||.016);const firing=(p.gspin||0)>.7&&(p.gfire||p.anim>.05);g.flash.material.opacity=firing?.55+Math.random()*.4:0}
// barrel spin: holding fire spins it up; it fires once it is fast enough, then winds down
function gatSpin(p,want,dt){if(p.gover>0){p.gover-=dt;want=false;if(p.gover<=0){p.gover=0;p.gheat=.35;if(p.local&&!p.ai)pmsg(p,'The Gatling Staff has cooled')}}
 p.gspin=clamp((p.gspin||0)+(want?dt*2.4:-dt*1.1),0,1);p.gfire=want&&p.gspin>.7;
 if(p.gfire){p.gheat=(p.gheat||0)+dt/(hasU(p,64)?12:6);if(p.gheat>=1){p.gheat=1;p.gover=4;p.gfire=false;if(p.local&&!p.ai){pmsg(p,'Overheated! Swing the staff while it cools');sfx('thud');noise(.8,.25,3000)}}}else p.gheat=Math.max(0,(p.gheat||0)-dt/3.5);
 if(p.local&&!p.ai){gatSound(p);if(GAT.mat){const h=p.gover>0?1:(p.gheat||0);GAT.mat.emissive.setRGB(.09+h*.9*(1+Math.sin(G.time*20)*.15*(p.gover>0?1:0)),.12+h*.15,.19*(1-h))}}}
function gatFire(p){if(p.gover>0){const g=p.gat;p.gat=false;p.cd2=0;ability2(p);p.gat=g;p.cool=.55;return}if((p.gspin||0)<.7){p.cool=.03;return}const t=p.tier;p.anim=1;shoot(p,'bolt',rf(-.035,.035),{speed:48,dmg:.9+t*.35,pierce:0,life:.8,r:.32,knock:.5,scale:.42,stun:0,tint:0xfff0a0,glow:0xffe080,gat:1});p.cool=.075*((p.buff==='haste'&&p.buffT>0)?.62:1)}
function gatSound(p){if(!AC)return;const S=GAT.snd;if(!S.ld){S.ld=1;for(const n of ['spin','fire'])fetch(V('music/gat-'+n+'.mp3')).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,no)=>{const q=AC.decodeAudioData(b,ok,no);if(q&&q.then)q.then(ok,no)})).then(buf=>{S[n]=buf}).catch(()=>{})}
 const sp=p.gspin||0,on=sp>.02&&!(G&&G.paused);for(const n of ['spin','fire']){if(!S[n])continue;if(!S[n+'S']&&on){const g=AC.createGain();g.gain.value=0;g.connect(AC.destination);const src=AC.createBufferSource();src.buffer=S[n];src.loop=true;src.loopStart=.04;src.loopEnd=S[n].duration-.04;src.connect(g);src.start();S[n+'S']=src;S[n+'G']=g}
  if(S[n+'S']){const tgt=n==='spin'?sp*.22:(p.gfire?.27:0),r=n==='spin'?.45+sp*.85:.9+sp*.2;S[n+'G'].gain.setTargetAtTime(on?tgt:0,AC.currentTime,.05);S[n+'S'].playbackRate.setTargetAtTime(r,AC.currentTime,.05);if(!on&&sp<=0){try{S[n+'S'].stop()}catch(e){}S[n+'S']=null}}}}
// the Heavenly Seeker: the winged cap flies off and leaves a line of light to the pool and the way out, fading over 25 seconds
function seekPath(x,z,tx,tz){const W=G.W,H=G.H,g=G.g,n=W*H,prev=new Int32Array(n).fill(-1),q=new Int32Array(n);const s=Math.floor(z/T)*W+Math.floor(x/T),e=Math.floor(tz/T)*W+Math.floor(tx/T);if(s<0||e<0||s>=n||e>=n)return null;let h=0,t=0;q[t++]=s;prev[s]=s;const SL=G.spireLink&&G.spireLink.size?G.spireLink:null;
 while(h<t){const k=q[h++];if(k===e)break;const i=k%W,j=(k/W)|0;const nb=[i>0?k-1:-1,i<W-1?k+1:-1,j>0?k-W:-1,j<H-1?k+W:-1];if(SL){const o=SL.get(k);if(o!==undefined)nb.push(o)}for(const m of nb)if(m>=0&&prev[m]<0&&g[m]!==1){prev[m]=k;q[t++]=m}}
 if(prev[e]<0)return null;const path=[];for(let k=e;k!==s;k=prev[k])path.push(k);path.push(s);return path.reverse()}
function seeker(p){if((p.cdS||0)>0){pmsg(p,'Heavenly Seeker ready in '+Math.ceil(p.cdS)+'s');return}p.cdS=30;sfx('potion');sfx('up');
 const tg=[];if(G.pools)for(const pl of G.pools)tg.push([pl.x,pl.z,0x9fe8ff]);if(G.exit&&!G.exitLocked)tg.push([G.exit.x,G.exit.z,0xffe080]);if(!tg.length){pmsg(p,'The Seeker finds no pool or way out here');return}
 const pts=[];for(const [tx,tz,col] of tg){const pa=seekPath(p.x,p.z,tx,tz);if(!pa)continue;let d=0;for(let a=0;a<pa.length;a++){const k=pa[a],cx=(k%G.W)*T+T/2,cz=((k/G.W)|0)*T+T/2;pts.push([cx,cz,col,d]);if(a+1<pa.length){const k2=pa[a+1],c2x=(k2%G.W)*T+T/2,c2z=((k2/G.W)|0)*T+T/2;if(Math.hypot(c2x-cx,c2z-cz)<T*1.5)pts.push([(cx+c2x)/2,(cz+c2z)/2,col,d+.5])}d++}}
 if(!G.seek)G.seek=[];const pos=new Float32Array(pts.length*3),colr=new Float32Array(pts.length*3),c=new THREE.Color();pts.forEach((q,i)=>{pos[i*3]=q[0];pos[i*3+1]=.35;pos[i*3+2]=q[1];c.setHex(q[2]);colr[i*3]=c.r;colr[i*3+1]=c.g;colr[i*3+2]=c.b});
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(colr,3));geo.setDrawRange(0,0);
 const pm=new THREE.Points(geo,new THREE.PointsMaterial({size:.55,map:haloTex(),vertexColors:true,transparent:true,opacity:1,blending:THREE.AdditiveBlending,depthWrite:false}));pm.frustumCulled=false;G.lg.add(pm);
 let cap=null;if(GAT.state===2){cap=new THREE.Mesh(GAT.cap,GAT.mat);cap.scale.setScalar(2.2);cap.position.set(p.x,1.3,p.z);G.lg.add(cap)}
 G.seek.push({pm,geo,n:pts.length,t:0,cap,pts});p.shOff=25;pmsg(p,'Heavenly Seeker! Follow the light: your shield is down while it shines')}
function seekTick(dt){if(!G.seek||!G.seek.length)return;for(const S of G.seek){S.t+=dt;const shown=Math.min(S.n,Math.floor(S.t*60));S.geo.setDrawRange(0,shown);S.pm.material.opacity=S.t<20?1:Math.max(0,(25-S.t)/5);
  if(S.cap){const q=S.pts[Math.min(S.n-1,shown)];if(q&&S.t<3){S.cap.position.x+=(q[0]-S.cap.position.x)*Math.min(1,dt*6);S.cap.position.z+=(q[1]-S.cap.position.z)*Math.min(1,dt*6);S.cap.rotation.y+=dt*6;S.cap.position.y=1.1+Math.sin(S.t*6)*.15}else{G.lg.remove(S.cap);S.cap=null}}
  if(S.t>=25){G.lg.remove(S.pm);S.geo.dispose();S.dead=1}}G.seek=G.seek.filter(S=>!S.dead)}
function wstaffLoad(){fpModel(WSTF,'wstaff',(P,t)=>{WSTF.geo=P.wstaff;WSTF.mat=new THREE.MeshStandardMaterial({map:t,metalness:.15,roughness:.62,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.08})})}
function wingsLoad(){fpModel(WING,'wings',(P,t)=>{WING.l=P.wl;WING.r=P.wr;WING.mat=new THREE.MeshStandardMaterial({map:t,roughness:.85,metalness:0,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.06,side:THREE.DoubleSide,transparent:true,alphaTest:.3})})}
// her wings ride on her back: folded while she walks, spread and beating while she flies
// her heavenly wings sit on her helmet in place of its little wings, matched to every sprite pose and angle, and beat faster in flight
const VHEAD={"idle":[[[-0.008,0.878],[-0.02,0.872],[0.014,0.877],[0.025,0.876],[-0.004,0.874],[-0.053,0.874],[-0.07,0.872],[-0.008,0.87]]],"atk":[[[-0.07,0.909],[-0.074,0.885],[-0.008,0.875],[0.02,0.9],[0.055,0.885],[0.082,0.896],[-0.004,0.891],[0.037,0.907]]],"aim":[[[-0.053,0.814],[-0.105,0.823],[-0.125,0.832],[-0.012,0.896],[0.014,0.83],[0.033,0.894],[0.072,0.817],[-0.02,0.896]]],"open":[[[-0.053,0.814],[-0.068,0.882],[-0.043,0.869],[-0.041,0.896],[0.002,0.81],[0.033,0.894],[0.02,0.896],[-0.02,0.896]]],"run":[[[0.006,0.83],[-0.091,0.874],[-0.002,0.877],[0.012,0.881],[0.012,0.881],[0.012,0.881],[-0.005,0.877],[-0.042,0.881]]],"runF":[[[0.046,0.89]],[[0.076,0.903]],[[0.092,0.905]],[[0.07,0.843]],[[0.09,0.907]],[[0.059,0.909]]],"kneel":[[[-0.037,0.896],[-0.018,0.896],[-0.018,0.896],[-0.018,0.896],[0.011,0.896],[0.006,0.894],[0.006,0.894],[0.006,0.894]],[[0.001,0.828],[0.022,0.821],[0.022,0.821],[0.022,0.821],[0.016,0.837],[-0.037,0.83],[-0.037,0.83],[-0.037,0.83]],[[0.002,0.742],[0.064,0.726],[0.064,0.726],[0.064,0.726],[-0.011,0.742],[-0.065,0.724],[-0.065,0.724],[-0.065,0.724]],[[0.006,0.671],[0.116,0.676],[0.116,0.676],[0.116,0.676],[-0.007,0.708],[-0.127,0.66],[-0.127,0.66],[-0.127,0.66]]],"spec":[[[0.05,0.854],[0.055,0.839],[0.055,0.839],[0.055,0.839],[0.05,0.854],[-0.061,0.839],[-0.061,0.839],[-0.061,0.839]],[[-0.035,0.76],[0.074,0.548],[0.074,0.548],[0.074,0.548],[0.031,0.76],[-0.076,0.548],[-0.076,0.548],[-0.076,0.548]]],"die":[[[-0.033,0.894],[-0.033,0.894],[-0.033,0.894],[-0.062,0.656],[-0.062,0.656],[0.06,0.656],[0.03,0.894],[0.03,0.894]],[[-0.033,0.695],[-0.033,0.695],[-0.033,0.695],[-0.062,0.656],[-0.062,0.656],[0.06,0.656],[0.028,0.695],[0.028,0.695]],[[-0.159,0.432],[-0.159,0.432],[-0.159,0.432],[-0.159,0.432],[-0.159,0.432],[0.157,0.432],[0.157,0.432],[0.157,0.432]]]};
function wingTick(p,dt){const b=p.body;if(!p.wings||!b.vk||(b.h3&&b.h3.g.visible)){if(p.wingG)p.wingG.visible=false;return}wingsLoad();if(WING.state!==2)return;
 if(!p.wingG){const g=new THREE.Group(),inner=new THREE.Group(),l=new THREE.Mesh(WING.l,WING.mat),r=new THREE.Mesh(WING.r,WING.mat);inner.rotation.y=PI;for(const m of [l,r]){m.frustumCulled=false;inner.add(m)}g.add(inner);g.wl=l;g.wr=r;b.root.add(g);p.wingG=g}
 const g=p.wingG,S=SPR.valkyrie,k=b.vk,X=S.xs[k.pick],w=X?S.h*(X.fw||256)/512:S.h/2,h=X?S.h*(X.fh||512)/512:S.h,T_=VHEAD[k.pick]||VHEAD.idle,row=T_[Math.min(k.fr,T_.length-1)]||T_[0],hp=row[Math.min(k.col,row.length-1)]||[0,.88];
 g.visible=p.alive&&b.root.visible;if(!g.visible)return;const lm=b.root.layers.mask;g.layers.mask=g.wl.layers.mask=g.wr.layers.mask=g.children[0].layers.mask=lm;
 g.rotation.y=b.bb.rotation.y;const ry=g.rotation.y,lx=hp[0]*w,ly=hp[1]*h+.03;g.position.set(Math.cos(ry)*lx+Math.sin(ry)*.07,ly,-Math.sin(ry)*lx+Math.cos(ry)*.07);
 const fly=p.flyH>.1,flap=fly?Math.sin(G.time*10+p.i)*.5:Math.sin(G.time*2.2+p.i)*.08,up=.45;g.wl.rotation.z=-(up+flap);g.wr.rotation.z=up+flap;g.wl.position.x=-.07;g.wr.position.x=.07;g.scale.setScalar(.32)}
function xbMesh(fp){const m=new THREE.Mesh(fp?XB.fp:XB.tp,XB.mat);m.frustumCulled=false;return m}
// the limbs snap forward as a bolt flies, then it cocks again
function xbBend(m,p){const mi=m.morphTargetInfluences;if(!mi)return;const tg=clamp((p.anim-.25)*1.6,0,1);mi[0]+=(tg-mi[0])*(tg>mi[0]?.7:.12)}
function xbFP(p,vr){const want=p.local&&!p.ai&&p.alive&&p.hero==='elf'&&p.xbow&&!vr;if(!want){if(p.xbF)p.xbF.visible=false;return false}xbLoad();if(XB.state!==2)return false;
 if(!p.xbF){p.xbF=xbMesh(true);p.xbF.scale.setScalar(.62);p.xbF.rotation.set(.05,.1,0);p.cam.add(p.xbF);setLayer(p.xbF,20+p.i)}p.xbF.visible=true;p.xbF.position.set(.27,-.31+Math.sin(G.time*7)*.006*(p.moving||0),-.58+p.anim*.07);xbBend(p.xbF,p);return true}
function elfModelTick(p){const M=HM.elf,a=p.anim;hmAttach(M);
 if(p.xbow){xbLoad();if(XB.state===2){if(!M.xb)M.xb=xbMesh(true);xbHold(M.xb,p);M.l.parts.bow.visible=false;
  // his left hand: his right fist, mirrored (the left model is one piece with the bow)
  if(!M.arm2){const g=new THREE.Group(),src=M.r.parts.fist||M.r.children[0],m=new THREE.Mesh(src.geometry,src.material.clone());m.material.side=THREE.DoubleSide;m.frustumCulled=false;m.renderOrder=src.renderOrder||986;g.add(m);M.arm2=g}
  if(M.arm2.parent!==XR.left)XR.left.add(M.arm2);M.arm2.scale.x=-1;M.arm2.traverse(c=>c.layers.mask=M.r.layers.mask);M.arm2.visible=handNear(XR.left);if(M.str)M.str.visible=false;if(M.arrow)M.arrow.visible=false;ELF.drawn=false;return}}
 else if(M.xb){M.xb.visible=false;M.l.parts.bow.visible=true;if(M.str)M.str.visible=true}
 if(M.arm2)M.arm2.visible=false;
 if(!M.rest){const g=M.l.parts.bow.geometry;M.rest=g.attributes.position.array.slice();M.k=-1;
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(9),3));M.str=new THREE.Line(sg,new THREE.LineBasicMaterial({color:0xe8e2d0}));M.str.frustumCulled=false;M.l.add(M.str);
  M.arrow=elfArrow();M.l.add(M.arrow)}
 const rel=a>.12,u=EB.u,ar=EB.a;
 _nl.set(0,.01,-.04);XR.right.localToWorld(_nl);ELF.nock.copy(_nl);M.l.worldToLocal(_nl);M.l.getWorldPosition(ELF.grip);
 const d=_nl.x*ar[0]+_nl.y*ar[1]+_nl.z*ar[2],along=_nl.x*u[0]+_nl.y*u[1]+_nl.z*u[2];
 const drawn=!rel&&d>.06&&_nl.length()<.9&&Math.abs(along)<.35,k=drawn?clamp((d-.06)/.45,0,1):0;ELF.drawn=drawn;
 if(Math.abs(k-M.k)>.01){M.k=k;const g=M.l.parts.bow.geometry,P=g.attributes.position.array,R=M.rest,b=.09*k;
  for(let i=0;i<P.length;i+=3){const s=(R[i]*u[0]+R[i+1]*u[1]+R[i+2]*u[2])/.46,w0=Math.max(0,Math.abs(s)-.1),w=w0*w0/.81*b;P[i]=R[i]+ar[0]*w;P[i+1]=R[i+1]+ar[1]*w;P[i+2]=R[i+2]+ar[2]*w}
  g.attributes.position.needsUpdate=true}
 const b=.09*k,S=M.str.geometry.attributes.position.array;
 S[0]=EB.tT[0]+ar[0]*b;S[1]=EB.tT[1]+ar[1]*b;S[2]=EB.tT[2]+ar[2]*b;S[6]=EB.tB[0]+ar[0]*b;S[7]=EB.tB[1]+ar[1]*b;S[8]=EB.tB[2]+ar[2]*b;
 if(drawn){S[3]=_nl.x;S[4]=_nl.y;S[5]=_nl.z}else{S[3]=(S[0]+S[6])/2;S[4]=(S[1]+S[7])/2;S[5]=(S[2]+S[8])/2}M.str.geometry.attributes.position.needsUpdate=true;
 const A=M.arrow;A.visible=!rel;if(!rel){A.position.copy(_nl);if(drawn)A.lookAt(ELF.grip);else{XR.right.getWorldQuaternion(_q);_tg.set(0,0,-1).applyQuaternion(_q).add(ELF.nock);A.lookAt(_tg)}
  const gl=p.tier>=3&&p.H.glow?p.H.glow[p.tier-1]:0;A.head.material.emissive.setHex(gl||0)}
 M.r.parts.fist.visible=!rel;M.r.parts.open.visible=rel;M.r.position.set(0,0,0);M.r.rotation.z=0}
function hmHide(except){for(const k in HM){const M=HM[k];if(M.state===2&&k!==except){M.r.visible=M.l.visible=false;if(M.lx)M.lx.visible=false;
  for(const q in M){if(q==='r'||q==='l')continue;const v=M[q];if(!v||typeof v!=='object')continue;if(v.isObject3D)v.visible=false;else if(v.l&&v.l.isObject3D){v.l.visible=false;if(v.r&&v.r.isObject3D)v.r.visible=false}}}}}
// your 3D hands only show when the controller is actually at your side (a lost or stray controller pose won't leave a hand and weapon floating out in the room)
const _hc=new THREE.Vector3(),_hh=new THREE.Vector3();
function handNear(c){const p=players[0];if(!c||!p||!p.cam)return false;p.cam.getWorldPosition(_hc);c.getWorldPosition(_hh);return _hc.distanceTo(_hh)<1.05}
function hmAttach(M){if(M.r.parent!==XR.right)XR.right.add(M.r);if(M.l.parent!==XR.left)XR.left.add(M.l);M.r.visible=handNear(XR.right);M.l.visible=handNear(XR.left)}
// Barbarian: plain axe in his right fist (skull axe at tier 5, glowing from tier 3); on the throw it's gone and his open hand shows; open gauntlet hand on the left
function barbModelTick(p){const M=HM.barbarian,a=p.anim,t=p.tier;hmAttach(M);
 const snap=a>.55?Math.sin((1-a)/.45*PI):0;M.r.position.set(0,snap*.04,-snap*.14);M.r.rotation.x=-snap*.7;
 const out=a>.12&&a<.7,five=t>=5,P=M.r.parts;P.hand.visible=P.axe.visible=!out&&!five;P.hand5.visible=P.axe5.visible=!out&&five;P.empty.visible=out;
 const ax=five?P.axe5:P.axe;texGlow(ax.material);ax.material.emissive.setHex(t>=3?(p.H.glow&&p.H.glow[t-1])||0xff8040:0xffffff);ax.material.emissiveIntensity=t>=3?.4:.12;
 M.l.position.set(0,Math.sin(p.bob||0)*.006,0);
 {const hv=!!p.haxe,VS=HAXEV;if(M.hx&&!hv){M.hx.r.visible=false;M.hx.l.visible=false}if(hv)haxevLoad();
 if(hv&&VS.state===2){let C=hv?M.hx:M.nx;if(!C){const r=new THREE.Mesh(VS.geo,hv?VS.mat:VS.mat.clone());r.frustumCulled=false;M.r.add(r);
   const g=new THREE.Group(),fist=new THREE.Mesh(P.hand.geometry,P.hand.material.clone()),ax=new THREE.Mesh(VS.geo,hv?VS.mat:VS.mat.clone());fist.material.side=THREE.DoubleSide;for(const m of [fist,ax]){m.frustumCulled=false;g.add(m)}g.scale.x=-1;g.fist=fist;g.ax=ax;g.traverse(c=>{c.renderOrder=986;c.layers.mask=M.r.layers.mask});C={r,l:g};if(hv)M.hx=C;else M.nx=C}
  const dual=hv||!!p.axe2,whirl=p.heliT>0,outR=(dual?!!p.outR:out)||whirl,aL=p.animL||0,outL=!!p.outL||whirl;if(!hv){naxeTier(C.r.material,p);naxeTier(C.l.ax.material,p)}
  P.axe.visible=P.axe5.visible=P.hand5.visible=false;P.hand.visible=!outR;P.empty.visible=outR;C.r.visible=!outR;
  if(dual){if(C.l.parent!==XR.left)XR.left.add(C.l);const sL=aL>.55?Math.sin((1-aL)/.45*PI):0;C.l.position.set(0,sL*.04,-sL*.14);C.l.rotation.x=-sL*.7;C.l.visible=!outL&&handNear(XR.left);M.l.visible=outL&&handNear(XR.left)}else{C.l.visible=false;M.l.visible=handNear(XR.left)}return}}
 }
function wizModelTick(p){const M=HM.wizard,firing=p.anim>.05,sw=wizSwap(p),mh=sw?XR.left:XR.right,sh=sw?XR.right:XR.left;
 if(M.r.parent!==mh)mh.add(M.r);if(M.l.parent!==sh)sh.add(M.l);M.r.scale.x=M.l.scale.x=sw?-1:1;if(sw&&!M.dbl){M.dbl=1;for(const g of [M.r,M.l])g.traverse(c=>{if(c.material){c.material.side=THREE.DoubleSide;c.material.needsUpdate=true}})}M.r.visible=handNear(mh);M.l.visible=handNear(sh);
 if(p.gat){gatLoad();if(GAT.state===2){if(!M.gat){M.gat=gatMesh();M.gat.traverse(c=>c.renderOrder=986)}
   // bigger, and gripped through the palm on the narrow handle just behind the barrel housing; the back end angles down under his forearm
   // so the orb sits below the arm instead of inside it (the barrels tip up a little and the shots follow them)
   M.gat.scale.setScalar(1.12);M.gat.rotation.set(.24,0,0);M.gat.position.set(0,-.0134,-.1438);
   if(M.gat.parent!==mh)mh.add(M.gat);M.gat.layers.mask=M.r.layers.mask;M.gat.traverse(c=>c.layers.mask=M.r.layers.mask);M.gat.visible=handNear(mh);gatPose(M.gat,p);M.l.visible=false;
   // his other hand: the same arm, mirrored, without the magic
   if(!M.arm2){const g=new THREE.Group(),src=M.r.parts.arm,m=new THREE.Mesh(src.geometry,src.material.clone());m.material.side=THREE.DoubleSide;m.frustumCulled=false;m.renderOrder=986;g.add(m);M.arm2=g}
   if(M.arm2.parent!==sh)sh.add(M.arm2);M.arm2.scale.x=sw?1:-1;M.arm2.traverse(c=>c.layers.mask=M.r.layers.mask);M.arm2.visible=handNear(sh);M.r.parts.disk.visible=false;M.r.position.set(0,p.gfire?Math.random()*.004:0,0);for(const k of ['hand','staff','sr','sl'])if(WH[k])WH[k].visible=false;return}}
 else if(M.gat){M.gat.visible=false;M.r.parts.disk.visible=true}
 if(M.arm2)M.arm2.visible=false;
 M.r.parts.disk.visible=!!p.holy;
 M.r.position.set(0,0,firing?-.03*p.anim:0);M.r.parts.disk.material.color.setScalar(1+(firing?p.anim*.8:0));
 M.l.rotation.x=p.anim2>0?-Math.sin(Math.min(1,p.anim2)*PI)*.7:0;
 for(const k of ['hand','staff','sr','sl'])if(WH[k])WH[k].visible=false}
// Valkyrie: dagger in the right hand (thrown: the arm snaps forward and her open, empty hand shows until the next one is drawn), open bracer hand on the left
function valkModelTick(p){const M=HM.valkyrie,a=p.anim;hmAttach(M);
 const snap=a>.6?Math.sin((1-a)/.4*PI):0;M.r.position.set(0,snap*.03,-snap*.12);M.r.rotation.x=-snap*.5;
 const d=M.r.parts.dagger,out=a>.12&&a<.75;d.visible=M.r.parts.hand.visible=!out;if(M.r.parts.empty)M.r.parts.empty.visible=out;
 // tier 3+: she throws two at once, so her left hand holds a mirrored dagger and throws with the right
 const tw=M.l.twin,two=!!tw&&p.tier>=3;M.l.parts.hand.visible=!two;if(tw){const aL=valkDual(p)?(p.animL||0):a,outL=aL>.12&&aL<.75;tw.visible=two;tw.parts.hand.visible=tw.parts.dagger.visible=!outL;if(tw.parts.empty)tw.parts.empty.visible=outL}texGlow(d.material);d.material.emissive.setHex(p.tier>=5?0x9fd8ff:p.tier>=3?0xffc070:0xffffff);d.material.emissiveIntensity=p.tier>=3?.4:.12;
 if(two){M.l.position.set(0,snap*.03,-snap*.12);M.l.rotation.x=-snap*.5}else{M.l.position.set(0,Math.sin(p.bob||0)*.006,0);M.l.rotation.x=0}}
function wizHandsTick(p){p0=p;hmLoad('wizard');if(HM.wizard.state===2){wizModelTick(p);return}if(!WH.hand){const H=WHD.hand,S=WHD.staff;WH.hand=whMesh('vr_hand_r',H.w,H.h,H.g[0],H.g[1],986);WH.staff=whMesh('vr_staff_l',S.w,S.h,S.g[0],S.g[1],986);
  WH.sr=whSleeve(WH.hand,'vr_sleeve_r',H,true);WH.sl=whSleeve(WH.staff,'vr_sleeve_l',S,false)}
 const firing=p.anim>.05;
 // right: magic hand (pivots at the wrist, points where the controller points, kicks a little when casting)
 const mh=magicHand(p),sh=wizSwap(p)?XR.right:XR.left;mh.getWorldPosition(_wp);mh.getWorldQuaternion(_wq);_f.set(0,0,-1).applyQuaternion(_wq);
 WH.hand.quaternion.setFromRotationMatrix(faceBasis(_wp,_f));WH.hand.position.copy(_wp).addScaledVector(_f,firing?.03*p.anim:0);WH.hand.visible=true;WH.sr.visible=true;
 // left: staff in the fist
 sh.getWorldPosition(_wp);sh.getWorldQuaternion(_wq);_f.set(0,0,-1).applyQuaternion(_wq);_f.y+=.35;_f.normalize();
 WH.staff.quaternion.setFromRotationMatrix(faceBasis(_wp,_f));if(p.anim2>0)WH.staff.rotateZ(Math.sin(p.anim2*PI)*.7);WH.staff.position.copy(_wp);WH.staff.visible=true;WH.sl.visible=true}
// with "See my body" on, you play with the hero's own hands and weapons: the separate floating arms are put away
const BXB={m:null};
function xbHold(m,p){const left=xbSwap(p),xh=left?XR.left:XR.right;if(m.parent!==xh)xh.add(m);m.scale.set(left?-.72:.72,.72,.72);m.position.set(0,.01,.03);m.visible=true;xbBend(m,p)}
// Elf in his VR body with the bow: the bow rides your left controller the same way the VR-arms bow does (grip in your fist, string toward you),
// and pulling your right hand back draws it and aims from the nock, exactly like the arms view
const BBOW={m:null,src:null},BOW_M=[1.02410,0.86811,0.54781,0,0.25190,0.53763,-1.32288,0,-0.99512,1.02949,0.22890,0,-0.02508,-0.05014,-0.07065,1];/* grip in the fist, just ahead of your wrist */
function bodyBow(p){const R=p&&p.body&&p.body.h3,src=R&&R.ax&&R.ax[0];
 if(!p||p.hero!=='elf'||p.xbow||!XR.left||!XR.right||!src){if(BBOW.m)BBOW.m.visible=false;if(p&&p.hero==='elf')ELF.drawn=false;return}
 if(BBOW.src!==src){if(BBOW.m&&BBOW.m.parent)BBOW.m.parent.remove(BBOW.m);const m=new THREE.Mesh(src.geometry,src.material);m.morphTargetInfluences=src.morphTargetInfluences;m.morphTargetDictionary=src.morphTargetDictionary;m.frustumCulled=false;m.matrixAutoUpdate=false;m.matrix.fromArray(BOW_M);BBOW.m=m;BBOW.src=src}
 const m=BBOW.m;if(m.parent!==XR.left)XR.left.add(m);m.visible=true;m.layers.mask=src.layers.mask;
 _nl.set(0,.01,-.04);XR.right.localToWorld(_nl);ELF.nock.copy(_nl);XR.left.worldToLocal(_nl);XR.left.getWorldPosition(ELF.grip);const u=EB.u,ar=EB.a;
 const d=_nl.x*ar[0]+_nl.y*ar[1]+_nl.z*ar[2],along=_nl.x*u[0]+_nl.y*u[1]+_nl.z*u[2],drawn=p.anim<.12&&d>.06&&_nl.length()<.9&&Math.abs(along)<.35;ELF.drawn=drawn;
 if(drawn&&src.morphTargetInfluences)src.morphTargetInfluences[0]=Math.max(src.morphTargetInfluences[0],clamp((d-.06)/.45,0,1))}
function bodyXb(p){if(!p||p.hero!=='elf'||!p.xbow||!XR.right){if(BXB.m)BXB.m.visible=false;return}xbLoad();if(XB.state!==2)return;if(!BXB.m)BXB.m=xbMesh(true);xbHold(BXB.m,p)}
// a winged Valkyrie always uses her own 3D body in VR (her painted arms are only for before she earns her wings)
const bodyOn=p=>COMF.body||(p&&p.hero==='valkyrie'&&!!p.wings);
function bodyHands(p){return !!(p&&p.i===0&&p.local&&renderer.xr.isPresenting&&bodyOn(p)&&p.body&&p.body.h3&&p.body.h3.ik&&p.alive)}
function vrArtTick(p){if(bodyHands(p)){vrArtHide();wizHide();hmHide(null);if(p.vm)p.vm.root.visible=false;bodyXb(p);bodyBow(p);return}bodyXb(null);bodyBow(null);if(p.vm&&!VRART.on&&!p.vm.root.visible)p.vm.root.visible=true;if(!VRART.on||!p.alive||(G&&G.paused)){vrArtHide();wizHide();return}
 if(p.hero==='wizard'&&XR.left&&XR.right){vrArtHide();hmHide('wizard');wizHandsTick(p);return}
 if(p.hero==='elf'&&XR.left&&XR.right){hmLoad('elf');if(HM.elf.state===2){vrArtHide();for(const k in WH)if(WH[k])WH[k].visible=false;hmHide('elf');elfModelTick(p);return}}
 if(p.hero==='barbarian'&&XR.left&&XR.right){hmLoad('barbarian');if(HM.barbarian.state===2){vrArtHide();for(const k in WH)if(WH[k])WH[k].visible=false;hmHide('barbarian');barbModelTick(p);return}}
 if(p.hero==='valkyrie'&&XR.left&&XR.right){hmLoad('valkyrie');if(HM.valkyrie.state===2){vrArtHide();for(const k in WH)if(WH[k])WH[k].visible=false;hmHide('valkyrie');valkModelTick(p);return}}
 wizHide();
 let P=VRART.planes[p.hero];const wiz=p.hero==='wizard',L=FPL[p.hero];
 if(!P||P.cam!==p.cam){if(P){P.a.parent&&P.a.parent.remove(P.a);P.b&&P.b.parent&&P.b.parent.remove(P.b)}
  if(wiz){const w=VRW*1.22,h=w*9/16;P={a:vrPlane(w,h),b:vrPlane(w,h),w,h}}else{const h=VRH*.78*L.h;P={a:vrPlane(h*672/900,h),b:null,h}}
  P.cam=p.cam;p.cam.add(P.a);if(P.b)p.cam.add(P.b);VRART.planes[p.hero]=P}
 if(VRART.hero!==p.hero){vrArtHide();VRART.hero=p.hero}
 const S=FPSET[p.hero](p.tier,p),firing=p.anim>S.at,src=firing?S.fire:S.fire2&&p.anim>S.at2?S.fire2:S.idle;
 if(P.src!==src){P.src=src;P.a.material.map=vrTex(src);P.a.material.needsUpdate=true}
 const kick=(firing?18:p.anim*10)/700*VRH,bob=Math.sin(p.bob)*7/700*VRH,swing=wiz?0:p.hero==='barbarian'?-Math.sin(p.anim2*PI)*8:0;
 if(wiz){P.a.position.set(0,-VRH/2-.14*VRW+bob-kick*.4,VRZ);P.a.rotation.set(0,0,0);P.a.visible=true;
  const now=performance.now()/1000;if(p.vrDip===undefined)p.vrDip=now+5+Math.random()*6;let dip=0;const dt=now-p.vrDip;
  if(dt>0){dip=dt<.35?dt/.35:dt<1.15?1:dt<1.6?1-(dt-1.15)/.45:0;if(dt>=1.6)p.vrDip=now+6+Math.random()*7}
  const sw=p.anim2>0?Math.pow(Math.sin(Math.min(1,p.anim2)*PI),.6):0,d=Math.max(sw,dip*dip*(3-2*dip)),s2=firing?S.staffFire:S.staff;
  if(P.src2!==s2){P.src2=s2;P.b.material.map=vrTex(s2);P.b.material.needsUpdate=true}
  P.b.position.set(-d*.06*P.w,P.a.position.y-d*.78*P.h,VRZ+.001);P.b.rotation.set(0,0,-d*14*PI/180);P.b.visible=true}
 else{P.a.position.set((L.vdx!==undefined?L.vdx:(L.dx||0))*VRW,-VRH/2-L.dy*VRH+bob-kick,VRZ);P.a.rotation.set(0,0,-swing*PI/180);P.a.visible=true}}

// ---------- hidden healing springs with an angel princess (levels 10, 12, 14 ...)
const ANGEL_LINE='Brave hero, your quest is a hard one, and I wish to help you. Step into my healing waters and be restored.';
const ANGEL_FACE=new Image();ANGEL_FACE.src=V('sprites/angel_face.webp');
function ripTex(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');for(let i=0;i<7;i++){x.strokeStyle=`rgba(255,245,210,${.55-i*.06})`;x.lineWidth=5-i*.5;x.beginPath();x.arc(128,128,30+i*15,0,TAU);x.stroke()}return new THREE.CanvasTexture(c)}
function haloTex(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),gr=x.createRadialGradient(64,64,4,64,64,64);gr.addColorStop(0,'rgba(255,240,190,.9)');gr.addColorStop(.45,'rgba(255,220,150,.35)');gr.addColorStop(1,'rgba(255,210,140,0)');x.fillStyle=gr;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
function makePool(x,z){const grp=new THREE.Group();grp.position.set(x,0,z);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(2.3,.3,10,40),new THREE.MeshStandardMaterial({color:0xe2d8c6,roughness:.7}));rim.rotation.x=-PI/2;rim.position.y=.16;rim.receiveShadow=true;
 const water=new THREE.Mesh(new THREE.CircleGeometry(2.25,48),new THREE.MeshStandardMaterial({color:0x5cc8ee,emissive:0x2a9fd0,emissiveIntensity:.8,roughness:.06,metalness:.1,transparent:true,opacity:.9}));water.rotation.x=-PI/2;water.position.y=.13;
 const ring=new THREE.Mesh(new THREE.PlaneGeometry(4.4,4.4),new THREE.MeshBasicMaterial({map:ripTex(),transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}));ring.rotation.x=-PI/2;ring.position.y=.15;
 const angel=angel3d(2.5,.12);angel.position.set(x,1.2,z);const aL=new THREE.PointLight(0xffe6c0,.8,8,2);aL.position.set(0,2.2,1.2);angel.add(aL);
 const halo=new THREE.Mesh(new THREE.PlaneGeometry(3.6,4.2),new THREE.MeshBasicMaterial({map:haloTex(),transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false}));halo.position.set(0,1.4,-.05);angel.add(halo);
 grp.add(rim,water,ring);G.lg.add(grp);G.lg.add(angel);
 G.pools.push({x,z,r:2.2,water,ring,angel,halo,greeted:new Set(),blessed:new Set(),spoke:false,bub:null,bubT:0})}
function sayAngel(t){try{const u=new SpeechSynthesisUtterance(t);u.rate=.92;u.pitch=1.5;const f=speechSynthesis.getVoices().find(v=>/female|samantha|zira|victoria|karen|moira|tessa|fiona|aria|jenny/i.test(v.name));if(f)u.voice=f;speechSynthesis.cancel();speechSynthesis.speak(u);sayT=performance.now()}catch(e){}}
function angelBubble(pl){if(!pl.bub){const c=document.createElement('canvas');c.width=1024;c.height=300;const x=c.getContext('2d');
  x.fillStyle='rgba(30,20,10,.92)';x.fillRect(0,0,1024,300);x.strokeStyle='#ffd98a';x.lineWidth=8;x.strokeRect(4,4,1016,292);
  try{x.save();x.beginPath();x.arc(150,150,112,0,TAU);x.clip();x.drawImage(ANGEL_FACE,38,38,224,224);x.restore()}catch(e){}
  x.fillStyle='#ffd98a';x.font='bold 40px serif';x.fillText('Angel Princess',290,70);x.fillStyle='#fff3dc';x.font='34px sans-serif';
  let line='',y=120;for(const w of ANGEL_LINE.split(' ')){if(x.measureText(line+w).width>700){x.fillText(line,290,y);line='';y+=44}line+=w+' '}x.fillText(line,290,y);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2.7,.79),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false,fog:false}));m.renderOrder=995;m.position.set(pl.x,4.2,pl.z);G.lg.add(m);pl.bub=m}
 pl.bub.visible=true;pl.bubT=19}
// the angel's gifts, once per spring for each hero who steps in:
//  - the weapon jumps up a power level
//  - the first spring blesses every hero's weapon with light: thrown axes, knives, arrows and bolts light up the halls they fly through
//  - the Wizard's magic refills by itself, faster with each spring; from his second spring his bolts can turn monsters to stone
function angelBless(p){p.springs=(p.springs||0)+1;
 if(p.hero==='wizard'){p.manaRegen=Math.min(6,(p.manaRegen||0)+2);let m='Your magic now refills by itself';if(p.springs>=2){p.stone=Math.min(3,(p.stone||0)+1);m+=' · Your bolts can turn monsters to stone'}if(p.el)pmsg(p,m)}}
function poolTick(dt){const t=G.time;for(const p of players)if(p.manaRegen&&p.alive&&G.net!=='client')p.mana=Math.min(100,p.mana+p.manaRegen*dt);
 if(G.secret&&!G.secretOpen&&G.g[G.secret.k]===0){G.secretOpen=true;drawMapBase();sfx('up');for(const q of humans())pmsg(q,'A hidden spring!')}
 for(const p of players){if(p.blessT>0)p.blessT-=dt;if(p.sayT>0){p.sayT-=dt;if(p.sayT<=0&&p.el&&p.el.say)p.el.say.style.opacity=0}}
 if(!G.pools.length)return;
 // a faint golden shimmer on the hidden wall is the only clue
 if(G.secret&&!G.secretOpen&&Math.random()<dt*2.5){const s=G.secret,wx=(s.k%G.W)*T+T/2,wz=Math.floor(s.k/G.W)*T+T/2;spark(wx+rf(-2.1,2.1),rf(.6,2.6),wz+rf(-2.1,2.1),0xffe6a0,.9)}
 for(const pl of G.pools){pl.water.material.emissiveIntensity=.75+Math.sin(t*2.2)*.25;pl.ring.rotation.z=t*.25;pl.ring.material.opacity=.4+Math.sin(t*2.8)*.15;pl.angel.position.y=1.2+Math.sin(t*1.4)*.13;pl.halo.material.opacity=.5+Math.sin(t*1.7)*.15;
  if(Math.random()<dt*5)spark(pl.x+rf(-1.9,1.9),.35,pl.z+rf(-1.9,1.9),0xfff0b0,.7);
  if(pl.bub){pl.bubT-=dt;if(pl.bubT<=0)pl.bub.visible=false}
  for(const p of players){if(!p.alive)continue;const d=Math.hypot(p.x-pl.x,p.z-pl.z),fast=p.hero==='barbarian'||p.hero==='valkyrie';
   if(d<pl.r){if(G.net!=='client'){p.hp=Math.min(p.max,p.hp+p.max*.7*dt);p.shield=Math.min(p.smax,p.shield+p.smax*.8*dt);p.mana=Math.min(100,p.mana+80*dt)}
    if(fast)p.blessT=60;if(Math.random()<dt*10)spark(p.x+rf(-.4,.4),rf(.4,1.8),p.z+rf(-.4,.4),0xbff4ff,.6);
    if(!p.inPool){p.inPool=true;if(p.el){pmsg(p,'The healing waters restore you'+(fast?' · Swift blessing for 60 seconds':''));sfx('potion')}if(!pl.blessed.has(p.i)){pl.blessed.add(p.i);angelBless(p)}}}
   else if(p.inPool&&d>pl.r+.3)p.inPool=false;
   if(p.el&&d<11&&(G.secretOpen||!G.secret)&&!pl.greeted.has(p.i)){pl.greeted.add(p.i);if(p.el.say){sayBox(p,'Angel Princess','sprites/angel_face.webp',ANGEL_LINE)}
    if(!pl.spoke){pl.spoke=true}if(renderer.xr.isPresenting&&p.i===0)angelBubble(pl)}}}}

// ---------- level 30: the Troll Spider's lair. One huge, dark cave with stalactites, his eggs, and him.
// He mostly stays put and turns to face you; he slams his hammer to send a straight shockwave, turns his back to fire red web orbs,
// lays eggs that hatch into baby troll spiders unless you smash them, and blinks out to reappear right in front of someone.
const TS={tex:{},mesh:null,eggM:[],remM:[],orbM:[],waveM:[],stal:null};
const BOSSMUL={barbarian:1.6,elf:.45,wizard:.85,valkyrie:.7};
const TSF=['front','q_r','q_l','side_r','side_l','bq_r','bq_l','back','raise','raise2','slam','slam2','gback','gbq_a','gbq_b','roar','roar_r','roar_l','roar_back','egg','egg_hatched','egg_smashed','orb','egg_web'];
function tsTex(n){let t=TS.tex[n];if(!t){t=TS.tex[n]=texLoader.load('sprites/ts_'+n+'.webp');t.encoding=THREE.sRGBEncoding}return t}
const TSV=`varying vec2 vUv;
#include <fog_pars_vertex>
void main(){vec3 c=(modelMatrix*vec4(0.,0.,0.,1.)).xyz;vec3 to=cameraPosition-c;to.y=0.;vec3 u=to/max(length(to),.001);vec3 r=vec3(u.z,0.,-u.x);
 vUv=uv;vec3 wp=c+r*position.x*length(modelMatrix[0].xyz)+vec3(0.,position.y*length(modelMatrix[1].xyz),0.);vec4 mvPosition=viewMatrix*vec4(wp,1.);gl_Position=projectionMatrix*mvPosition;
 #include <fog_vertex>
}`;
const TSFR=`uniform sampler2D map;uniform float op;uniform vec3 tint;varying vec2 vUv;
#include <fog_pars_fragment>
void main(){vec4 t=texture2D(map,vUv);if(t.a<.4||op<.02)discard;gl_FragColor=vec4(t.rgb*tint,op);
#include <fog_fragment>
}`;
// a great fire pit in his lair (a little past the middle, where the exit opens), so you can see him and his nest
function makeFirePit(lg,L){const ax=G.arena.x,az=G.arena.z,sx=L.start.cx*T+T/2,sz=L.start.cy*T+T/2,dl=Math.hypot(ax-sx,az-sz)||1;
 // the exit opens in the middle of the lair when he dies, so the pit sits ~7 m past it (away from where you come in), on open floor
 const bx=(ax-sx)/dl,bz=(az-sz)/dl,openAt=(px,pz)=>{for(let dj=-1;dj<=1;dj++)for(let di=-1;di<=1;di++){const i=Math.floor(px/T)+di,j=Math.floor(pz/T)+dj;if(i<0||j<0||i>=L.W||j>=L.H||L.g[j*L.W+i]!==0)return false}return true};
 let x=ax+bx*7,z=az+bz*7;for(const da of [0,.5,-.5,1,-1,1.6,-1.6,PI]){const c=Math.cos(da),sn=Math.sin(da),px=ax+(bx*c-bz*sn)*7,pz=az+(bx*sn+bz*c)*7;if(openAt(px,pz)){x=px;z=pz;break}}
 const g=new THREE.Group();g.position.set(x,0,z);const stone=stdv({color:0x5a5048,roughness:.95}),char=stdv({color:0x2a1a10,roughness:1,emissive:0x401004});
 for(let k=0;k<14;k++){const a=k/14*TAU,r=new THREE.Mesh(new THREE.DodecahedronGeometry(.42+Math.random()*.15,0),stone);r.position.set(Math.cos(a)*1.55,.25,Math.sin(a)*1.55);r.rotation.set(Math.random()*3,Math.random()*3,0);r.scale.y=.75;g.add(r)}
 for(let k=0;k<5;k++){const lg2=new THREE.Mesh(new THREE.CylinderGeometry(.12,.14,2.1,7),char);lg2.rotation.z=PI/2-.35;lg2.rotation.y=k/5*PI;lg2.position.y=.45;g.add(lg2)}
 const coal=new THREE.Mesh(new THREE.CircleGeometry(1.2,20),new THREE.MeshBasicMaterial({color:0xff5a10}));coal.rotation.x=-PI/2;coal.position.y=.06;g.add(coal);
 const fl=[];for(let k=0;k<9;k++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:haloTex(),color:k<3?0xffe080:k<6?0xff9a30:0xff5010,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));m.userData={a:Math.random()*TAU,r:Math.random()*.55,ph:Math.random()*TAU,s:.9+Math.random()*1.1};g.add(m);fl.push(m)}
 const L1=new THREE.PointLight(0xff8a3a,2.6,46,1.4);L1.position.y=2.2;g.add(L1);const L2=new THREE.PointLight(0xffb060,1.2,22,1.6);L2.position.y=1.1;g.add(L2);
 lg.add(g);G.fire={x,z,g,fl,L1,L2,coal,back:{x:bx,z:bz}}}
function fireTick(dt){const F=G.fire;if(!F)return;const t=G.time;
 F.L1.intensity=2.4+Math.sin(t*9)*.25+Math.sin(t*23)*.15+rf(-.1,.1);F.L2.intensity=1.1+Math.sin(t*13)*.2;F.coal.material.color.setRGB(1,.33+Math.sin(t*5)*.06,.06);
 for(const m of F.fl){const u=m.userData,k=(t*1.4+u.ph)%1;m.position.set(Math.cos(u.a+t)*u.r*(1-k),.4+k*2.6*u.s,Math.sin(u.a+t)*u.r*(1-k));m.scale.setScalar((1.6-k*1.2)*u.s);m.material.opacity=Math.sin(k*PI)*.9}
 if(Math.random()<dt*14)spark(F.x+rf(-.6,.6),rf(1,4),F.z+rf(-.6,.6),Math.random()<.5?0xffb040:0xff6020,.9);
 // you can't stand in the flames
 for(const p of players){if(!p.alive||(G.net==='client'&&!p.local))continue;const dx=p.x-F.x,dz=p.z-F.z,d=Math.hypot(dx,dz);if(d<1.9&&d>1e-3){p.x=F.x+dx/d*1.9;p.z=F.z+dz/d*1.9}}
 // its light pushes back the darkness while you're in the lair
 const me=players.find(q=>q.local)||players[0];const near=me&&inArena(me,6);scene.fog.density+=((near?.03:.078)-scene.fog.density)*Math.min(1,dt*1.5)}
function tsBill(w,h){const geo=new THREE.PlaneGeometry(w,h);geo.translate(0,h/2,0);const mat=new THREE.ShaderMaterial({uniforms:THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{map:{value:null},op:{value:1},tint:{value:new THREE.Color(1,1,1)}}]),vertexShader:TSV,fragmentShader:TSFR,fog:true,transparent:true,side:THREE.DoubleSide});mat.uniforms.tint={value:new THREE.Color(1,1,1)};
 const m=new THREE.Mesh(geo,mat);m.frustumCulled=false;return m}
function tsSetTex(m,n){const t=tsTex(n);if(m.material.uniforms.map.value!==t)m.material.uniforms.map.value=t}
// level 30: a huge, pitch-dark warren of rooms and web-sealed doorways (some rooms flooded) wrapped around the Troll Spider's cave at its heart
function genLair(lava){const W=62,H=62,g=new Uint8Array(W*H).fill(1),cx=31,cy=31,AR=10,arena=new Uint8Array(W*H),inRoom=new Uint8Array(W*H);
 for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const dx=i-cx,dy=j-cy,a=Math.atan2(dy,dx),R=9.6+Math.sin(a*3+1.3)*.9+Math.sin(a*5+.4)*.6;if(Math.hypot(dx,dy)<R){g[j*W+i]=0;arena[j*W+i]=1}}
 const rooms=[];let tries=0;
 while(rooms.length<26&&tries++<4000){const w=4+rnd(7),h=4+rnd(7),x=2+rnd(W-w-4),y=2+rnd(H-h-4);if(x<cx+AR+3&&x+w>cx-AR-3&&y<cy+AR+3&&y+h>cy-AR-3)continue;if(rooms.some(r=>x<r.x+r.w+2&&x+w+2>r.x&&y<r.y+r.h+2&&y+h+2>r.y))continue;rooms.push({x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)})}
 for(const r of rooms)for(let j=r.y;j<r.y+r.h;j++)for(let i=r.x;i<r.x+r.w;i++){g[j*W+i]=0;inRoom[j*W+i]=1}
 let si=0,sd=-1;rooms.forEach((r,k)=>{const d=Math.hypot(r.cx-cx,r.cy-cy);if(d>sd){sd=d;si=k}});
 const chain=[rooms[si]],left=rooms.filter((r,k)=>k!==si);
 while(left.length){const a=chain[chain.length-1];let bi=0,bd=1e9;left.forEach((r,k)=>{const d=Math.abs(r.cx-a.cx)+Math.abs(r.cy-a.cy);if(d<bd){bd=d;bi=k}});chain.push(left.splice(bi,1)[0])}
 const dig=(i,j,wd)=>{for(let a=0;a<wd;a++)for(let b=0;b<wd;b++){const x=i+a,y=j+b;if(x>0&&y>0&&x<W-1&&y<H-1)g[y*W+x]=0}};
 const corr=(a,b)=>{const wd=RNG()<.2?2:1;let x=a.cx,y=a.cy;if(RNG()<.5){while(x!==b.cx){dig(x,y,wd);x+=Math.sign(b.cx-x)}while(y!==b.cy){dig(x,y,wd);y+=Math.sign(b.cy-y)}}else{while(y!==b.cy){dig(x,y,wd);y+=Math.sign(b.cy-y)}while(x!==b.cx){dig(x,y,wd);x+=Math.sign(b.cx-x)}}dig(x,y,wd)};
 for(let k=0;k<chain.length-1;k++)corr(chain[k],chain[k+1]);
 const A={cx,cy};corr(chain[chain.length-1],A);
 chain.slice(1,-1).sort((a,b)=>Math.hypot(a.cx-cx,a.cy-cy)-Math.hypot(b.cx-cx,b.cy-cy)).slice(0,2).forEach(r=>corr(r,A));
 for(let k=0;k<5;k++){const a=chain[rnd(chain.length)],b=chain[rnd(chain.length)];if(a!==b)corr(a,b)}
 // the cave's rock pillars go in last so no tunnel cuts through them
 for(const [a,r] of [[.8,6],[2.4,6.3],[3.9,5.8],[5.5,6.2]]){const pi=Math.round(cx+Math.cos(a)*r),pj=Math.round(cy+Math.sin(a)*r);for(const [di,dj] of [[0,0],[1,0],[0,1],[1,1]])g[(pj+dj)*W+pi+di]=1}
 // webs over the narrow doorways into rooms and into the cave
 const open=k=>g[k]===0,room=k=>inRoom[k]||arena[k],webs=[];
 for(let j=2;j<H-2;j++)for(let i=2;i<W-2;i++){const k=j*W+i;if(g[k]!==0||room(k))continue;
  const h=g[k-W]===1&&g[k+W]===1&&open(k-1)&&open(k+1)&&(room(k-1)||room(k+1)),v=g[k-1]===1&&g[k+1]===1&&open(k-W)&&open(k+W)&&(room(k-W)||room(k+W));
  if((h||v)&&!webs.some(w=>Math.abs(w[0]-k)===1||Math.abs(w[0]-k)===W)&&RNG()<.8)webs.push([k,h?1:0])}
 if(lava)webs.length=0;for(const [k] of webs)g[k]=3;
 // a few rooms stand in dark water
 const wet=new Uint8Array(W*H),cand=chain.slice(2),wetRooms=[];for(let k=0;k<5&&cand.length;k++){const r=cand.splice(rnd(cand.length),1)[0];wetRooms.push(r);for(let j=r.y;j<r.y+r.h;j++)for(let i=r.x;i<r.x+r.w;i++)if(g[j*W+i]===0)wet[j*W+i]=1}
 const start=chain[0],ex={x:cx-1,y:cy-1,w:3,h:3,cx,cy};
 // level 40: the wet rooms are lava instead, and a lava moat with four bridges rings the cave
 let lavaM=null;if(lava){lavaM=wet.slice();wet.fill(0);wetRooms.length=0;
  for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const k=j*W+i;if(g[k]!==0||!arena[k])continue;const dx=i-cx,dy=j-cy,r=Math.hypot(dx,dy),a=Math.atan2(dy,dx),br=Math.min(...[0,1,2,3].map(n=>Math.abs(Math.atan2(Math.sin(a-n*PI/2+.4),Math.cos(a-n*PI/2+.4)))));
   if(r>6.6&&r<7.9&&br>.2)lavaM[k]=1;if(r<2.2&&!(Math.abs(dx)<=1&&Math.abs(dy)<=1))lavaM[k]=0}
  for(let n=0;n<4;n++){const a=RNG()*TAU,r=rf(3.2,5.2),pi=Math.round(cx+Math.cos(a)*r),pj=Math.round(cy+Math.sin(a)*r);if(g[pj*W+pi]===0&&!(Math.abs(pi-cx)<=1&&Math.abs(pj-cy)<=1))lavaM[pj*W+pi]=1}}
 return{W,H,g,start,ex,rooms:chain,secret:null,boss:true,lava:lavaM,arena:{i:cx,j:cy,r:AR-.5},arenaMask:arena,webs,wet,wetRooms}}
let WEBTEX=null,WETTEX=null;
function webMesh(k,across,W){if(!WEBTEX){const c=document.createElement('canvas');c.width=256;c.height=320;const x=c.getContext('2d');x.clearRect(0,0,256,320);const ox=128+rf(-20,20),oy=150;
  x.strokeStyle='rgba(235,235,242,.85)';x.lineWidth=2;const sp=[];for(let a=0;a<16;a++){const t=a/16*TAU+rf(-.1,.1),r=260;sp.push(t);x.beginPath();x.moveTo(ox,oy);x.lineTo(ox+Math.cos(t)*r,oy+Math.sin(t)*r);x.stroke()}
  x.lineWidth=1.4;for(let r=12;r<240;r+=10+r*.08){x.beginPath();sp.forEach((t,n)=>{const rr=r*(1+Math.sin(n*1.7+r)*.06),px=ox+Math.cos(t)*rr,py=oy+Math.sin(t)*rr+r*.06;n?x.lineTo(px,py):x.moveTo(px,py)});x.closePath();x.stroke()}
  for(let n=0;n<3;n++){const px=rf(40,216),py=rf(60,280);x.fillStyle='rgba(225,220,210,.9)';x.beginPath();x.ellipse(px,py,7,14,rf(-.4,.4),0,TAU);x.fill()}
  WEBTEX=new THREE.CanvasTexture(c)}
 const m=new THREE.Mesh(new THREE.PlaneGeometry(T,WALLH),new THREE.MeshStandardMaterial({map:WEBTEX,transparent:true,alphaTest:.08,side:THREE.DoubleSide,roughness:1,emissive:0x2a2a30,depthWrite:false}));
 m.position.set((k%W)*T+T/2,WALLH/2,Math.floor(k/W)*T+T/2);if(across)m.rotation.y=PI/2;return m}
function wetRooms(lg,L){if(!L.wetRooms||!L.wetRooms.length)return;G.wet=L.wet;G.wetRooms=L.wetRooms;
 if(!WETTEX){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#163c46';x.fillRect(0,0,256,256);for(let i=0;i<120;i++){x.strokeStyle=`rgba(150,210,225,${.05+Math.random()*.12})`;x.lineWidth=1+Math.random()*2;x.beginPath();x.arc(Math.random()*256,Math.random()*256,5+Math.random()*22,Math.random()*3,Math.random()*3+2);x.stroke()}
  WETTEX=new THREE.CanvasTexture(c);WETTEX.wrapS=WETTEX.wrapT=THREE.RepeatWrapping;if(WETTEX.repeat)WETTEX.repeat.set(3,3)}
 for(const r of L.wetRooms){const m=new THREE.Mesh(new THREE.PlaneGeometry(r.w*T,r.h*T),new THREE.MeshStandardMaterial({map:WETTEX,color:0x5f9aa8,emissive:0x061a20,roughness:.12,metalness:.3,transparent:true,opacity:.72,depthWrite:false}));m.rotation.x=-PI/2;m.position.set((r.x+r.w/2)*T,.3,(r.y+r.h/2)*T);m.renderOrder=2;lg.add(m)}}
function wetAt(x,z){const w=G.wet;if(!w)return false;const i=Math.floor(x/T),j=Math.floor(z/T);return i>=0&&j>=0&&i<G.W&&j<G.H&&w[j*G.W+i]===1}
// drips from the roof, and splashing as you wade
function wetTick(dt){if(WETTEX&&WETTEX.offset){WETTEX.offset.x=(G.time*.02)%1;WETTEX.offset.y=(G.time*.013)%1}const me=players.find(p=>p.local&&p.alive)||players[0];
 for(const r of G.wetRooms){const x0=r.x*T,z0=r.y*T;if(me&&Math.hypot(me.x-x0-r.w*T/2,me.z-z0-r.h*T/2)>32)continue;
  if(Math.random()<dt*r.w*r.h*.05&&G.parts.length<1300){const x=x0+Math.random()*r.w*T,z=z0+Math.random()*r.h*T;G.parts.push({x,y:WALLH-.3,z,vx:0,vy:-2,vz:0,life:.62,c:0xbfe8f4,g:true});burst(x0+Math.random()*r.w*T,.33,z0+Math.random()*r.h*T,0x9fd0dc,2,1.2)}}
 for(const p of players)if(p.alive&&p.moving>.5&&wetAt(p.x,p.z)&&Math.random()<dt*5)burst(p.x+rf(-.3,.3),.35,p.z+rf(-.3,.3),0xcfefff,3,2)}
// ---------- 3D heroes (rigged Tripo models with their own animations), seen by the other players. The Barbarian is first.
const H3D={valkyrie:{file:'valk3d',axes:null,parts:[],axeTex:[],hand:'RightHand',h:2.2,atk:'throw',spec:'throwB',fid:['relax','angry'],state:0,data:null},barbarian:{file:'barb3d',axes:'barb3d_axes',parts:['axe1','axe5'],axeTex:['barb_axe1','barb_axe5'],hand:'RightHand',h:2.35,atk:'throw',spec:'slam',fid:['fold','laugh'],state:0,data:null},
 wizard:{file:'wiz3d',axes:null,parts:[],axeTex:[],hand:'RightHand',h:2.3,atk:'cast',spec:'staff',fid:['wait','pressup'],state:0,data:null},
 elf:{file:'elf3d',axes:'elf3d_bow',parts:['bow'],axeTex:['elf_bow3'],hand:'LeftHand',h:2.25,atk:'shoot',spec:'dash',fid:['quiver','laugh','greet'],state:0,data:null}};
const H3UP=/Spine|Neck|Head|Shoulder|Arm|Hand/;
function b64buf(t){const b=atob(t.trim()),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}
function skParse(buf){const dv=new DataView(buf),jl=dv.getUint32(0,true),m=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,jl)));let o=4+jl;const al=n=>n+((4-n%4)%4),g0=o;
 const q=new Uint16Array(buf,o,m.nv*3);o+=al(m.nv*6);const uq=new Uint16Array(buf,o,m.nv*2);o+=al(m.nv*4);const idx=new Uint16Array(buf,o,m.ni);o+=al(m.ni*2);const sj=new Uint8Array(buf,o,m.nv*4);o+=al(m.nv*4);const sw=new Uint8Array(buf,o,m.nv*4);
 const pos=new Float32Array(m.nv*3),uv=new Float32Array(m.nv*2),si=new Uint16Array(m.nv*4),wf=new Float32Array(m.nv*4);
 for(let i=0;i<m.nv;i++){for(let k=0;k<3;k++)pos[i*3+k]=m.mn[k]+q[i*3+k]/65535*(m.mx[k]-m.mn[k]);uv[i*2]=uq[i*2]/65535;uv[i*2+1]=uq[i*2+1]/65535;let s=0;for(let k=0;k<4;k++){si[i*4+k]=sj[i*4+k];s+=sw[i*4+k]}for(let k=0;k<4;k++)wf[i*4+k]=s?sw[i*4+k]/s:(k?0:1)}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(wf,4));g.setIndex(new THREE.BufferAttribute(idx,1));g.computeVertexNormals();
 const cb=g0+m.geo,clips={};for(const c of m.clips){const nb=c.b.length,map=new Int16Array(m.bones.length).fill(-1);c.b.forEach((bi,k)=>map[bi]=k);clips[c.n]={f:c.f,dur:c.dur,map,q:new Int16Array(buf,cb+c.o,nb*c.f*4),p:new Float32Array(buf,cb+c.po,c.f*3)}}
 return{m,g,clips,h:m.mx[1]-m.mn[1]}}
function skQ(c,fps,bi,t,loop,out){const k=c.map[bi];if(k<0)return false;let f=t*fps;if(loop)f%=c.f-1;else f=clamp(f,0,c.f-1.001);const f0=Math.floor(f),a=f-f0,o0=(k*c.f+f0)*4,o1=o0+4,Q=c.q;
 let x1=Q[o1],y1=Q[o1+1],z1=Q[o1+2],w1=Q[o1+3];if(Q[o0]*x1+Q[o0+1]*y1+Q[o0+2]*z1+Q[o0+3]*w1<0){x1=-x1;y1=-y1;z1=-z1;w1=-w1}
 out.set(Q[o0]+(x1-Q[o0])*a,Q[o0+1]+(y1-Q[o0+1])*a,Q[o0+2]+(z1-Q[o0+2])*a,Q[o0+3]+(w1-Q[o0+3])*a).normalize();return true}
function skPel(c,fps,t,loop,o){let f=t*fps;if(loop)f%=c.f-1;else f=clamp(f,0,c.f-1.001);const f0=Math.floor(f),a=f-f0,P=c.p;o[0]=P[f0*3]+(P[f0*3+3]-P[f0*3])*a;o[1]=P[f0*3+1]+(P[f0*3+4]-P[f0*3+1])*a;o[2]=P[f0*3+2]+(P[f0*3+5]-P[f0*3+2])*a;return o}
function h3dLoad(hk){const H=H3D[hk];if(H.state)return;H.state=1;const get=n=>fetch(V('fp/'+n+'.txt')).then(r=>{if(!r.ok)throw 0;return r.text()}).then(b64buf);
 Promise.all([get(H.file),H.axes?get(H.axes):null]).then(([b,ax])=>{const D=skParse(b);D.map=texLoader.load('fp/'+H.file+'.jpg');D.map.encoding=THREE.sRGBEncoding;D.axes=ax?wmPart(ax):{};if(D.axes.bow&&D.axes.bowd&&D.axes.bowd.attributes.position.count===D.axes.bow.attributes.position.count){D.axes.bow.morphAttributes.position=[D.axes.bowd.attributes.position];D.bend=true}
  D.axeMat=H.axeTex.map(n=>{const t=texLoader.load('fp/'+n+'.jpg');t.encoding=THREE.sRGBEncoding;return new THREE.MeshStandardMaterial({map:t,metalness:hk==='elf'?.1:.55,roughness:hk==='elf'?.7:.5,emissive:0x221810,morphTargets:hk==='elf'})});
  D.up=D.m.bones.map(b=>H3UP.test(b.n));D.hand=D.m.bones.findIndex(b=>b.n===H.hand);H.data=D;H.state=2;H.q1=new THREE.Quaternion();H.q2=new THREE.Quaternion();H.q3=new THREE.Quaternion()}).catch(()=>{H.state=3;setTimeout(()=>{H.state=0},15000)})}
function h3dMake(hk){const H=H3D[hk],D=H.data,m=D.m,mat=new THREE.MeshStandardMaterial({map:D.map,skinning:true,roughness:.8,metalness:.05,emissive:0x1a1410,emissiveMap:D.map,emissiveIntensity:.35,side:THREE.DoubleSide});
 const mesh=new THREE.SkinnedMesh(D.g,mat),bones=m.bones.map(b=>{const o=new THREE.Bone();o.name=b.n;o.position.set(b.t[0],b.t[1],b.t[2]);o.quaternion.set(b.q[0],b.q[1],b.q[2],b.q[3]);o.scale.set(b.s[0],b.s[1],b.s[2]);return o});
 m.bones.forEach((b,i)=>{if(b.p<0)mesh.add(bones[i]);else bones[b.p].add(bones[i])});
 const inv=[];for(let i=0;i<bones.length;i++)inv.push(new THREE.Matrix4().fromArray(m.ibm,i*16));mesh.bind(new THREE.Skeleton(bones,inv),new THREE.Matrix4());mesh.frustumCulled=false;
 const ax=H.parts.map((n,i)=>{const x=new THREE.Mesh(D.axes[n],D.axeMat[i].clone());x.frustumCulled=false;x.visible=false;if(D.hand>=0)bones[D.hand].add(x);return x});
 const g=new THREE.Group();g.add(mesh);g.scale.setScalar(H.h/D.h);return{g,mesh,mat,bones,ax,base:'idle',bt:Math.random()*3,prev:null,pt:0,fade:0,act:null,at:0,asp:1,aup:false,still:0,la:0,la2:0,lh:0,throwN:0,pa:[0,0,0],pb:[0,0,0]}}
function h3dPlay(R,name,speed,up){R.act=name;R.at=0;R.asp=speed||1;R.aup=!!up}
// the 3D Wizard's white spiral staff with its glowing orb: held upright, swung along his arm when he strikes
let WSTAFF=null;const _wv1=new THREE.Vector3(),_wv2=new THREE.Vector3(),_wsq=new THREE.Quaternion(),_wup=new THREE.Vector3(0,1,0);
const _wsd=new THREE.Vector3();
function wizStaff(R,p){if(!R.staff){{const g=new THREE.Group(),wood=new THREE.MeshStandardMaterial({color:0xf2eee4,roughness:.45,metalness:.1}),gold=new THREE.MeshStandardMaterial({color:0xd8b060,roughness:.3,metalness:.8});
   const shaft=new THREE.Mesh(new THREE.CylinderGeometry(.028,.034,1.75,10),wood);shaft.position.y=.25;g.add(shaft);
   for(let k=0;k<14;k++){const r=new THREE.Mesh(new THREE.TorusGeometry(.04,.009,5,12),wood);r.rotation.x=PI/2+.5;r.rotation.z=k*.9;r.position.y=-.45+k*.1;g.add(r)}
   for(const y of [-.2,.95]){const band=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.05,12),gold);band.position.y=y;g.add(band)}
   const cage=new THREE.Mesh(new THREE.TorusGeometry(.11,.012,6,16),gold);cage.position.y=1.2;g.add(cage);const cage2=new THREE.Mesh(new THREE.TorusGeometry(.11,.012,6,16),gold);cage2.position.y=1.2;cage2.rotation.y=PI/2;g.add(cage2);
   const orb=new THREE.Mesh(new THREE.SphereGeometry(.085,16,12),new THREE.MeshBasicMaterial({color:0x9fe8ff}));orb.position.y=1.2;orb.name='orb';g.add(orb);
   const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:haloTex(),color:0x7fd8ff,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false}));glow.scale.set(.6,.6,1);glow.position.y=1.2;glow.name='glow';g.add(glow);R.staff=g;R.staffGlow=glow}
  R.staff.traverse(c=>{c.frustumCulled=false});R.g.parent.add(R.staff);R.staff.traverse(c=>c.layers.mask=R.g.layers.mask)}
 if(!R.staffM){wstaffLoad();if(WSTF.state===2){const m=new THREE.Mesh(WSTF.geo,WSTF.mat);m.frustumCulled=false;m.layers.mask=R.g.layers.mask;for(const c of R.staff.children)if(c!==R.staffGlow)c.visible=false;R.staff.add(m);R.staffGlow.position.y=1.06;R.staffM=m}}
 // in your own VR body: the staff is held in your staff hand, the Gatling Staff in your magic hand, both riding the controllers (either hand choice)
 if(bodyHands(p)){const mh=magicHand(p),sh=mh===XR.left?XR.right:XR.left;
  if(p.gat){gatLoad();if(GAT.state===2&&!R.gat){R.gat=gatMesh();R.gat.rotation.order='YXZ'}if(R.gat){if(R.gat.parent!==mh)mh.add(R.gat);R.gat.scale.setScalar(1.12);R.gat.rotation.set(.24,0,0);R.gat.position.set(0,-.0084,-.1738);R.gat.visible=p.alive;R.gat.traverse(c=>c.layers.mask=R.g.layers.mask);gatPose(R.gat,p);R.staff.visible=false;return}}
  if(R.gat)R.gat.visible=false;if(R.staff.parent!==sh)sh.add(R.staff);R.staff.position.set(0,-.035,-.065);R.staff.quaternion.setFromUnitVectors(_wup,_wsd.set(0,.9,-.43).normalize());R.staff.visible=p.alive;R.staff.traverse(c=>c.layers.mask=R.g.layers.mask);
  const gl0=R.staffGlow;if(gl0){gl0.material.opacity=.45+.25*Math.sin(G.time*5)+(p.anim>.3?.4:0);gl0.scale.set(.5,.5,1)}return}
 if(R.staff.parent!==R.g.parent)R.g.parent.add(R.staff);if(R.gat&&R.gat.parent!==R.g.parent){R.g.parent.add(R.gat);R.gat.scale.setScalar(1.4);R.gat.position.set(0,0,0)}
 const hd=R.bones.find(b=>b.name==='RightHand'),fa=R.bones.find(b=>b.name==='RightForeArm');if(!hd||!fa)return;R.g.updateMatrixWorld(true);hd.getWorldPosition(_wv1);fa.getWorldPosition(_wv2);
 const par=R.staff.parent;par.worldToLocal(_wv1);par.worldToLocal(_wv2);R.staff.position.copy(_wv1);
 const swing=R.act==='slash';const dir=swing?_wv1.clone().sub(_wv2).normalize():new THREE.Vector3(Math.sin(p.yaw)*-.12,1,Math.cos(p.yaw)*-.12).normalize();_wsq.setFromUnitVectors(_wup,dir);R.staff.quaternion.slerp(_wsq,swing?.5:.25);
 if(p.gat){gatLoad();if(GAT.state===2&&!R.gat){R.gat=gatMesh();R.gat.scale.setScalar(1.4);R.gat.rotation.order='YXZ';R.g.parent.add(R.gat);R.gat.traverse(c=>c.layers.mask=R.g.layers.mask)}}
 if(R.gat){R.gat.visible=!!p.gat&&R.g.visible&&(!(p.local&&p.i===0&&renderer.xr.isPresenting)||bodyHands(p));if(R.gat.layers.mask!==R.g.layers.mask)R.gat.traverse(c=>c.layers.mask=R.g.layers.mask);if(p.gat){par.updateMatrixWorld(true);R.gat.position.copy(_wv1);R.gat.position.y-=.05;R.gat.rotation.set(-.08,p.yaw,0);gatPose(R.gat,p);R.staff.visible=false;return}}
 R.staff.visible=R.g.visible;const gl=R.staffGlow;if(gl){const lit=p.holy||p.aim3d;gl.material.opacity=.55+.3*Math.sin(G.time*5)+(p.anim>.3?.4:0)+(lit?.3:0);const sc=lit?1.1:.6;gl.scale.set(sc,sc,1)}}
const _ik={a:new THREE.Vector3(),b:new THREE.Vector3(),c:new THREE.Vector3(),t:new THREE.Vector3(),e:new THREE.Vector3(),d1:new THREE.Vector3(),d2:new THREE.Vector3(),pole:new THREE.Vector3(),q:new THREE.Quaternion(),pq:new THREE.Quaternion(),wq:new THREE.Quaternion()};
// turn a bone (in world space) by quaternion dq, keeping the result in its parent's space
function ikTurn(bone,dq){bone.getWorldQuaternion(_ik.wq);_ik.wq.premultiply(dq);bone.parent.getWorldQuaternion(_ik.pq);bone.quaternion.copy(_ik.pq.invert?_ik.pq.invert():_ik.pq.inverse()).multiply(_ik.wq);bone.updateMatrixWorld(true)}
// turn a hand so its fingers run along the controller and the thumb sits on top, as if gripping it
const _hb={a:new THREE.Vector3(),b:new THREE.Vector3(),c:new THREE.Vector3(),f:new THREE.Vector3(),t:new THREE.Vector3(),F:new THREE.Vector3(),T:new THREE.Vector3(),q:new THREE.Quaternion(),q2:new THREE.Quaternion(),m1:new THREE.Matrix4(),m2:new THREE.Matrix4()};
function ikHand(R,side,ctrl){const B=n=>R.bones.find(b=>b.name===n),hd=B(side+'Hand'),mid=B(side+'HandMiddle1'),th=B(side+'HandThumb1');if(!hd||!mid||!th||!hd.parent)return;
 hd.getWorldPosition(_hb.a);mid.getWorldPosition(_hb.b);th.getWorldPosition(_hb.c);_hb.f.copy(_hb.b).sub(_hb.a).normalize();_hb.t.copy(_hb.c).sub(_hb.a);_hb.t.addScaledVector(_hb.f,-_hb.t.dot(_hb.f)).normalize();
 ctrl.getWorldQuaternion(_hb.q);_hb.F.set(0,-.35,-1).normalize().applyQuaternion(_hb.q);_hb.T.set(0,1,-.35).normalize().applyQuaternion(_hb.q);_hb.T.addScaledVector(_hb.F,-_hb.T.dot(_hb.F)).normalize();
 const s1=new THREE.Vector3().crossVectors(_hb.f,_hb.t),s2=new THREE.Vector3().crossVectors(_hb.F,_hb.T);
 _hb.m1.makeBasis(_hb.f,_hb.t,s1);_hb.m2.makeBasis(_hb.F,_hb.T,s2);_hb.m2.multiply(_hb.m1.transpose());_hb.q2.setFromRotationMatrix(_hb.m2);
 hd.getWorldQuaternion(_hb.q);_hb.q.premultiply(_hb.q2);hd.parent.getWorldQuaternion(_hb.q2);hd.quaternion.copy(_hb.q2.invert().multiply(_hb.q));hd.updateMatrixWorld(true)}
function ikArm(R,side,T,poleDir){const up=R.bones.find(b=>b.name===side+'Arm'),lo=R.bones.find(b=>b.name===side+'ForeArm'),hd=R.bones.find(b=>b.name===side+'Hand');if(!up||!lo||!hd)return;
 up.getWorldPosition(_ik.a);lo.getWorldPosition(_ik.b);hd.getWorldPosition(_ik.c);const l1=_ik.a.distanceTo(_ik.b),l2=_ik.b.distanceTo(_ik.c);
 _ik.t.copy(T).sub(_ik.a);let d=_ik.t.length();const dm=Math.max(.01,Math.min(d,(l1+l2)*.995));_ik.t.multiplyScalar(dm/(d||1));d=dm;
 // elbow: law of cosines, bent toward the pole (down and out)
 const ca=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),h=Math.sqrt(Math.max(0,1-ca*ca))*l1;const n=_ik.t.clone().normalize();_ik.pole.copy(poleDir).addScaledVector(n,-poleDir.dot(n)).normalize();
 _ik.e.copy(_ik.a).addScaledVector(n,ca*l1).addScaledVector(_ik.pole,h);
 _ik.d1.copy(_ik.b).sub(_ik.a).normalize();_ik.d2.copy(_ik.e).sub(_ik.a).normalize();_ik.q.setFromUnitVectors(_ik.d1,_ik.d2);ikTurn(up,_ik.q);
 lo.getWorldPosition(_ik.b);hd.getWorldPosition(_ik.c);_ik.d1.copy(_ik.c).sub(_ik.b).normalize();_ik.d2.copy(_ik.t).add(_ik.a).sub(_ik.b).normalize();_ik.q.setFromUnitVectors(_ik.d1,_ik.d2);ikTurn(lo,_ik.q)}
// 3D Valkyrie: big angel wings on her back beside her hair; in flight she holds still (feet together, toes down, arms at her sides), leans forward, and the wings beat hard
const VWING_M=[-0.06828,-0.02403,0.47451,0,0.051,0.47624,0.03146,0,-0.47237,0.0549,-0.06519,0,-0.06783,0.01793,-0.00885,1];
// her blades in her hands: the same blade, just bigger all over (1.5x), still gripped at the same spot on the handle
const VSW_BIG=new THREE.Matrix4().makeTranslation(0,.15,0).multiply(new THREE.Matrix4().makeScale(1.5,1.5,1.5)).multiply(new THREE.Matrix4().makeTranslation(0,-.15,0));
const VSW={state:0,geo:null,mat:null},VSW_M={RightHand:[-0.0786, 0.26861, -0.00854, 0.0, 0.26824, 0.07895, 0.01462, 0.0, 0.01643, -0.00408, -0.27949, 0.0, -0.05811, 0.03902, 0.00782, 1.0],LeftHand:[-0.08469, 0.26686, -0.0039, 0.0, 0.26558, 0.08468, 0.02638, 0.0, 0.02632, 0.00428, -0.27873, 0.0, -0.04738, 0.03615, -0.01411, 1.0]};
// her fingers close around the blade handles (fixed fist on the four fingers)
const VFIST={RightHandIndex1:[-0.2991, 0.5896, 0.5098, 0.5506],RightHandIndex2:[-0.4013, -0.3246, 0.5042, 0.6924],RightHandIndex3:[0.0329, 0.2932, 0.5655, 0.7702],RightHandMiddle1:[0.5656, -0.5006, 0.3034, 0.5808],RightHandMiddle2:[0.6564, 0.3013, -0.1548, 0.6741],RightHandMiddle3:[0.5213, 0.3765, -0.2002, 0.7392],RightHandRing1:[-0.6682, 0.696, 0.0722, -0.2527],RightHandRing2:[-0.1665, -0.4402, 0.6438, -0.6033],RightHandRing3:[0.0482, 0.4402, -0.5325, 0.7214],RightHandPinky1:[-0.6692, 0.7038, 0.175, -0.1618],RightHandPinky2:[-0.006, 0.4465, -0.6176, 0.6474],RightHandPinky3:[-0.12, 0.4739, -0.5236, 0.6977],LeftHandIndex1:[-0.5834, 0.0399, 0.0807, 0.8072],LeftHandIndex2:[-0.705, -0.003, 0.007, 0.7091],LeftHandIndex3:[-0.6972, -0.0069, 0.0113, 0.7168],LeftHandMiddle1:[-0.6273, 0.0306, 0.0938, 0.7725],LeftHandMiddle2:[0.7574, 0.0145, -0.0333, -0.6519],LeftHandMiddle3:[0.7412, 0.0243, -0.0402, -0.6696],LeftHandRing1:[-0.6595, 0.0059, 0.0899, 0.7462],LeftHandRing2:[0.7808, 0.0603, -0.0308, -0.6211],LeftHandRing3:[0.7655, 0.0987, -0.0211, -0.6354],LeftHandPinky1:[-0.6737, -0.0359, 0.1139, 0.7293],LeftHandPinky2:[0.7294, 0.0603, -0.0551, -0.6792],LeftHandPinky3:[0.7869, 0.1612, -0.0094, -0.5956],RightHandThumb1:[0.4104, 0.6484, 0.2472, 0.5916],LeftHandThumb1:[-0.0941, 0.1042, 0.0754, 0.9872],RightHandThumb2:[-0.2853, -0.1207, 0.364, 0.8784],LeftHandThumb2:[-0.0235, -0.0133, 0.6409, 0.7672],RightHandThumb3:[-0.0845, 0.0957, 0.4504, 0.8837],LeftHandThumb3:[-0.0589, -0.0288, 0.5257, 0.8481]};
function valkGrip(R){if(!R.fing){R.fing=R.bones.filter(b=>VFIST[b.name]).map(b=>[b,new THREE.Quaternion().fromArray(VFIST[b.name])])}for(const [b,q] of R.fing)b.quaternion.copy(q)}
// ---------- the Valkyrie's thrown blades: her own 3D sword model, flying point first and tumbling
const K3D={m:null,n:0,base:null,len:1};
function k3dPut(b){vswLoad();if(VSW.state!==2)return false;if(!K3D.m){const g=VSW.geo;g.computeBoundingBox();const bb=g.boundingBox,sz=new THREE.Vector3();bb.getSize(sz);const ax=sz.x>=sz.y&&sz.x>=sz.z?'x':sz.y>=sz.z?'y':'z';K3D.len=sz[ax];K3D.ctr=bb.getCenter(new THREE.Vector3());
  K3D.base=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(ax==='x'?1:0,ax==='y'?1:0,ax==='z'?1:0),new THREE.Vector3(0,0,1));K3D.m=new THREE.InstancedMesh(g,VSW.mat,160);K3D.m.frustumCulled=false;K3D.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);K3D.m.count=0;scene.add(K3D.m)}
 if(K3D.n>=160)return false;const L=(b.tier>=5?.95:.8)*(b.ksc||1),sc=L/K3D.len,yaw=Math.atan2(b.vx,b.vz);_kq.setFromAxisAngle(_kY,yaw);_kq2.setFromAxisAngle(_kX,b.feather?(b.stuck>0?PI/2:Math.atan2(-b.vy,Math.hypot(b.vx,b.vz))):b.spin!=null?b.spin:G.time*16+b.x);_kq.multiply(_kq2).multiply(K3D.base);
 _kp.copy(K3D.ctr).multiplyScalar(-sc).applyQuaternion(_kq).add(_kv.set(b.x,b.y,b.z));_km.compose(_kp,_kq,_ks.setScalar(sc));K3D.m.setMatrixAt(K3D.n++,_km);
 if(b.tier>=3)GL.halo.add(b.x,b.y,b.z,.2,.18,.12);return true}
const _kq=new THREE.Quaternion(),_kq2=new THREE.Quaternion(),_kY=new THREE.Vector3(0,1,0),_kX=new THREE.Vector3(1,0,0),_kp=new THREE.Vector3(),_kv=new THREE.Vector3(),_ks=new THREE.Vector3(),_km=new THREE.Matrix4();
function vswLoad(){fpModel(VSW,'vsword',(P,t)=>{VSW.geo=P.vsword;VSW.mat=new THREE.MeshStandardMaterial({map:t,metalness:.3,roughness:.5,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.08})})}
function valk3dTick(p,R,dt){vswLoad();if(VSW.state===2&&!R.vsw){R.vsw=[];for(const bn of ['RightHand','LeftHand']){const b=R.bones.find(x=>x.name===bn);if(!b)continue;const m=new THREE.Mesh(VSW.geo,VSW.mat);m.frustumCulled=false;m.matrixAutoUpdate=false;m.matrix.fromArray(VSW_M[bn]).multiply(VSW_BIG);b.add(m);R.vsw.push(m)}}
 if(R.vsw)R.vsw.forEach((m,k)=>{const a=k===0?p.anim:(p.animL||0),out=a>.12&&a<.75;m.visible=p.alive&&!out&&(!(p.local&&p.i===0&&renderer.xr.isPresenting)||bodyHands(p));m.layers.mask=R.mesh.layers.mask});const fly=p.flyH>.1;R.g.rotation.order='YXZ';R.lean=(R.lean||0)+((fly?.22:0)-(R.lean||0))*Math.min(1,dt*4);R.g.rotation.x=R.lean;
 wingsLoad();if(WING.state!==2)return;if(!R.vw){const sp=R.bones.find(b=>b.name==='Spine2');if(!sp)return;const h=new THREE.Group();h.matrixAutoUpdate=false;h.matrix.fromArray(VWING_M);const l=new THREE.Mesh(WING.l,WING.mat),r=new THREE.Mesh(WING.r,WING.mat);for(const [m,sg] of [[l,-1],[r,1]]){m.frustumCulled=false;m.position.x=sg*.045/.48;m.sg=sg;h.add(m)}sp.add(h);R.vw=h}
 const t=G.time+p.i,beat=fly?.15+.8*(.5+.5*Math.sin(t*12)):.6+Math.sin(t*1.8)*.05,lm=R.mesh.layers.mask;R.vw.visible=p.alive;for(const m of R.vw.children){const at=p.wbAt?p.wbAt[m.sg<0?0:1]:-9,sw=clamp(1-(G.time-at)/.45,0,1)*Math.sin(clamp((G.time-at)/.45,0,1)*PI);m.rotation.y=-m.sg*(beat+1.1*sw);m.layers.mask=lm}R.vw.layers.mask=lm}
// angle difference folded into -PI..PI
const angD=a=>{a=(a+PI)%TAU;if(a<0)a+=TAU;return a-PI};
// your calibrated arm span: grow or shrink the model's arms (the hands stay their normal size) so its hands land on your controllers
function h3dArms(R,on){const cal=on&&COMF.cal;if(!cal&&!R.armK)return;const B=n=>R.bones.find(b=>b.name===n);let k=1;
 if(cal){const la=B('LeftArm'),ra=B('RightArm');if(!la||!ra)return;for(const sd of ['Left','Right']){const up=B(sd+'Arm'),hd=B(sd+'Hand');if(up)up.scale.setScalar(1);if(hd)hd.scale.setScalar(1)}R.g.updateMatrixWorld(true);
  const up=B('RightArm'),lo=B('RightForeArm'),hd=B('RightHand');if(!up||!lo||!hd)return;up.getWorldPosition(_ik.a);lo.getWorldPosition(_ik.b);hd.getWorldPosition(_ik.c);const L=_ik.a.distanceTo(_ik.b)+_ik.b.distanceTo(_ik.c);
  la.getWorldPosition(_ik.d1);ra.getWorldPosition(_ik.d2);const sh=_ik.d1.distanceTo(_ik.d2),real=(cal.span-.16-sh)/2;k=clamp(real/(L||1),.8,1.25)}
 for(const sd of ['Left','Right']){const up=B(sd+'Arm'),hd=B(sd+'Hand');if(up)up.scale.setScalar(k);if(hd)hd.scale.setScalar(1/k)}R.armK=k===1?0:k;R.g.updateMatrixWorld(true)}
const ELF_FIST=[['Index1',-0.5559,0.1097,0.0312,0.8234],['Index2',-0.5828,-0.0067,0.0069,0.8126],['Index3',-0.5831,0.0107,0.0076,0.8123],['Middle1',-0.6089,0.0143,0.0957,0.7873],['Middle2',-0.6419,0.0044,-0.0049,0.7667],['Middle3',-0.6429,0.0175,0.0077,0.7658],['Pinky1',-0.5496,-0.1145,0.1869,0.8062],['Pinky2',-0.6094,0.0005,-0.0071,0.7928],['Pinky3',-0.6084,-0.0018,0.0025,0.7936],['Ring1',-0.5977,-0.0655,0.1551,0.7839],['Ring2',-0.6463,-0.0121,-0.0050,0.7630],['Ring3',-0.6447,-0.0136,-0.0005,0.7643],['Thumb1',-0.2406,-0.0678,-0.2294,0.9407],['Thumb2',-0.0142,0.0561,0.3161,0.9470],['Thumb3',-0.0760,0.0048,0.3362,0.9387]];
// the Barbarian's own fingers closed into a proper fist round his axe handles (worked out from his skeleton: each joint curls toward the palm)
const BARB_FIST=[['RightHandIndex1',-0.0421,0.1197,0.6000,0.7899],['RightHandIndex2',0.4260,-0.3747,0.5676,0.5967],['RightHandIndex3',-0.4803,0.0000,-0.1391,0.8660],['RightHandMiddle1',0.3539,-0.4069,0.5100,0.6701],['RightHandMiddle2',0.6860,-0.1063,-0.1943,0.6931],['RightHandMiddle3',-0.4344,-0.0000,0.2476,0.8660],['RightHandRing1',-0.6162,0.7825,-0.0427,-0.0790],['RightHandRing2',-0.0560,0.1554,-0.7053,0.6893],['RightHandRing3',-0.0433,0.0000,0.4981,0.8660],['RightHandPinky1',-0.5238,0.7091,0.2669,0.3893],['RightHandPinky2',-0.4908,0.2897,-0.5312,0.6269],['RightHandPinky3',0.1339,-0.0000,0.4817,0.8660],['RightHandThumb1',0.1578,0.5461,0.3419,0.7483],['RightHandThumb2',-0.2948,-0.1254,0.0898,0.9430],['RightHandThumb3',-0.1906,0.0000,0.1025,0.9763],['LeftHandIndex1',-0.6058,0.0113,-0.0147,0.7954],['LeftHandIndex2',-0.7121,-0.0193,-0.1184,0.6917],['LeftHandIndex3',0.4913,-0.0000,0.0929,0.8660],['LeftHandMiddle1',-0.6179,-0.0069,0.0086,0.7862],['LeftHandMiddle2',-0.6914,-0.0242,-0.1913,0.6963],['LeftHandMiddle3',0.4772,0.0000,0.1493,0.8660],['LeftHandRing1',-0.6075,-0.0462,0.0593,0.7908],['LeftHandRing2',-0.6849,-0.0260,-0.2171,0.6950],['LeftHandRing3',0.4692,0.0000,0.1727,0.8660],['LeftHandPinky1',-0.5924,-0.0696,0.0918,0.7973],['LeftHandPinky2',-0.6546,-0.0368,-0.2680,0.7059],['LeftHandPinky3',0.4488,-0.0000,0.2204,0.8660],['LeftHandThumb1',-0.1955,0.0542,-0.2937,0.9341],['LeftHandThumb2',-0.2859,-0.0054,0.0000,0.9582],['LeftHandThumb3',-0.2161,0.0000,0.0123,0.9763]];
function barbFist(R){if(!R.fistBB)R.fistBB=BARB_FIST.map(f=>[R.bones.find(b=>b.name===f[0]),f]).filter(x=>x[0]);for(const [b,f] of R.fistBB)b.quaternion.set(f[1],f[2],f[3],f[4])}
function elfFist(R){if(!R.fistB)R.fistB=ELF_FIST.map(f=>[R.bones.find(b=>b.name==='LeftHand'+f[0]),f]).filter(x=>x[0]);for(const [b,f] of R.fistB)b.quaternion.set(f[1],f[2],f[3],f[4])}
function handSize(R,k){const s=k/(R.armK||1);if(R._hk===s&&!R.armK)return;R._hk=s;for(const b of R.bones)if(b.name==='RightHand'||b.name==='LeftHand')b.scale.setScalar(s)}
function h3dIK(p,R){const v=p.vrp,H=H3D[p.hero],base=H.h/H.data.h;if(!v||G.time-(p.vrpAt||-9)>1||!p.alive||(p.swimY>.05)){R.ik=0;R.g.position.x=R.g.position.z=0;R.g.scale.setScalar(base);h3dArms(R,false);handSize(R,1);return}R.ik=1;const yw=p.yaw,cs=Math.cos(yw),sn=Math.sin(yw),root=p.body.root;const flying=p.flyH>.1;if(flying){R.g.position.y=0;R.g.updateMatrixWorld(true)}
 // dolly space to world: rotate by the player's turn, then add their position
 const syo=(p.i===0&&p.local)?(p._sy||0):0,W=(x,y,z,o)=>o.set(root.position.x+(x*cs+z*sn)/100,(y/100)+(p.dolly?p.dolly.position.y:0)-syo,root.position.z+(-x*sn+z*cs)/100);
 const head=W(v[0],v[1],v[2],new THREE.Vector3()),hyaw=yw+v[9]/100,hp=v[10]/100;
 const mine=p.i===0&&p.local&&renderer.xr.isPresenting;let byaw=hyaw;
 if(mine){
  // size: your calibrated standing eye height, or failing that the tallest you have stood lately (so crouching doesn't shrink you)
  const eyeNow=p._eyeNow=v[1]/100-(p._lift||0);p._eyeRef=COMF.cal?COMF.cal.eye:Math.max(eyeNow,(p._eyeRef||eyeNow)-.0002);R.g.scale.setScalar(base);
  // the chest turns with your head and your hands, not the thumbstick
  let tgt=hyaw;if(v[11]&&v[12]){const m=W((v[3]+v[6])/2,0,(v[5]+v[8])/2,_ik.t);const hx=m.x-head.x,hz=m.z-head.z;if(Math.hypot(hx,hz)>.12){const d=angD(Math.atan2(-hx,-hz)-hyaw);if(Math.abs(d)<1.3)tgt=hyaw+d*.5}}
  p._byaw=p._byaw==null||Math.abs(angD(p._byaw-hyaw))>2?tgt:p._byaw+angD(tgt-p._byaw)*.15;const lim=.8,dd=angD(p._byaw-hyaw);if(Math.abs(dd)>lim)p._byaw=hyaw+Math.sign(dd)*lim;byaw=p._byaw;
  // how fast you are walking around your room (the legs step to keep up)
  const t=G.time,hl=p._hl;if(hl&&t>hl[2]){const sp=Math.hypot(v[0]-hl[0],v[2]-hl[1])/100/(t-hl[2]);p._hsp=(p._hsp||0)+(Math.min(3,sp)-(p._hsp||0))*.2}p._hl=[v[0],v[2],t]}
 else{const back=.08;R.g.scale.setScalar(base);R.g.position.x=head.x-root.position.x+Math.sin(hyaw)*back;R.g.position.z=head.z-root.position.z+Math.cos(hyaw)*back}
 if(mine){R.g.position.x=head.x-root.position.x;R.g.position.z=head.z-root.position.z}
 R.g.rotation.y=byaw+PI;R.g.updateMatrixWorld(true);
 const hb=R.bones.find(b=>b.name==='Head'),nk=R.bones.find(b=>b.name==='Neck');if(hb){_ik.q.setFromAxisAngle(new THREE.Vector3(Math.cos(hyaw),0,-Math.sin(hyaw)),-hp*.8);if(nk)ikTurn(nk,new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(Math.cos(hyaw),0,-Math.sin(hyaw)),-hp*.3));ikTurn(hb,_ik.q)}
 // your own body: lock its eyes to your headset every frame, whatever the animation is doing (running leans no longer push it out ahead of you).
 // If you crouch lower than it stands, it sinks rather than leaving your eyes inside its chest
 if(mine&&hb){hb.getWorldPosition(_ik.e);const s=p._eyeRef/1.65,fx=-Math.sin(byaw),fz=-Math.cos(byaw);const ex=_ik.e.x+fx*.09*s,ez=_ik.e.z+fz*.09*s,ey=_ik.e.y+.08*s;
  R.g.position.x+=head.x-ex-fx*.06;R.g.position.z+=head.z-ez-fz*.06;R.g.position.y+=clamp(head.y-ey,-.7,flying?.6:0);R.g.updateMatrixWorld(true);
  // standing up straight: if his eyes sit below yours (his idle stance is a bit hunched), grow him until they meet, so looking down at yourself feels full height.
  // Only while you stand tall; crouching still sinks him as before
  // full hero height in VR: your view is lifted until your eyes sit in his eyes, at the same size the allies and other players see him.
  // It learns while you stand tall (not crouching, flying or swimming); crouching still sinks him with you
  const tall=p._eyeNow>p._eyeRef-.07;if(tall&&!R.act&&!(p.flyH>.1)&&!(p.swimY>.05)){const gap=ey-head.y;if(p._lift==null||p._liftHero!==p.hero){p._lift=clamp(gap,-.4,1.2);p._liftHero=p.hero}else p._lift=clamp(p._lift+clamp(gap,-.2,.2)*.06,-.4,1.2)}}
 h3dArms(R,mine);
 const out=new THREE.Vector3(Math.cos(byaw),0,-Math.sin(byaw)),dn=new THREE.Vector3(0,-1,0);
 if(v[12])ikArm(R,'Right',W(v[6],v[7],v[8],new THREE.Vector3()),dn.clone().addScaledVector(out,-.6));
 if(v[11])ikArm(R,'Left',W(v[3],v[4],v[5],new THREE.Vector3()),dn.clone().addScaledVector(out,.6));
 if(mine){if(XR.right&&v[12])ikHand(R,'Right',XR.right);if(XR.left&&v[11])ikHand(R,'Left',XR.left)}
 handSize(R,!mine?1:p.hero==='barbarian'?.62:p.hero==='wizard'?.8:1);
 if(mine&&p.hero==='elf'&&!p.xbow)elfFist(R);if(mine&&p.hero==='barbarian')barbFist(R);
 // your own body from inside: no head in your eyes
 if(hb)hb.scale.setScalar(mine?.001:1)}
function h3dTick(p,dt){const H=H3D[p.hero];if(!H)return;const b=p.body;
 // the Valkyrie stays a painted sprite until she earns her angel wings; then she becomes 3D
 if(p.hero==='valkyrie'&&!p.wings){if(b.h3&&b.h3.g.visible){b.h3.g.visible=false;if(b.bb)b.bb.visible=true}return}
 if(H.state!==2){h3dLoad(p.hero);return}
 if(!b.h3){b.h3=h3dMake(p.hero);b.root.add(b.h3.g);const mk=b.root.layers.mask;b.h3.g.traverse(c=>c.layers.mask=mk)}
 const R=b.h3,D=H.data,C=D.clips,fps=D.m.fps;const myVR=p.i===0&&p.local&&renderer.xr.isPresenting;const bOn=bodyOn(p);R.g.visible=!myVR||bOn;if(myVR&&bOn&&!b.root.visible)b.root.visible=p.alive;if(myVR&&!bOn&&b.root.visible)b.root.visible=false;if(b.bb)b.bb.visible=false;b.model.visible=false;R.g.rotation.y=p.yaw+PI;if(p.hero==='valkyrie')valk3dTick(p,R,dt);R.g.position.y=p.gfly?0:p.alive&&p.swimY>.05&&G.flood&&D.clips.swim?G.flood.h-.55-b.root.position.y:-b.root.position.y*.8;
 const mv=p.moving>.15||(myVR&&(p._hsp||0)>.35),alive=p.alive;
 // what just happened: a throw, his power slam, a hit
 if(alive&&!(p.hero==='valkyrie'&&p.flyH>.1)){if(p.anim>R.la+.3){if(p.hero==='wizard'&&p.gat){}else if(H.atk==='throw'){R.throwN++;h3dPlay(R,R.throwN%2?'throwA':'throwB',(R.throwN%2?C.throwA.dur:C.throwB.dur)/.62,mv)}else{const ac=H.atk==='cast'?'cast':p.hero==='elf'&&p.xbow&&C.xshoot?'xshoot':'shoot';R.shootEnd=G.time+.5;if(R.act!==ac)h3dPlay(R,ac,ac==='cast'?1.1:ac==='xshoot'?2.6:1.25,mv)}}
  if(H.spec==='staff'&&p.anim2>R.la2+.3&&C.slash)h3dPlay(R,'slash',1.0,false);
  if(H.spec==='slam'&&p.anim2>R.la2+.3)h3dPlay(R,'slam',1.35,false);
  if(H.spec==='dash'&&p.dash>0&&!(R.ld>0))h3dPlay(R,'dash',1.1,false);
  if(p.hero==='elf'&&p.spcAt&&p.spcAt!==R.lsp&&G.time-p.spcAt<.6){R.lsp=p.spcAt;if(C&&C.greet)h3dPlay(R,'greet',1.6,mv)}
  if(p.hurt>R.lh+.3&&(!R.act||/^hit/.test(R.act)))h3dPlay(R,['hit1','hit2','hit3'][Math.floor(Math.random()*3)],1.4,mv)}
 R.la=p.anim;R.la2=p.anim2;R.lh=p.hurt;R.ld=p.dash;
 // what he's doing underneath
 const swim=alive&&p.swimY>.05&&G.flood&&C.swim;let base=!alive?'fall':swim?'swim':mv?(p.moving>.6?'run':'walk'):'idle';
 if(p.hero==='valkyrie'&&alive&&p.flyH>.1&&C.fly){base='fly';R.act=null}
 if(p.hero==='wizard'&&p.gat&&alive&&!swim&&C.ghip){const shooting=p.local?!!p.gfire:(p.gspin||0)>.6;R.gfT=shooting?(R.gfT||0)+dt:0;if(shooting&&!mv)base=R.gfT>1.2&&C.gcrouch?'gcrouch':'ghip'}
 if(alive&&!mv&&!R.act){R.still+=dt;if(R.still>9&&base==='idle'){base=H.fid[Math.floor(Math.random()*H.fid.length)];R.still=-(C[base]?C[base].dur:8);R.fid=base}else if(R.fid&&R.still<0)base=R.fid;else R.fid=null}else{R.still=0;R.fid=null}
 if(!alive)R.act=null;
 if(base!==R.base){R.prev=R.base;R.pt=R.bt;R.base=base;R.bt=0;R.fade=1}R.bt+=dt*(base==='run'?clamp(p.moving*1.1,.6,1.3):1);R.pt+=dt;R.fade=Math.max(0,R.fade-dt/.2);
 const A=C[R.base],P=R.fade>0?C[R.prev]:null,la=R.base!=='fall',lp=R.prev!=='fall',X=R.act?C[R.act]:null;
 let aw=0;if(X){R.at+=dt*R.asp;if((R.act==='shoot'||R.act==='cast')&&R.at>=X.dur&&G.time<R.shootEnd)R.at=0;const e=R.at/X.dur;if(e>=1)R.act=null;else aw=Math.min(1,R.at/.08,(1-e)*X.dur/.12)}
 const q1=H.q1,q2=H.q2,q3=H.q3,m=D.m;
 for(let i=0;i<R.bones.length;i++){const bm=m.bones[i];if(!skQ(A,fps,i,R.bt,la,q1))q1.set(bm.q[0],bm.q[1],bm.q[2],bm.q[3]);
  if(P){if(!skQ(P,fps,i,R.pt,lp,q2))q2.set(bm.q[0],bm.q[1],bm.q[2],bm.q[3]);if(q1.slerp)q1.slerp(q2,R.fade)}
  if(aw>0&&(!R.aup||D.up[i])){if(!skQ(X,fps,i,R.at,false,q3))q3.set(bm.q[0],bm.q[1],bm.q[2],bm.q[3]);if(q1.slerp)q1.slerp(q3,aw)}
  R.bones[i].quaternion.copy(q1)}
 const pa=skPel(A,fps,R.bt,la,R.pa);if(P){const pb=skPel(P,fps,R.pt,lp,R.pb);for(let k=0;k<3;k++)pa[k]+=(pb[k]-pa[k])*R.fade}
 if(aw>0&&!R.aup){const pb=skPel(X,fps,R.at,false,R.pb);for(let k=0;k<3;k++)pa[k]+=(pb[k]-pa[k])*aw}R.bones[0].position.set(pa[0],pa[1],pa[2]);
 // the axe leaves his hand as he throws it
 if(p.hero==='wizard')wizStaff(R,p);
 if(p.hero==='barbarian'){const hv=!!p.haxe,nb=!hv&&(bodyHands(p)||(!p.local&&!!p.vrp&&G.time-(p.vrpAt||-9)<1)),/* the new axe: in your own VR body, and on other players' screens for anyone playing in VR */S=hv?HAXE:NAXE,key=hv?'hx':'nx',oth=hv?'nx':'hx';if(hv)haxeLoad();else if(nb){naxeLoad();naxe4k()}
  if(S.ok&&!R[key+'R']){if(hv&&!HAXE.matM){HAXE.matM=HAXE.mat.clone();HAXE.matM.side=THREE.DoubleSide}const mat=hv?HAXE.mat:NAXE.mat.clone(),matM=hv?HAXE.matM:NAXE.matM.clone();
   const mk=(bn,mir)=>{const lb=R.bones.find(b=>b.name===bn);if(!lb)return null;const m=new THREE.Mesh(S.h,mir?matM:mat);m.frustumCulled=false;if(mir){m.matrixAutoUpdate=false;m.matrix.fromArray(HAXE_LM)}lb.add(m);return m};R[key+'R']=mk('RightHand',false);R[key+'L']=mk('LeftHand',true)}
  for(const m of [R[oth+'R'],R[oth+'L']])if(m)m.visible=false;
  const thr=(X&&/^throw/.test(R.act)&&R.at/X.dur>.55),on=(hv||nb)&&!!R[key+'R']&&(!(p.local&&p.i===0&&renderer.xr.isPresenting)||bodyHands(p)),dual=hv||!!p.axe2;
  for(const [m,v] of [[R[key+'R'],on&&!p.outR&&!(p.heliT>0)&&(dual||!thr)],[R[key+'L'],on&&dual&&!p.outL&&!(p.heliT>0)]])if(m){m.visible=v;m.layers.mask=R.mesh.layers.mask;if(!hv)naxeTier(m.material,p)}}
 if(R.ax.length){const thrown=(X&&/^throw/.test(R.act)&&R.at/X.dur>.55)||(p.hero==='barbarian'&&(p.haxe?!!R.hxR:!!R.nxR&&(bodyHands(p)||(!p.local&&!!p.vrp&&G.time-(p.vrpAt||-9)<1)))),t5=p.tier>=5&&R.ax.length>1;R.ax[0].visible=!t5&&!thrown;if(R.ax[1])R.ax[1].visible=t5&&!thrown;if(p.hero==='elf'){if(p.xbow){xbLoad();if(XB.state===2&&!R.xb){const rb=R.bones.find(b=>b.name==='RightHand');R.xb=xbMesh(true);R.xb.matrixAutoUpdate=false;R.xb.matrix.fromArray(XB_RM);(rb||R.ax[0].parent).add(R.xb)}if(R.xb){R.ax[0].visible=false;R.xb.visible=R.g.visible&&!(p.local&&p.i===0&&renderer.xr.isPresenting);R.xb.layers.mask=R.mesh.layers.mask;xbBend(R.xb,p)}}else if(R.xb)R.xb.visible=false}
  if(p.hero==='elf'&&!p.xbow&&R.ax[0].morphTargetInfluences){if(p.anim>(p._ls||0)+.3)p.lastShot=G.time;p._ls=p.anim;const shooting=G.time-(p.lastShot||-9)<.9;const tg=shooting?clamp(1-p.anim*1.6,0,1):0;const mi=R.ax[0].morphTargetInfluences;mi[0]+=(tg-mi[0])*Math.min(1,(tg<mi[0]?40:9)*(dt||.016))}if(p.hero==='elf'&&!p.xbow&&bodyHands(p))R.ax[0].visible=false;if(p.hero==='barbarian'){const am=R.ax[t5?1:0].material,t=p.tier;texGlow(am);am.emissive.setHex(t>=3?(p.H.glow&&p.H.glow[t-1])||0xff8040:0xffffff);am.emissiveIntensity=t>=3?.4:.1}}
 if(p.hero==='valkyrie'&&R.vsw)valkGrip(R);R.g.updateMatrixWorld(true);h3dIK(p,R);if(!R.ik){const hb=R.bones.find(x=>x.name==='Head');if(hb&&hb.scale.x<.5)hb.scale.setScalar(1)}
 const fl=p.hurt>.5&&alive;R.mat.emissive.setHex(fl?0x5a1008:0x1a1410)}
// ---------- flying gremlin rats (after level 31): the first true 3D monster, with a skeleton.
// They skitter along the floor, climb the walls to perch up in the high corners, then drop and fly at you.
const RATST=['crawl','climb','perch','fly'];
function ratWall(e){const i=Math.floor(e.x/T),j=Math.floor(e.z/T);let best=null,bd=1e9;
 for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]])for(let k=1;k<=3;k++){if(!blk(i+dx*k,j+dz*k))continue;const ci=i+dx*(k-1),cj=j+dz*(k-1),x=ci*T+T/2+dx*(T/2-.45),z=cj*T+T/2+dz*(T/2-.45),d=Math.hypot(x-e.x,z-e.z);if(d<bd){bd=d;best={x,z,dx,dz}}break}
 return best}
function ratStep(e,n,tx,tz){const W=G.W,ti=Math.floor(e.x/T),tj=Math.floor(e.z/T);if(los(e.x,e.z,tx,tz))return[tx,tz];const d0=(ti>=0&&tj>=0&&ti<W&&tj<G.H)?G.dist[tj*W+ti]:65535;
 if(d0>0&&d0<65535){let best=d0,bi=-1,bj=-1;for(const [a,b] of N8){const ni=ti+a,nj=tj+b;if(blk(ni,nj))continue;if(a&&b&&(blk(ti+a,tj)||blk(ti,tj+b)))continue;const v=G.dist[nj*W+ni];if(v<best){best=v;bi=ni;bj=nj}}if(bi>=0)return[bi*T+T/2,bj*T+T/2]}return[e.x,e.z]}
function ratAI(e,dt){const D0=EDEF.ratbat;e.atk-=dt;e.flash-=dt;e.t2=(e.t2||0)-dt;if(e.y===undefined){e.y=0;e.st='crawl'}
 const kd=Math.pow(.02,dt);if(e.kx||e.kz){e.x+=e.kx*dt;e.z+=e.kz*dt;e.kx*=kd;e.kz*=kd;if(Math.abs(e.kx)+Math.abs(e.kz)<.1)e.kx=e.kz=0;if(e.st!=='fly'){e.st='fly';e.ret=.6}}
 const n=nearest(e),d=n?n.d:99,sp=D0.speed*G.spd,ox=e.x,oz=e.z;
 if(e.st==='crawl'){e.y=Math.max(0,e.y-4*dt);if(n&&d<30){const [tx,tz]=ratStep(e,n,n.p.x,n.p.z),dx=tx-e.x,dz=tz-e.z,l=Math.hypot(dx,dz);if(l>.1){e.x+=dx/l*sp*.45*dt;e.z+=dz/l*sp*.45*dt;e.rot=Math.atan2(dx,dz)}}
  if(n&&d<15&&e.t2<=0){e.t2=rf(1,2.5);if(Math.random()<.5){const w=ratWall(e);if(w){e.st='climb';e.w=w}}else e.st='fly'}}
 else if(e.st==='climb'){const w=e.w,dx=w.x-e.x,dz=w.z-e.z,l=Math.hypot(dx,dz);e.rot=Math.atan2(w.dx,w.dz);
  if(l>.15){e.x+=dx/l*Math.min(l,sp*.5*dt);e.z+=dz/l*Math.min(l,sp*.5*dt)}else{e.y+=2.8*dt;if(e.y>=WALLH-.75){e.y=WALLH-.75;e.st='perch';e.t2=rf(1.2,3.5)}}}
 else if(e.st==='perch'){const w=e.w;if(w){e.x=w.x;e.z=w.z}if(n)e.rot=Math.atan2(n.p.x-e.x,n.p.z-e.z);if(n&&d<20&&e.t2<=0){e.st='fly';e.ret=0;burst(e.x,e.y+.4,e.z,0x6a5a50,6,2);if(Math.random()<.5)sfx('drain')}}
 else{// flying: dive at your head, bite, peel away and come round again
  if(!n){e.st='crawl'}else{e.ret=(e.ret||0)-dt;let tx=n.p.x,tz=n.p.z,ty=1.45;const t=G.time+e.ph*3;
   if(e.ret>0){const ax=e.x-n.p.x,az=e.z-n.p.z,al=Math.hypot(ax,az)||1;tx=e.x+ax/al*4-az/al*2;tz=e.z+az/al*4+ax/al*2;ty=3.9}else{tx+=Math.sin(t*1.7)*1.2;tz+=Math.cos(t*1.3)*1.2;ty+=Math.sin(t*2.3)*.4}
   const [sx,sz]=ratStep(e,n,tx,tz),dx=sx-e.x,dz=sz-e.z,l=Math.hypot(dx,dz);if(l>.05){e.x+=dx/l*sp*dt;e.z+=dz/l*sp*dt;e.rot=Math.atan2(dx,dz)}e.y+=clamp(ty-e.y,-3.5*dt,3.5*dt);
   const p=n.p,dd=Math.hypot(p.x-e.x,p.z-e.z,(p.H.eye-.3)-e.y);if(dd<1.15&&e.atk<=0&&e.ret<=0){hurtPlayer(p,D0.touch);e.atk=.9;e.ret=rf(.8,1.5);spark(e.x,e.y+.4,e.z,0xff3030,.4);if(p.local)rumble(p,90,.5)}
   if(d>28&&Math.random()<dt*.3){e.st='crawl';e.t2=rf(2,4)}}}
 if(e.st!=='climb'&&e.st!=='perch')collide(e,D0.r);
 for(const w of players){if(w.hero!=='wizard'||!w.alive||wizPass(e,w))continue;const R=wizR(w),dx=e.x-w.x,dz=e.z-w.z,dd=Math.hypot(dx,dz);if(dd<R&&dd>1e-4){e.x=w.x+dx/dd*R;e.z=w.z+dz/dd*R}}
 e.moving=Math.hypot(e.x-ox,e.z-oz)>dt*.3||e.st==='climb'?1:0}
// drawing: your Tripo rat, rigged and animated (idle, walk, run, climb, dive, swim, hit, fall). Each rat on screen keeps its own
// skinned mesh, and the game picks and blends its animations from what the rat is doing.
const RAT={state:0,data:null,pool:[],q1:null,q2:null};
function ratLoad(){if(RAT.state)return;RAT.state=1;
 fetch(V('fp/ratbat2.txt')).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const b=atob(t.trim()),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const buf=u.buffer,dv=new DataView(buf),jl=dv.getUint32(0,true),m=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,jl)));let o=4+jl;const al=n=>n+((4-n%4)%4),g0=o;
  const q=new Uint16Array(buf,o,m.nv*3);o+=al(m.nv*6);const uq=new Uint16Array(buf,o,m.nv*2);o+=al(m.nv*4);const idx=new Uint16Array(buf,o,m.ni);o+=al(m.ni*2);const sj=new Uint8Array(buf,o,m.nv*4);o+=al(m.nv*4);const sw=new Uint8Array(buf,o,m.nv*4);
  const pos=new Float32Array(m.nv*3),uv=new Float32Array(m.nv*2),si=new Uint16Array(m.nv*4),wf=new Float32Array(m.nv*4);
  for(let i=0;i<m.nv;i++){for(let k=0;k<3;k++)pos[i*3+k]=m.mn[k]+q[i*3+k]/65535*(m.mx[k]-m.mn[k]);uv[i*2]=uq[i*2]/65535;uv[i*2+1]=uq[i*2+1]/65535;let s=0;for(let k=0;k<4;k++){si[i*4+k]=sj[i*4+k];s+=sw[i*4+k]}for(let k=0;k<4;k++)wf[i*4+k]=s?sw[i*4+k]/s:(k?0:1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(wf,4));g.setIndex(new THREE.BufferAttribute(idx,1));g.computeVertexNormals();
  const cb=g0+m.geo,clips={};for(const c of m.clips){const nb=c.b.length,map=new Int16Array(m.bones.length).fill(-1);c.b.forEach((bi,k)=>map[bi]=k);clips[c.n]={f:c.f,dur:c.dur,map,q:new Int16Array(buf,cb+c.o,nb*c.f*4),p:new Float32Array(buf,cb+c.po,c.f*3)}}
  const map=texLoader.load('fp/ratbat2.jpg');map.encoding=THREE.sRGBEncoding;
  RAT.data={m,g,map,clips};RAT.q1=new THREE.Quaternion();RAT.q2=new THREE.Quaternion();RAT.state=2}).catch(()=>{RAT.state=0})}
function ratMake(){const D=RAT.data,m=D.m,mat=new THREE.MeshStandardMaterial({map:D.map,skinning:true,roughness:.85,metalness:0,emissive:0x2a1c1a,emissiveMap:D.map,emissiveIntensity:.7,side:THREE.DoubleSide});
 const mesh=new THREE.SkinnedMesh(D.g,mat),bones=m.bones.map(b=>{const o=new THREE.Bone();o.name=b.n;o.position.set(b.t[0],b.t[1],b.t[2]);o.quaternion.set(b.q[0],b.q[1],b.q[2],b.q[3]);o.scale.set(b.s[0],b.s[1],b.s[2]);return o});
 m.bones.forEach((b,i)=>{if(b.p<0)mesh.add(bones[i]);else bones[b.p].add(bones[i])});
 const inv=[];for(let i=0;i<bones.length;i++)inv.push(new THREE.Matrix4().fromArray(m.ibm,i*16));mesh.bind(new THREE.Skeleton(bones,inv),new THREE.Matrix4());mesh.frustumCulled=false;
 const g=new THREE.Group();g.add(mesh);g.scale.set(1.4,1.4,1.4);g.visible=false;scene.add(g);return{g,mesh,mat,bones,e:null,cur:'idle',t:0,prev:null,pt:0,fade:0,hitT:0,dieT:0}}
const RLOOP={idle:1,walk:1,run:1,climb:1,dive:1,swim:1,hit_to_head:0,fall:0};
// one bone's turn in one clip at time t (looping or holding the last frame)
function ratQ(c,bi,t,loop,out){const k=c.map[bi];if(k<0)return false;let f=t*RAT.data.m.fps;if(loop)f%=c.f-1;else f=Math.min(f,c.f-1.001);const f0=Math.floor(f),a=f-f0,o0=(k*c.f+f0)*4,o1=o0+4,Q=c.q;
 let x1=Q[o1],y1=Q[o1+1],z1=Q[o1+2],w1=Q[o1+3];if(Q[o0]*x1+Q[o0+1]*y1+Q[o0+2]*z1+Q[o0+3]*w1<0){x1=-x1;y1=-y1;z1=-z1;w1=-w1}
 out.set(Q[o0]+(x1-Q[o0])*a,Q[o0+1]+(y1-Q[o0+1])*a,Q[o0+2]+(z1-Q[o0+2])*a,Q[o0+3]+(w1-Q[o0+3])*a).normalize();return true}
function ratPel(c,t,loop){let f=t*RAT.data.m.fps;if(loop)f%=c.f-1;else f=Math.min(f,c.f-1.001);const f0=Math.floor(f),a=f-f0,P=c.p;return[P[f0*3]+(P[f0*3+3]-P[f0*3])*a,P[f0*3+1]+(P[f0*3+4]-P[f0*3+1])*a,P[f0*3+2]+(P[f0*3+5]-P[f0*3+2])*a]}
function ratAnim(R,want,dt){const D=RAT.data,C=D.clips,m=D.m;if(want!==R.cur){R.prev=R.cur;R.pt=R.t;R.cur=want;R.t=0;R.fade=1}R.t+=dt;R.pt+=dt;R.fade=Math.max(0,R.fade-dt/.22);
 const A=C[R.cur],B=R.fade>0?C[R.prev]:null,la=RLOOP[R.cur],lb=RLOOP[R.prev],q1=RAT.q1,q2=RAT.q2;
 for(let i=0;i<R.bones.length;i++){const bn=R.bones[i],b=m.bones[i];const ha=ratQ(A,i,R.t,la,q1);if(!ha)q1.set(b.q[0],b.q[1],b.q[2],b.q[3]);
  if(B){const hb=ratQ(B,i,R.pt,lb,q2);if(!hb)q2.set(b.q[0],b.q[1],b.q[2],b.q[3]);if(q1.slerp)q1.slerp(q2,R.fade)}bn.quaternion.copy(q1)}
 const pa=ratPel(A,R.t,la),pe=R.bones[m.pel];if(B){const pb=ratPel(B,R.pt,lb);for(let k=0;k<3;k++)pa[k]+=(pb[k]-pa[k])*R.fade}pe.position.set(pa[0],pa[1],pa[2])}
function ratDraw(){const rats=G.enemies.filter(e=>!e.dead&&e.type==='ratbat');if(!rats.length&&!RAT.pool.some(R=>R.g.visible))return;if(rats.length)ratLoad();if(RAT.state!==2)return;
 const cam=players[0]&&players[0].cam;if(cam)cam.getWorldPosition(_v);rats.sort((a,b)=>((a.x-_v.x)**2+(a.z-_v.z)**2)-((b.x-_v.x)**2+(b.z-_v.z)**2));
 const N=Math.min(rats.length,quality==='high'?24:14),want=new Set(rats.slice(0,N)),dt=Math.min(.05,G.time-(RAT.lt||G.time));RAT.lt=G.time;
 // rats that just died fall out of the air; rats now too far away give up their mesh
 for(const R of RAT.pool){if(!R.e)continue;const alive=rats.includes(R.e);if(!alive&&!R.dieT){R.dieT=1.6;R.hitT=0}else if(alive&&!want.has(R.e)){R.e=null;R.g.visible=false}}
 for(const e of want){if(RAT.pool.some(R=>R.e===e&&!R.dieT))continue;let R=RAT.pool.find(R=>!R.e&&!R.dieT);if(!R){if(RAT.pool.length>=N+6)continue;R=ratMake();RAT.pool.push(R)}R.e=e;R.cur='idle';R.t=Math.random()*2;R.fade=0;R.hitT=0}
 const t=G.time;
 for(const R of RAT.pool){const e=R.e;if(!e){R.g.visible=false;continue}R.g.visible=true;
  if(R.dieT){R.dieT-=dt;ratAnim(R,'fall',dt);const k=Math.max(0,R.dieT/1.6);R.g.position.y=Math.max(0,R.g.position.y-dt*3);R.g.scale.setScalar(1.4*(.4+.6*k));if(R.dieT<=0){R.dieT=0;R.e=null;R.g.visible=false;R.g.scale.setScalar(1.4)}continue}
  const st=e.st||'crawl';R.g.position.set(e.x,e.y||0,e.z);R.g.rotation.y=e.rot||0;
  if(e.flash>0&&R.hitT<=0)R.hitT=.6;R.hitT-=dt;
  let near=99;for(const p of players)if(p.alive)near=Math.min(near,Math.hypot(p.x-e.x,p.z-e.z));
  const want=R.hitT>0?'hit_to_head':st==='climb'?'climb':st==='perch'?'idle':st==='fly'?(near<4.5?'dive':'swim'):e.moving?'run':'idle';
  ratAnim(R,want,dt);const fl=e.flash>0,fz=e.frz>0;R.mat.emissive.setHex(fl?0xff3020:fz?0x3a6a90:0x2a1c1a)}}
// ---------- carrying limits (raised in the heavenly market)
const CAPS={pot:[9,18,27,1e9],food:[6,12,18,1e9],charm:[2,4,6,1e9]};
const potCap=p=>CAPS.pot[p.carry|0],foodCap=p=>CAPS.food[p.carry|0],charmCap=p=>CAPS.charm[p.carry|0],capTxt=n=>n>=1e9?'∞':n;
function useCharm(p){p.buff=['might','haste','ward'][Math.floor(Math.random()*3)];p.buffT=15;pmsg(p,{might:'Charm of Might: double damage',haste:'Charm of Haste: swift feet and hands',ward:'Charm of Warding: untouchable'}[p.buff]);sfx('up')}
function calm(i){i.fire=i.a1=i.a2=i.pot=false}
const inMarket=p=>!!(G&&G.market&&p.x>G.Wd*T);
// how tall each monster stands, so aimed shots can fly over or under them
function tallOf(e){const t=e.type;return t==='hellhacker'?4.2:t==='hdog'?2.1:t==='skelh'||t==='skelw'?2.2:t==='unicorn'?4.4:t==='tspider'?4.8:t==='egg'?1.3:t==='spiderling'?1.0:t==='eel'?.9:t==='gremlin'?1.6:t==='lobber'?1.7:t==='death'?3:2.5}
// nests after level 30: a clutch of sleeping eggs around each Troll Spider generator
function nestEggs(r){const R=Math.random;for(let n=4+Math.floor(R()*3),k=0;k<n;k++){const x=(r.x+.5+R()*(r.w-1))*T,z=(r.y+.5+R()*(r.h-1))*T;if(blockedAt(x,z,.9)||Math.hypot(x-(r.cx*T+T/2),z-(r.cy*T+T/2))<2.2)continue;const b=G.enemies.length;spawnEnemy('egg',x,z);const e=G.enemies[b];if(e){e.hp=e.max=30*enemyHpMul(G.level)/2.7;e.dorm=1;e.hatch=Infinity}}}
function sayBox(p,name,img,text){const b=p.el&&p.el.say;if(!b)return;b.querySelector('b').textContent=name;const im=b.querySelector('img');if(!im.src.endsWith(img.split('/').pop()))im.src=V(img);b.querySelector('p').textContent=text;b.style.opacity=1;p.sayT=18}
function sayShop(t){return;/* the market angels no longer speak aloud; their words show in chat boxes */try{const u=new SpeechSynthesisUtterance(t);u.rate=.92;u.pitch=.85;const v=speechSynthesis.getVoices().find(v=>/male|david|daniel|alex|george|fred|guy|mark|arthur/i.test(v.name)&&!/female/i.test(v.name));if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u);sayT=performance.now()}catch(e){}}
const SHOP_LINE='Welcome, traveler, to the market of the heavens. Stand upon a light before my counter, and what you need is yours, for a price in gold.';
// heavenly weapon upgrades: 100,000 each, sold one after another on the Weapons Angel's light once you own that hero's heavenly weapon (p.upg bits)
const UPG_COST=100000,UPG={barbarian:[[2,'Axe Storm','your Heavenly Axes whirl around you (click the right thumbstick)',1],[1,'Enemy Seeking','your Heavenly Axes curve after what you face']],
 elf:[[4,'Seeking Bolts','your heavenly bolts hunt the nearest foe'],[8,'Glimmer Arrows','Power shoots a Glimmer of you where you aim']],
 valkyrie:[[16,'Extended Flight','4 more seconds in the air'],[32,'Wing Knife Throw','while flying, each wing throws a feather blade that sticks where it lands and explodes (VR: swing that arm hard · controller: L3 / R3 · keyboard: Z / C)']],
 wizard:[[64,'Long Gatling','the Gatling Staff runs twice as long before it overheats'],[128,'Healing Shots','your shots heal the friends they hit']]};
const hasU=(p,b)=>!!(((p&&p.upg)|0)&b),ownsHeavenly=p=>p.hero==='elf'?!!p.xbow:p.hero==='barbarian'?!!p.haxe:p.hero==='valkyrie'?!!p.wings:p.hero==='wizard'?!!p.gat:false;
const isVR=p=>!!p&&((p.i===0&&p.local&&renderer.xr.isPresenting)||(!p.local&&!!p.netVR));
const nextUpg=p=>ownsHeavenly(p)?(UPG[p.hero]||[]).find(u=>!hasU(p,u[0])&&(!u[3]||isVR(p)))||null:null;
const SHOP={light:10000,aim:20000,soul:30000,xbow:275000,axe2:75000,haxe:275000,wings:275000,gat:350000,carry:[10000,40000,250000]};
// the miracles come one at a time: Weapons of Light from level 16, True Flight from 23, Soul Awakening from 31
const MIRA=[['light',16,'WEAPONS OF LIGHT',['Your weapons glow with heaven’s light:','thrown 25% faster and hit 25% harder']],['aim',23,'TRUE FLIGHT',['Your weapons fly exactly where you aim:','up, down, any angle you like']],['soul',31,'SOUL AWAKENING',['Stand where a friend fell and hold Power:','they rise with 35% health and a shield']]];
const owns=(p,k)=>k==='light'?!!p.holy:k==='aim'?!!p.aim3d:!!p.soul;
function miracleFor(p){if(!p)return null;for(const m of MIRA){if(owns(p,m[0]))continue;return G.level>=m[1]?m:null}return null}
// a glowing doorway: one at the back of the angel's room, one in the clouds to bring you home
function makePortal(x,z,nx,nz,sky,par){const grp=new THREE.Group();grp.position.set(x,0,z);grp.rotation.y=Math.atan2(nx,nz);
 const glow=new THREE.Mesh(new THREE.PlaneGeometry(5.4,5.2),new THREE.MeshBasicMaterial({map:haloTex(),transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false,fog:!sky}));glow.position.set(0,1.9,-.04);
 const door=new THREE.Mesh(new THREE.PlaneGeometry(3.4,3.46),new THREE.MeshBasicMaterial({transparent:true,alphaTest:.06,side:THREE.DoubleSide,fog:!sky}));door.position.y=1.73;
 sprTex('portal',t=>{door.material.map=t;door.material.needsUpdate=true});
 const l=new THREE.PointLight(0xffe2a0,1.5,14,2);l.position.set(0,1.8,.8);grp.add(glow,door,l);(par||G.lg).add(grp);return{x,z,nx,nz,glow,light:l,grp}}
let SKYTEX=null,CLOUDTEX=null,CLOUDFL=null,PUFFTEX=null;
function puffTex(){if(PUFFTEX)return PUFFTEX;const c=document.createElement('canvas');c.width=256;c.height=160;const x=c.getContext('2d');x.clearRect(0,0,256,160);
 for(let i=0;i<26;i++){const px=40+Math.random()*176,py=70+Math.random()*60-(Math.abs(px-128)<50?30:0),r=22+Math.random()*30,gr=x.createRadialGradient(px,py,2,px,py,r);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.55,'rgba(246,250,255,.95)');gr.addColorStop(1,'rgba(225,236,250,0)');x.fillStyle=gr;x.beginPath();x.arc(px,py,r,0,TAU);x.fill()}
 return PUFFTEX=new THREE.CanvasTexture(c)}
function wpnLines(){const L={elf:'Elf: Heavenly Crossbow · '+SHOP.xbow.toLocaleString(),barbarian:'Barbarian: Heavenly Axes · '+SHOP.haxe.toLocaleString(),wizard:'Wizard: Heavenly Gatling Staff · '+SHOP.gat.toLocaleString(),valkyrie:'Valkyrie: Angel Wings · '+SHOP.wings.toLocaleString()};const hs=[...new Set(players.filter(p=>p.local&&!p.ai).map(p=>p.hero))];return (hs.length?hs:Object.keys(L)).map(h=>L[h])}
function signTex(title,lines){const c=document.createElement('canvas');c.width=640;c.height=320;const x=c.getContext('2d');x.fillStyle='rgba(255,250,236,.92)';x.fillRect(0,0,640,320);x.strokeStyle='#d8a838';x.lineWidth=10;x.strokeRect(5,5,630,310);
 x.textAlign='center';x.fillStyle='#8a5a08';x.font='bold 50px serif';x.fillText(title,320,70);x.fillStyle='#3a2a10';x.font='30px sans-serif';lines.forEach((t,i)=>x.fillText(t,320,128+i*44));x.fillStyle='#a06a10';x.font='italic 26px serif';x.fillText('Stand in the light to buy',320,296);return new THREE.CanvasTexture(c)}
function makeMarket(L){const M=L.market,lg=G.lg,cx=M.cx*T,z0=M.y0*T,z1=(M.y0+M.h)*T,mz=(z0+z1)/2;
 if(!SKYTEX){SKYTEX=texLoader.load('sprites/sky_pano.jpg');SKYTEX.wrapS=THREE.MirroredRepeatWrapping||THREE.RepeatWrapping;if(SKYTEX.repeat)SKYTEX.repeat.set(4,1);CLOUDTEX=texLoader.load('sprites/cloud_floor.jpg');CLOUDTEX.wrapS=CLOUDTEX.wrapT=THREE.MirroredRepeatWrapping||THREE.RepeatWrapping;CLOUDFL=texLoader.load('sprites/cloud_floor.jpg');CLOUDFL.wrapS=CLOUDFL.wrapT=THREE.MirroredRepeatWrapping||THREE.RepeatWrapping;if(CLOUDFL.repeat)CLOUDFL.repeat.set(3,3)}
 const mg=new THREE.Group();lg.add(mg);
 const sky=new THREE.Mesh(new THREE.CylinderGeometry(50,50,43,48,1,true),new THREE.MeshBasicMaterial({map:SKYTEX,side:THREE.DoubleSide,fog:false}));sky.position.set(cx,-1.1,mz);mg.add(sky);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(M.w*T+8,M.h*T+8),new THREE.MeshBasicMaterial({map:CLOUDFL,color:0xf4f8ff,fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));fl.rotation.x=-PI/2;fl.position.set(cx,.03,mz);fl.renderOrder=1;mg.add(fl);
 const sea=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshBasicMaterial({map:CLOUDTEX,color:0xe8f0fc,fog:false}));if(CLOUDTEX.repeat)CLOUDTEX.repeat.set(5,5);sea.rotation.x=-PI/2;sea.position.set(cx,-.9,mz);mg.add(sea);
 // soft cloud banks around the edge of the walkway, and more drifting out on the sea of cloud
 const puffs=[];const pt=puffTex();const puff=(x,z,w,y)=>{const m=tsBill(w,w*.62);m.material.uniforms.map.value=pt;m.material.fog=false;m.position.set(x,y,z);mg.add(m);puffs.push(m)};
 for(let k=0;k<26;k++){const t=k/26*TAU,rx=M.w*T/2+3,rz=M.h*T/2+3;puff(cx+Math.cos(t)*rx*rf(.95,1.15),mz+Math.sin(t)*rz*rf(.95,1.15),rf(7,12),-1.2)}
 for(let k=0;k<22;k++){const t=Math.random()*TAU,r=rf(32,46);puff(cx+Math.cos(t)*r,mz+Math.sin(t)*r,rf(14,26),-3)}
 // the merchant behind his counter
 const keep=tsBill(8.4,4.76);keep.position.set(cx,0,z0+T+.15);mg.add(keep);
 const kl=new THREE.PointLight(0xfff0c8,1.2,16,2);kl.position.set(cx,3.6,z0+T+2.5);mg.add(kl);
 const mm=miracleFor(players.find(p=>p.local)||players[0]);
 const early=G.level<16;const pads=[...(early?[]:[mm?['mir',mm[2],[...mm[3],SHOP[mm[0]].toLocaleString()+' gold']]:['mir','MIRACLES',['You hold every miracle','the heavens offer you for now','Come back deeper down']],
  ]),['carry','BIGGER SATCHEL',['Carry more potions, charms and food','Double 10,000 · Triple 40,000','Bottomless 250,000 gold']]].map(([kind,title,lines],i,A)=>{
  const x=A.length<2?cx:cx+(i?3.4:-3.4),z=z0+T+4.6;const disc=new THREE.Mesh(new THREE.CircleGeometry(1.15,40),new THREE.MeshBasicMaterial({map:haloTex(),color:0xffd870,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));disc.rotation.x=-PI/2;disc.position.set(x,.04,z);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.15,.06,6,40),new THREE.MeshBasicMaterial({color:0xffe08a,fog:false}));ring.rotation.x=PI/2;ring.position.set(x,.05,z);
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(3,1.5),new THREE.MeshBasicMaterial({map:signTex(title,lines),transparent:true,fog:false,side:THREE.DoubleSide}));sign.position.set(x,2.7,z-.3);
  mg.add(disc,ring,sign);return{kind,x,z,disc,ring}});
 const wx=M.x0*T+6.5,wz=mz+2;if(!early){const wa=tsBill(9.2,5.03),wt=tsBill(9.2,5.03);wa.position.set(wx,-.55,wz);wt.position.set(wx,-.55,wz);wt.material.uniforms.op.value=0;mg.add(wa,wt);
 sprTex('wangel',x=>{wa.material.uniforms.map.value=x});sprTex('wangel_tbl',x=>{wt.material.uniforms.map.value=x});for(let k=0;k<7;k++)puff(wx+rf(-2.6,2.6),wz+rf(-1.2,1.6),rf(3,5),-.6);
 const wl=new THREE.PointLight(0xfff4dc,1.1,14,2);wl.position.set(wx+2,3.4,wz);mg.add(wl);
 {const x=wx+5,z=wz;const disc=new THREE.Mesh(new THREE.CircleGeometry(1.15,40),new THREE.MeshBasicMaterial({map:haloTex(),color:0xffd870,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));disc.rotation.x=-PI/2;disc.position.set(x,.04,z);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.15,.06,6,40),new THREE.MeshBasicMaterial({color:0xffe08a,fog:false}));ring.rotation.x=PI/2;ring.position.set(x,.05,z);
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(3,1.5),new THREE.MeshBasicMaterial({map:signTex('HEAVENLY WEAPONS',wpnLines()),transparent:true,fog:false,side:THREE.DoubleSide}));sign.position.set(x+.3,2.7,z);sign.rotation.y=-PI/2;
  mg.add(disc,ring,sign);pads.push({kind:'wpn',x,z,disc,ring})}
 G.wAngel={wa,wt}}
 for(const f of ['front','q1','q1_m','q2','q2_m','side','side_m','back'])sprTex('sk_'+f,()=>{});
 mg.visible=false;G.market={...M,mg,keep,pads,puffs,greeted:new Set(),spawn:{x:cx,z:z1-3.4,yaw:0},wa:G.wAngel&&G.wAngel.wa,wt:G.wAngel&&G.wAngel.wt,wx,wz,wOp:0};G.wAngel=null;
 // the two doorways
 const s=L.secret,dx=Math.sign(s.cx-s.ex),dz=Math.sign(s.cy-s.ey),px=(s.cx+.5+dx*1.5)*T-dx*.08,pz=(s.cy+.5+dz*1.5)*T-dz*.08;
 const A=makePortal(px,pz,-dx,-dz,false);A.to='market';A.back={x:px-dx*2.7,z:pz-dz*2.7,yaw:Math.atan2(dx,dz)};
 const B=makePortal(cx,z1-.08,0,-1,true,mg);B.to='dungeon';G.portals=[A,B]}
// the whole team goes up together (the host decides; each device moves its own heroes)
function teamToMarket(){const M=G.market;if(!M)return;G.mktSeen=G.mktGo;players.forEach((p,i)=>{if(!p.alive||p.net||p.puppet)return;tele(p,M.spawn.x+((i%4)-1.5)*1.6,M.spawn.z,M.spawn.yaw);pmsg(p,'The whole team rises to the market of the heavens')});for(const q of humans())rumble(q,300,.6)}
function tele(p,x,z,yaw){p.x=x;p.z=z;p.yaw=yaw;p.pitch=0;p.portalCd=1.2;if(p.spawn&&p.ai){}if(p.local){G.flash=Math.max(G.flash,.75);sfx('potion');rumble(p,250,.5)}burst(x,1.2,z,0xfff0c0,20,3)}
function setSkyEnv(on){if(G.envM===on)return;if(G.envM===undefined&&!on){G.envM=false;return}G.envM=on;
 if(!G.env0)G.env0={h:HEMI.intensity,fd:scene.fog.density,fc:scene.fog.color.getHex(),bg:scene.background.getHex(),hc:HEMI.color?HEMI.color.getHex():0};const E=G.env0;
 if(G.market)G.market.mg.visible=on;HEMI.intensity=on?1.25:E.h;scene.fog.density=on?.012:E.fd;scene.fog.color.setHex(on?0xcfe2f6:E.fc);scene.background.setHex(on?0x9cc4ea:E.bg);if(HEMI.color&&HEMI.color.setHex)HEMI.color.setHex(on?0xfff6e6:E.hc)}
function marketTick(dt){const t=G.time,M=G.market,host=G.net!=='client';
 for(const P of G.portals){P.glow.material.opacity=.45+Math.sin(t*2.4)*.15;P.light.intensity=1.3+Math.sin(t*3.1)*.3;if(Math.random()<dt*6)spark(P.x+P.nx*.3+rf(-1.2,1.2)*Math.abs(P.nz)+(Math.abs(P.nx)?0:0),rf(.4,3.2),P.z+P.nz*.3+rf(-1.2,1.2)*Math.abs(P.nx),0xfff0b0,.8)}
 // the angel's doorway takes you up to the market; the cloud doorway carries everyone on to the next level
 for(const p of players){if(!p.alive)continue;if(p.portalCd>0){p.portalCd-=dt;continue}
  for(const P of G.portals){if(Math.hypot(p.x-(P.x+P.nx*.7),p.z-(P.z+P.nz*.7))>1.3)continue;
   if(P.to==='market'){if(G.net!=='client'&&!p.ai&&!G.mktGo){G.mktGo=1;teamToMarket()}}
   else if(G.net!=='client'&&!p.ai&&G.transT<=0){burst(P.x,1.6,P.z,0xfff0c0,30,4);exitReached()}break}}
 if(!M)return;
 const me=players.find(p=>p.local)||players[0];setSkyEnv(!!me&&inMarket(me));
 // the merchant turns to whoever is looking
 const cam=players[0]&&players[0].cam;if(cam){cam.getWorldPosition(_v);const ux=_v.x-M.keep.position.x,uz=_v.z-M.keep.position.z,a=Math.atan2(-ux,uz)*180/PI,aa=Math.abs(a);
  const f=aa<12?'front':aa<33?(a>0?'q1':'q1_m'):aa<62?(a>0?'q2':'q2_m'):aa<125?(a<0?'side':'side_m'):'back';if(M.frame!==f){M.frame=f;const tx=SPRTEX['sk_'+f];if(tx&&tx.tex)M.keep.material.uniforms.map.value=tx.tex;else sprTex('sk_'+f,x=>{if(M.frame===f)M.keep.material.uniforms.map.value=x})}}
 M.keep.position.y=Math.sin(t*1.3)*.05;
 if(M.wa){const near=!!me&&inMarket(me)&&Math.hypot(me.x-M.wx,me.z-M.wz)<11,o0=M.wOp;M.wOp=clamp(M.wOp+(near?1:-1)*dt*1.3,0,1);M.wt.material.uniforms.op.value=M.wOp;M.wa.material.uniforms.op.value=1-M.wOp;
  const by=-.55+Math.sin(t*1.1)*.06;M.wa.position.y=M.wt.position.y=by;if(M.wOp>0&&M.wOp<1&&Math.random()<.7)spark(M.wx+rf(-3.5,3.5),rf(.3,2.4),M.wz+rf(-1,1),0xfff0c0,.7);
  if(near&&o0===0)sfx('potion');
  for(const p of players)if(p.local&&inMarket(p)&&!M.greeted.has('w'+p.i)&&Math.hypot(p.x-M.wx,p.z-M.wz)<9){M.greeted.add('w'+p.i);sayBox(p,'Weapons Angel','sprites/sk_face.webp','Heavenly weapons, forged above the clouds. Stand on my light if you have the gold.')}}
 for(const pd of M.pads){pd.disc.material.opacity=.55+Math.sin(t*2+pd.x)*.2;pd.ring.rotation.z=t*.5}
 for(const p of players){if(!p.alive||!inMarket(p))continue;
  if(p.local&&!M.greeted.has(p.i)&&Math.hypot(p.x-M.keep.position.x,p.z-M.keep.position.z)<12){M.greeted.add(p.i);sayBox(p,'Heavenly Merchant','sprites/sk_face.webp',SHOP_LINE);if(M.greeted.size===1)sayShop(SHOP_LINE);else pmsg(p,'Stand on a light to buy')}
  let on=null;for(const pd of M.pads)if(Math.hypot(p.x-pd.x,p.z-pd.z)<1.15)on=pd;
  if(!on){p.padT=0;p.padK=null;continue}if(p.padK!==on.kind){p.padK=on.kind;p.padT=0;p.padDone=false;if(p.local)pmsg(p,padInfo(p,on.kind))}
  if(p.padDone)continue;p.padT+=dt;if(Math.random()<dt*14)spark(on.x+rf(-1,1),rf(.1,1.6),on.z+rf(-1,1),0xffe080,.6);
  if(p.padT>=1.6){p.padDone=true;if(host)buy(p,on.kind);else if(p.local){const c=priceOf(p,on.kind);pmsg(p,c<0?padInfo(p,on.kind):p.score<c?'You need '+c.toLocaleString()+' gold':'Buying…')}}}}
function priceOf(p,k){if(k==='wpn'&&ownsHeavenly(p))return nextUpg(p)?UPG_COST:-1;if(k==='wpn')return p.hero==='elf'?(p.xbow?-1:SHOP.xbow):p.hero==='barbarian'?(p.haxe?-1:SHOP.haxe):p.hero==='valkyrie'?(p.wings?-1:SHOP.wings):p.hero==='wizard'?(p.gat?-1:SHOP.gat):-1;if(k==='mir'){const m=miracleFor(p);return m?SHOP[m[0]]:-1}const t=p.carry|0;return t>=3?-1:SHOP.carry[t]}
function padInfo(p,k){const c=priceOf(p,k);if(k==='wpn'&&ownsHeavenly(p)){const u=nextUpg(p);return u?u[1]+': '+u[2]+' · '+c.toLocaleString()+' gold · you have '+p.score.toLocaleString():'You have every heavenly upgrade for now'}if(k==='wpn'){if(p.hero==='elf')return p.xbow?'You already carry the Heavenly Crossbow':'Heavenly Crossbow: '+c.toLocaleString()+' gold · you have '+p.score.toLocaleString();if(p.hero==='barbarian')return p.haxe?'You already wield the Heavenly Axes':'Heavenly Axes, one for each hand: '+c.toLocaleString()+' gold · you have '+p.score.toLocaleString();if(p.hero==='wizard')return p.gat?'The Heavenly Gatling Staff is already yours':'Heavenly Gatling Staff: '+c.toLocaleString()+' gold · you have '+p.score.toLocaleString();if(p.hero==='valkyrie')return p.wings?'Your angel wings are already yours':'Angel wings: '+c.toLocaleString()+' gold · you have '+p.score.toLocaleString();return 'Heavenly weapons for your hero are still being forged'}if(k==='mir'){const m=miracleFor(p);return !m?'No new miracle for you yet: come back deeper down':m[2].charAt(0)+m[2].slice(1).toLowerCase()+': '+c.toLocaleString()+' gold · you have '+p.score.toLocaleString()}
 return c<0?'Your satchel is already bottomless':['Double','Triple','Bottomless'][p.carry|0]+' satchel: '+c.toLocaleString()+' gold · you have '+p.score.toLocaleString()}
function buy(p,k){const c=priceOf(p,k);if(c<0){pmsg(p,padInfo(p,k));return}if(p.score<c){pmsg(p,'You need '+c.toLocaleString()+' gold (you have '+p.score.toLocaleString()+')');sfx('thud');return}
 const up=k==='wpn'&&ownsHeavenly(p)?nextUpg(p):null;if(up){p.score-=c;p.upg=(p.upg|0)|up[0];pmsg(p,up[1]+'! '+up[2].charAt(0).toUpperCase()+up[2].slice(1));sfx('up');sfx('gold');burst(p.x,1.4,p.z,0xffe080,30,4);if(p.local)rumble(p,300,.6);return}
 const mk=k==='mir'?miracleFor(p)[0]:k==='wpn'?(p.hero==='barbarian'?'haxe':p.hero==='valkyrie'?'wings':p.hero==='wizard'?'gat':'xbow'):null;p.score-=c;if(mk==='haxe'){p.haxe=true;p.axe2=true;pmsg(p,'The Heavenly Axes! One in each hand: they fly straight, then hunt what you face')}else if(mk==='gat'){p.gat=true;pmsg(p,'The Heavenly Gatling Staff! Hold fire to spin it up · Power 2 throws a Heavenly Seeker')}else if(mk==='wings'){p.wings=true;pmsg(p,'Angel wings! Press Dash to fly for a few seconds')}else if(mk==='axe2'){p.axe2=true;pmsg(p,'A second axe! Now you throw two at once')}else if(mk==='xbow'){p.xbow=true;pmsg(p,'The Heavenly Crossbow is yours: golden bolts, twice as strong, through every foe')}else if(mk==='aim'){p.aim3d=true;pmsg(p,'True Flight: your weapons now fly wherever you aim')}else if(mk==='light'){p.holy=true;pmsg(p,'Weapons of Light: faster, harder hitting weapons')}else if(mk==='soul'){p.soul=true;pmsg(p,'Soul Awakening: stand where a friend fell and hold Power')}else{p.carry=(p.carry|0)+1;pmsg(p,'Your satchel grows: carry '+['double','triple','unlimited'][p.carry-1]+' potions, charms and food')}
 sfx('up');sfx('gold');burst(p.x,1.4,p.z,0xffe080,30,4);if(p.local)rumble(p,300,.6);if(p.local&&!p.ai)sayShop(mk==='axe2'?'Two axes. Twice the reckoning.':mk==='xbow'?'Bolts of heaven. Let none stand before you.':mk==='aim'?'Your weapons will now fly true. Aim well.':mk==='light'?'Heaven’s light is in your hands now.':mk==='soul'?'No friend of yours need stay fallen.':'A finer satchel. May it never be empty.')}
// what waits in the dark: sleeping egg clutches, packs of baby spiders, the odd gremlin, and a skeleton under the water in each flooded room
function lairCritters(L,cells){const R=Math.random,W=L.W,pick=a=>a[Math.floor(R()*a.length)],far=cells.filter(c=>Math.hypot(c[0]-L.start.cx,c[1]-L.start.cy)>9),dry=far.filter(c=>!L.wet[c[1]*W+c[0]]);if(!dry.length)return;
 const at=c=>[c[0]*T+T/2+(R()-.5)*2.4,c[1]*T+T/2+(R()-.5)*2.4];
 for(let k=0;k<15;k++){const c=pick(dry),n=2+Math.floor(R()*3);for(let m=0;m<n;m++){const a=R()*TAU,r=R()*1.7,x=c[0]*T+T/2+Math.cos(a)*r,z=c[1]*T+T/2+Math.sin(a)*r;if(blockedAt(x,z,.9))continue;const b=G.enemies.length;spawnEnemy('egg',x,z);const e=G.enemies[b];if(e){e.hp=e.max=30*enemyHpMul(G.level)/2.7;e.dorm=1;e.hatch=Infinity}}}
 for(let k=0;k<11;k++){const c=pick(dry),n=3+Math.floor(R()*3);for(let m=0;m<n;m++){const p=at(c);if(!blockedAt(p[0],p[1],.5))spawnEnemy('spiderling',p[0],p[1])}}
 for(let k=0;k<7;k++){const p=at(pick(dry));if(!blockedAt(p[0],p[1],.5))spawnEnemy('gremlin',p[0],p[1])}
 for(const r of L.wetRooms){const b=G.enemies.length;spawnEnemy('drowned',(r.x+r.w/2)*T,(r.y+r.h/2)*T);const e=G.enemies[b];if(e){e.hidden=true;e.lurk=1;e.wait=.8}}}
// frozen by an orb: you can look around, but you can't move, dash, shoot or use anything
function icy(i){i.mx=i.mz=0;i.fire=i.a1=i.a2=i.dash=i.pot=i.eat=false}
function iceTick(p,dt){if(p.pfz>0)p.pfz=Math.max(0,p.pfz-dt);if(!p.alive)p.pfz=0;if(!p.local||!p.cam)return;const on=p.pfz>0;
 if(!p.ice){if(!on)return;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const gr=x.createRadialGradient(128,128,30,128,128,182);gr.addColorStop(0,'rgba(200,235,255,0.1)');gr.addColorStop(.6,'rgba(210,240,255,0.35)');gr.addColorStop(1,'rgba(235,250,255,0.95)');x.fillStyle=gr;x.fillRect(0,0,256,256);
  x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=1.5;for(let n=0;n<40;n++){const a=Math.random()*TAU,r0=90+Math.random()*40;let px=128+Math.cos(a)*r0,py=128+Math.sin(a)*r0;x.beginPath();x.moveTo(px,py);for(let s=0;s<4;s++){px+=Math.cos(a+rf(-.6,.6))*14;py+=Math.sin(a+rf(-.6,.6))*14;x.lineTo(px,py)}x.stroke()}
  p.ice=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,opacity:0,depthTest:false,depthWrite:false,fog:false}));p.ice.renderOrder=998;p.ice.position.set(0,0,-.3);p.ice.frustumCulled=false;p.cam.add(p.ice)}
 const m=p.ice.material;m.opacity+=((on?Math.min(1,p.pfz*1.5):0)-m.opacity)*.25;p.ice.visible=m.opacity>.02}
function lairDress(lg,W,H,g){const rock=new THREE.MeshStandardMaterial({color:0x2a2320,roughness:1}),mm=new THREE.Matrix4(),q=new THREE.Quaternion();
 const cells=[];for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(g[j*W+i]===0)cells.push([i,j]);
 // stalagmites hugging the walls
 const near=cells.filter(([i,j])=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>g[(j+b)*W+i+a]===1)),m2=new THREE.InstancedMesh(new THREE.ConeGeometry(.45,1,7).translate(0,.5,0),rock,Math.max(1,near.length));
 near.forEach((c,k)=>{const s=rf(.4,.9);mm.compose(new THREE.Vector3(c[0]*T+rf(.5,T-.5),0,c[1]*T+rf(.5,T-.5)),q,new THREE.Vector3(s,rf(.5,1.6),s));m2.setMatrixAt(k,mm)});m2.count=near.length;lg.add(m2);
 // old egg nests in webs along the walls
 for(let k=0;k<18&&near.length;k++){const c=near[Math.floor(Math.random()*near.length)],m=tsBill(2.6,1.45);tsSetTex(m,'egg_web');m.material.uniforms.tint.value.setRGB(.55,.5,.5);m.position.set(c[0]*T+T/2+rf(-1,1),0,c[1]*T+T/2+rf(-1,1));lg.add(m)}}
function spawnBoss(){const n=Math.max(1,players.filter(p=>!p.ai).length),hp=1000*n;const before=G.enemies.length;const fo=G.fire?G.fire.back:{x:0,z:0};spawnEnemy('tspider',(G.arena?G.arena.x:13*T+T/2)+fo.x*14,(G.arena?G.arena.z:13*T+T/2)+fo.z*14);const e=G.enemies[before];if(!e)return;
 Object.assign(e,{hp,max:hp,rot:PI,bs:'idle',bt:0,cd:3,home:{x:e.x,z:e.z},lastLay:-6,lastBlink:0,rage:0,fade:1,atk:0});G.boss=e}
function inArena(p,pad){const A=G.arena;return !A||Math.hypot(p.x-A.x,p.z-A.z)<A.r+(pad||0)}
function tsTarget(e){const al=players.filter(p=>p.alive&&inArena(p,8));if(!al.length)return null;if(!e.tgt||!e.tgt.alive||Math.random()<.004){let b=null,bd=1e9;for(const p of al){const d=Math.hypot(p.x-e.x,p.z-e.z);if(d<bd){bd=d;b=p}}e.tgt=b}return e.tgt}
function angTo(e,p){return Math.atan2(p.x-e.x,p.z-e.z)}
function turnTo(e,a,sp,dt){let d=a-e.rot;d=Math.atan2(Math.sin(d),Math.cos(d));e.rot+=clamp(d,-sp*dt,sp*dt);return Math.abs(d)}
function bossAI(e,dt){if(!G.tsAwake){if(!players.some(q=>q.alive&&inArena(q,-2)))return;G.tsAwake=true;e.bs='roar';e.bt=0;e.laid=1;sfx('drain');G.flash=Math.max(G.flash,.4);banner('The Troll Spider awakens!','Smash his eggs · Dodge his shockwave · His red orbs freeze you solid',3.5);for(const q of humans()){pmsg(q,'The Troll Spider wakes!');rumble(q,600,1)}}
 const p=tsTarget(e);e.bt+=dt;e.cd-=dt;const fx=Math.sin(e.rot),fz=Math.cos(e.rot),rage=e.rage,fast=1+rage*.25;
 if(e.frz>0){e.frz-=dt;return}
 const hpF=e.hp/e.max;if((hpF<.66&&rage<1)||(hpF<.33&&rage<2)){e.rage++;e.bs='roar';e.bt=0;sfx('drain');for(const q of humans()){pmsg(q,'The Troll Spider roars! More eggs!');rumble(q,500,.8)}}
 if(hpF<.5&&!G.quake){G.quake=true;G.quakes=[];e.bs='slam';e.bt=0;G.flash=Math.max(G.flash,.6);sfx('gen');sfx('thud');banner('He drives his hammer into the earth!','Keep moving: stand still and it bursts up beneath you',4);for(const q of humans()){rumble(q,700,1)}for(let k=0;k<30;k++)burst(e.x+rf(-6,6),.3,e.z+rf(-6,6),0x9a8060,3,4)}
 if(!p)return;const d=Math.hypot(p.x-e.x,p.z-e.z),a=angTo(e,p);
 // big body: push heroes out and hurt on contact
 for(const q of players){if(!q.alive||e.hidden)continue;const dx=q.x-e.x,dz=q.z-e.z,dd=Math.hypot(dx,dz),m=2.3+q.H.rad;if(dd<m&&dd>1e-3){q.x=e.x+dx/dd*m;q.z=e.z+dz/dd*m;if((e.atk-=dt)<=0){e.atk=.8;hurtPlayer(q,25)}}}
 switch(e.bs){
 case 'idle':{turnTo(e,a,1.1*fast,dt);const off=Math.hypot(e.x-e.home.x,e.z-e.home.z);
  if(d>16&&off<4){e.x+=fx*.7*dt;e.z+=fz*.7*dt}else if(d<3.8&&off<4){e.x-=fx*.7*dt;e.z-=fz*.7*dt}collide(e,1.6);
  if(e.cd<=0){const r=Math.random(),eggs=G.enemies.filter(x=>!x.dead&&x.type==='egg').length;
   if(G.time-e.lastBlink>9&&r<.25){e.bs='vanish';e.bt=0;e.lastBlink=G.time;sfx('drain')}
   else if(d>6&&d<32&&G.time-(e.lastThrow||-20)>8&&r<.6&&!G.hammer){e.bs='throwwind';e.bt=0;e.lastThrow=G.time}
   else if(d<10&&turnTo(e,a,0,dt)<.6){e.bs='wind';e.bt=0}
   else if(eggs<5+rage*2&&G.time-e.lastLay>13/fast){e.bs='lay';e.bt=0;e.lastLay=G.time}
   else{e.bs='orbturn';e.bt=0}}break}
 case 'wind':turnTo(e,a,.5,dt);if(e.bt>(e.quick?.7:.95)/Math.sqrt(fast)){e.bs='slam';e.bt=0;e.quick=0;tsWave(e);sfx('gen');G.flash=Math.max(G.flash,.25);for(const q of humans())if(Math.hypot(q.x-e.x,q.z-e.z)<20)rumble(q,350,1)}break;
 case 'slam':if(e.bt>.65){e.bs='idle';e.cd=rf(1.2,2)/fast}break;
 // he hurls his hammer: it spins end over end at you, then flies back to his hand
 case 'throwwind':turnTo(e,a,2,dt);if(e.bt>.75/Math.sqrt(fast)){e.bs='catch';e.bt=0;tsThrow(e,p)}break;
 case 'catch':turnTo(e,a,1.2,dt);if(!G.hammer||e.bt>7){G.hammer=null;e.bs='idle';e.cd=rf(.8,1.4)/fast}break;
 case 'orbturn':if(turnTo(e,a+PI,2.4,dt)<.25||e.bt>1.6){e.bs='orb';e.bt=0;e.shots=0}break;
 case 'orb':turnTo(e,a+PI,.8,dt);if(e.bt>.25*(e.shots+1)&&e.shots<4+rage){e.shots++;tsOrb(e,p)}if(e.bt>.25*(5+rage)+.4){e.bs='idle';e.cd=rf(1.4,2.2)/fast}break;
 case 'lay':if(e.bt>.6&&!e.laid){e.laid=1;tsLay(e,2+(Math.random()<.5?1:0))}if(e.bt>1.4){e.bs='idle';e.laid=0;e.cd=rf(1,1.8)/fast}break;
 case 'roar':if(e.bt>.9&&!e.laid){e.laid=1;tsLay(e,3,true)}if(e.bt>1.8){e.bs='idle';e.laid=0;e.cd=1}break;
 case 'vanish':{const t=e.bt;e.fade=t<.7?(Math.sin(t*40)>0?1:.15)*(1-t/.7):0;e.hidden=t>.45;
  if(t>1.5){const q=players.filter(x=>x.alive&&inArena(x,8));const v=q[Math.floor(Math.random()*q.length)]||p;const f=fwd(v);let ok=false;
   for(const k of [4.6,3.8,5.6,3.2])for(const s of [0,.6,-.6,1.2,-1.2]){if(ok)break;const c=Math.cos(s),sn=Math.sin(s),dx=f.x*c-f.z*sn,dz=f.x*sn+f.z*c,x=v.x+dx*k,z=v.z+dz*k;if(!blockedAt(x,z,1.8)){e.x=x;e.z=z;ok=true}}
   e.rot=angTo(e,v);e.tgt=v;e.home={x:e.x,z:e.z};e.bs='appear';e.bt=0;burst(e.x,1.5,e.z,0x301010,24,5);sfx('drain')}break}
 case 'appear':{const t=e.bt;e.hidden=false;e.fade=t<.5?(Math.sin(t*40)>0?1:.2)*Math.min(1,t/.5+.3):1;turnTo(e,a,2,dt);if(t>.5){e.fade=1;e.bs='wind';e.bt=0;e.quick=1}break}}}
function tsThrow(e,p){const hx=e.x+Math.sin(e.rot)*1.2,hz=e.z+Math.cos(e.rot)*1.2,lead=.35,tx=p.x+(p.mvx||0)*(p.H?p.H.speed:4)*lead,tz=p.z+(p.mvz||0)*(p.H?p.H.speed:4)*lead,dx=tx-hx,dz=tz-hz,l=Math.hypot(dx,dz)||1;
 G.hammer={x:hx,y:3.4,z:hz,dx:dx/l,dz:dz/l,d:0,max:Math.min(26,l+5),back:false,hit:new Set(),owner:e,y0:3.4};sfx('swing');sfx('axe')}
// anyone in his lair who stands still for 2.5 s gets the hammer from below: 25% of their health, and 1/8 of their bar for good (it grows back level by level)
function quakeTick(dt){if(!G.quake)return;const host=G.net!=='client',boss=G.enemies.find(e=>!e.dead&&e.type==='tspider');if(!boss){G.quake=false;G.quakes=[];return}
 if(host){for(const p of players){if(!p.alive||!inArena(p,4)){p.qa=null;continue}
   if(!p.qa||Math.hypot(p.x-p.qa.x,p.z-p.qa.z)>1.1){p.qa={x:p.x,z:p.z,t:0};continue}
   p.qa.t+=dt;if(p.qa.t>=2.5){const x=p.qa.x,z=p.qa.z;p.qa=null;G.quakes.push({x,z,t:0,hit:1});
    for(const q of players){if(!q.alive||q.flyT>0||Math.hypot(q.x-x,q.z-z)>1.6)continue;hurtPlayer(q,q.max*.25/G.dmgScale);scarPlayer(q);rumble(q,700,1);q.shake=Math.max(q.shake||0,.6);pmsg(q,'The hammer burst up under you! Your health bar shrinks. Keep moving!')}
    sfx('thud');sfx('gen')}}
  G.quakes=G.quakes.filter(k=>(k.t+=dt)<1.2);
  G.warns=players.filter(p=>p.alive&&p.qa&&p.qa.t>1).map(p=>({x:p.qa.x,z:p.qa.z,k:(p.qa.t-1)/1.5}))}
 for(const w of G.warns||[]){if(Math.random()<.5+w.k*.5)spark(w.x+rf(-.9,.9),.06,w.z+rf(-.9,.9),w.k>.6?0xff3010:0xff9030,.35)}
 quakeDraw()}
const QM=[];function quakeDraw(){const W=G.warns||[],Q=G.quakes||[];let i=0;
 for(const w of W){const m=qMesh(i++);m.visible=true;m.position.set(w.x,.04,w.z);m.scale.setScalar(.6+w.k*.8);m.material.opacity=.35+.5*w.k*(.6+.4*Math.sin(G.time*(12+w.k*20)));m.material.color.setHex(w.k>.6?0xff2a10:0xff8a20)}
 for(const k of Q){const m=qMesh(i++);m.visible=true;m.position.set(k.x,.05,k.z);m.scale.setScalar(1.6+k.t*2);m.material.opacity=Math.max(0,.9-k.t*.8);m.material.color.setHex(0xffc060);
  if(k.t<.35){const y=-1+k.t/.35*3.4;burst(k.x+rf(-.3,.3),Math.max(.1,y),k.z+rf(-.3,.3),0x8a7058,2,5)}if(!k.fx){k.fx=1;burst(k.x,.4,k.z,0x6a5040,26,7);burst(k.x,1.2,k.z,0xffb060,14,5);G.flash=Math.max(G.flash,.15)}}
 for(;i<QM.length;i++)QM[i].visible=false}
function qMesh(i){if(!QM[i]){const m=new THREE.Mesh(new THREE.RingGeometry(.15,1.1,6,1),new THREE.MeshBasicMaterial({color:0xff8a20,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-PI/2;scene.add(m);QM[i]=m}return QM[i]}
function scarPlayer(p){const g=growth(),cur=Math.max(.05,g-(p.scar||0));p.scar=(p.scar||0)+cur*.125;p.scarLv=G.level;p.max=Math.max(1,Math.round(p.H.hp*(g-p.scar)));p.hp=Math.min(p.hp,p.max)}
function tsWave(e){const dx=Math.sin(e.rot),dz=Math.cos(e.rot);(G.waves||(G.waves=[])).push({x:e.x+dx*2,z:e.z+dz*2,dx,dz,d:0,max:20,w:1.7,hit:new Set()})}
function tsOrb(e,p){const dx=-Math.sin(e.rot),dz=-Math.cos(e.rot),x=e.x+dx*2.1,z=e.z+dz*2.1,tx=p.x-x,tz=p.z-z,l=Math.hypot(tx,tz)||1,s=rf(-.08,.08),c=Math.cos(s),sn=Math.sin(s),vx=(tx/l*c-tz/l*sn)*11,vz=(tx/l*sn+tz/l*c)*11;
 (G.orbs||(G.orbs=[])).push({x,y:1.5,z,vx,vz,life:3});sfx('fireball')}
function tsLay(e,n,around){for(let k=0;k<n;k++){for(let t=0;t<20;t++){let x,z;if(around){const a=Math.random()*TAU,r=rf(5,11);x=e.home.x+Math.cos(a)*r;z=e.home.z+Math.sin(a)*r}else{const s=rf(-1.1,1.1),r=rf(3.2,6),bx=-Math.sin(e.rot+s),bz=-Math.cos(e.rot+s);x=e.x+bx*r;z=e.z+bz*r}
  if(blockedAt(x,z,.9))continue;const before=G.enemies.length;spawnEnemy('egg',x,z);const g=G.enemies[before];if(g){g.hp=g.max=30*enemyHpMul(G.level)/2.7;g.hatch=G.time+rf(14,18);burst(x,.6,z,0xd09040,10,3)}break}}sfx('lob')}
function eggAI(e,dt){if(e.dorm){if((e.chk=(e.chk||0)-dt)>0)return;e.chk=.3;const n=nearest(e);if(n&&n.d<7.5&&los(e.x,e.z,n.p.x,n.p.z)){e.dorm=0;e.hatch=G.time+rf(3,5.5)}return}
 if(G.time>=e.hatch){e.dead=true;tsRemain(e.x,e.z,'egg_hatched');burst(e.x,.8,e.z,0xd09040,16,4);sfx('kill');for(let k=0;k<3;k++){const a=Math.random()*TAU;spawnEnemy('spiderling',e.x+Math.cos(a)*.8,e.z+Math.sin(a)*.8)}}}
function tsRemain(x,z,kind){const R=G.remains||(G.remains=[]);if(R.length<40)R.push([Math.round(x*10),Math.round(z*10),kind==='egg_hatched'?1:2])}
function bossDown(e){G.hammer=null;G.exitLocked=false;if(G.exit&&G.exit.g)G.exit.g.visible=true;for(const o of G.enemies)if(!o.dead&&o!==e&&(o.type==='egg'||o.type==='spiderling')){o.dead=true;burst(o.x,1,o.z,EDEF[o.type].burst,6,4)}G.orbs=[];G.waves=[];G.flash=1;sfx('up');
 burst(e.x,2.2,e.z,0x803020,40,8);banner('The Troll Spider is dead!','The exit has opened in the middle of his lair',4);for(const q of humans())rumble(q,700,1)}
// shockwaves and orbs (the host decides who gets hit; everyone sees them)
function tsTick(dt){const host=G.net!=='client';quakeTick(dt);fireTick(dt);
 for(const w of G.waves||[]){if(w.dead)continue;if(host){w.d+=14*dt;if(w.d>w.max||blk(Math.floor((w.x+w.dx*w.d)/T),Math.floor((w.z+w.dz*w.d)/T)))w.dead=true}
  const fx=w.x+w.dx*w.d,fz=w.z+w.dz*w.d;for(let k=0;k<3;k++){const s=rf(-w.w,w.w);burst(fx-w.dz*s,.2,fz+w.dx*s,k?0x9a8060:0xffa040,2,2.5)}
  if(host)for(const p of players){if(!p.alive||w.hit.has(p))continue;const rx=p.x-w.x,rz=p.z-w.z,al=rx*w.dx+rz*w.dz,lat=Math.abs(rx*w.dz-rz*w.dx);if(lat<w.w+p.H.rad&&Math.abs(al-w.d)<1.3){w.hit.add(p);hurtPlayer(p,55);rumble(p,400,1);pmsg(p,'Shockwave! Dash sideways to dodge it')}}}
 if(host&&G.waves)G.waves=G.waves.filter(w=>!w.dead);
 for(const f of G.orbs||[]){if(f.dead)continue;if(host){f.life-=dt;f.x+=f.vx*dt;f.z+=f.vz*dt;if(f.life<=0||blk(Math.floor(f.x/T),Math.floor(f.z/T))){f.dead=true;burst(f.x,f.y,f.z,0xff4020,8,2.5);continue}
   for(const w of players)if(w.alive&&(w.hero==='wizard'||w.soulT>0)&&Math.hypot(f.x-w.x,f.z-w.z)<wizR(w)){f.dead=true;burst(f.x,f.y,f.z,0x9fd8ff,8,2)}
   if(!f.dead)for(const p of players)if(p.alive&&Math.hypot(f.x-p.x,f.z-p.z)<p.H.rad+.45){hurtPlayer(p,28);if(p.alive&&!(p.pfz>0)&&G.time>(p.pfzImm||0)){p.pfz=4;p.pfzImm=G.time+5.5;pmsg(p,'Frozen solid by his orb! 4 seconds');rumble(p,600,.9);burst(p.x,1.3,p.z,0xbfe8ff,18,3)}f.dead=true;burst(f.x,f.y,f.z,0xff4020,12,3);break}}
  if(Math.random()<.7)spark(f.x+rf(-.2,.2),f.y+rf(-.2,.2),f.z+rf(-.2,.2),Math.random()<.5?0xffffff:0xff5020,.35)}
 if(host&&G.orbs)G.orbs=G.orbs.filter(f=>!f.dead);
 const H=G.hammer;if(H&&host){const e=H.owner;if(!e||e.dead){G.hammer=null}else if(!H.back){const st=17*dt;H.x+=H.dx*st;H.z+=H.dz*st;H.d+=st;H.y=3.4-2*Math.min(1,H.d/Math.max(4,H.max-4));
   if(H.d>=H.max||blockedAt(H.x,H.z,.4)){H.back=true;H.hit.clear();if(blockedAt(H.x,H.z,.4)){burst(H.x,H.y,H.z,0x9a8a78,14,4);sfx('thud')}}}
  else{const hx=e.x+Math.sin(e.rot)*1.2,hz=e.z+Math.cos(e.rot)*1.2,dx=hx-H.x,dz=hz-H.z,l=Math.hypot(dx,dz);const st=Math.min(l,19*dt);H.x+=dx/(l||1)*st;H.z+=dz/(l||1)*st;H.y+=(3.4-H.y)*Math.min(1,dt*2);if(l<1.4){G.hammer=null;sfx('clang')}}
  if(G.hammer)for(const p of players){if(!p.alive||H.hit.has(p))continue;if(Math.hypot(p.x-H.x,p.z-H.z)<p.H.rad+1.1){H.hit.add(p);hurtPlayer(p,45);rumble(p,450,1);p.shake=Math.max(p.shake||0,.4);burst(p.x,1.4,p.z,0xc0a080,12,4);pmsg(p,'Hammer! Dash out of its path')}}}
 if(G.hammer&&Math.random()<.5)spark(G.hammer.x,G.hammer.y,G.hammer.z,0xffc890,.3)}
// drawing: the boss picks a picture from where you stand and what he is doing
function tsFrame(e,s){const st=e.bs||'idle',front=Math.abs(s)<=1,R=s>0;
 if(st==='wind'||st==='appear')return front?(Math.floor(G.time*6)%2?'raise2':'raise'):null;
 if(st==='slam')return front?(e.bt<.25?'slam':'slam2'):null;
 if(st==='orb'||st==='orbturn'||st==='lay')return Math.abs(s)>=4?'gback':Math.abs(s)===3?(R?'gbq_b':'gbq_a'):null;
 if(st==='roar'||st==='catch')return front?'roar':Math.abs(s)===2?(R?'roar_r':'roar_l'):'roar_back';
 if(st==='throwwind')return front?(Math.floor(G.time*6)%2?'raise2':'raise'):null;return null}
function tsDraw(){const cam=players[0]&&players[0].cam;if(!cam||!G.lg)return;cam.getWorldPosition(_v);
 const bs=G.enemies.filter(e=>!e.dead&&e.type==='tspider');
 if(!TS.mesh){TS.mesh=tsBill(5.4,4.9);scene.add(TS.mesh)}TS.mesh.visible=false;
 for(const e of bs){const N=G.net==='client'&&G.tsNet;if(N){e.bs=['idle','wind','slam','orbturn','orb','lay','roar','vanish','appear','throwwind','catch'][N[0]]||'idle';e.fade=N[2]/100;e.bt=N[3]/100}
  const ux=_v.x-e.x,uz=_v.z-e.z,l=Math.hypot(ux,uz)||1,fx=Math.sin(e.rot),fz=Math.cos(e.rot),dot=(fx*ux+fz*uz)/l,cr=(fx*uz-fz*ux)/l,s=Math.round(Math.atan2(cr,dot)/(PI/4));
  const idle={0:'front',1:'q_r','-1':'q_l',2:'side_r','-2':'side_l',3:'bq_r','-3':'bq_l',4:'back','-4':'back'}[s];
  tsSetTex(TS.mesh,tsFrame(e,s)||idle);const m=TS.mesh;m.visible=(e.fade===undefined?1:e.fade)>.02&&!e.hidden;m.position.set(e.x,0,e.z);m.material.uniforms.op.value=e.fade===undefined?1:e.fade;
  const fl=e.flash>0;m.material.uniforms.tint.value.setRGB(fl?1.5:.78,fl?.6:.72,fl?.55:.72);
  if((e.bs==='orb'||e.bs==='lay')&&Math.random()<.5)GL.orb.add(e.x-fx*2,1.4,e.z-fz*2,1,.25,.05);GL.orb.add(e.x+fx*.8,2.2,e.z+fz*.8,.35,.04,.02)}
 tsHammerDraw();
 // eggs
 const eggs=G.enemies.filter(e=>!e.dead&&e.type==='egg');while(TS.eggM.length<eggs.length){const m=tsBill(1.05,1.3);tsSetTex(m,'egg');scene.add(m);TS.eggM.push(m)}
 TS.eggM.forEach((m,i)=>{const e=eggs[i];m.visible=!!e;if(!e)return;const left=e.hatch?e.hatch-G.time:9,sh=left<5?Math.sin(G.time*(30-left*4))*.06*(5-left)/5:0;m.position.set(e.x+sh,0,e.z);const fl=e.flash>0;m.material.uniforms.tint.value.setRGB(fl?1.6:.85+(left<5?.3*(5-left)/5:0),fl?.7:.8,fl?.6:.75)});
 // shells left behind
 const R=(G.net==='client'?G.tsRem:G.remains)||[];while(TS.remM.length<R.length){const m=tsBill(1,1);scene.add(m);TS.remM.push(m)}
 TS.remM.forEach((m,i)=>{const r=R[i];m.visible=!!r&&!!G.lg;if(!r)return;const big=r[2]===2;tsSetTex(m,big?'egg_smashed':'egg_hatched');m.scale.set(big?2.1:1.05,big?1:1.3,1);m.position.set(r[0]/10,0,r[1]/10);m.material.uniforms.tint.value.setRGB(.75,.7,.68)});
 // orbs
 const O=G.net==='client'?(G.tsOrb||[]).map(o=>({x:o[0]/10,y:1.5,z:o[1]/10})):(G.orbs||[]).filter(f=>!f.dead);while(TS.orbM.length<O.length){const m=tsBill(.95,.95);tsSetTex(m,'orb');m.material.uniforms.tint.value.setRGB(1.4,1.1,1.05);scene.add(m);TS.orbM.push(m)}
 TS.orbM.forEach((m,i)=>{const o=O[i];m.visible=!!o;if(!o)return;m.position.set(o.x,o.y-.47,o.z);GL.orb.add(o.x,o.y,o.z,1,.3,.08)})}
function tsHammerDraw(){const H=G.net==='client'?(G.hmNet?{x:G.hmNet[0]/10,y:G.hmNet[1]/10,z:G.hmNet[2]/10,back:!!G.hmNet[3]}:null):G.hammer;
 if(!TS.ham&&!TS.hamLoading&&H){TS.hamLoading=1;fetch(V('fp/ts_hammer.txt')).then(r=>r.text()).then(t=>{const b=atob(t.trim()),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const geo=wmPart(u.buffer).hammer;
   const tx=texLoader.load('fp/ts_hammer.jpg');tx.encoding=THREE.sRGBEncoding;const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:tx,metalness:.45,roughness:.55,emissive:0x2a1a10}));m.position.x=1.7;
   const spin=new THREE.Group();spin.add(m);const g=new THREE.Group();g.add(spin);const l=new THREE.PointLight(0xffb070,.9,9,2);g.add(l);g.visible=false;scene.add(g);TS.ham={g,spin}}).catch(()=>{TS.hamLoading=0})}
 if(!TS.ham)return;const g=TS.ham.g;g.visible=!!H&&!!G.lg;if(!H)return;if(TS.ham.px!==undefined){const dx=H.x-TS.ham.px,dz=H.z-TS.ham.pz;if(dx*dx+dz*dz>1e-4)g.rotation.y=Math.atan2(dx,dz)-PI/2}TS.ham.px=H.x;TS.ham.pz=H.z;
 g.position.set(H.x,H.y,H.z);TS.ham.spin.rotation.z-=(H.back?-1:1)*.42}
function tsClear(){if(TS.ham)TS.ham.g.visible=false;for(const a of [TS.eggM,TS.remM,TS.orbM])for(const m of a)m.visible=false;if(TS.mesh)TS.mesh.visible=false}

// ---------- level 40: the Dark Unicorn's lava lair. A rigged 3D boss with her own animations (fp/unicorn.txt).
// She paws the ground and charges with her horn (a wall dazes her), rears up and stomps a ring of fire out across the floor,
// bucks anyone behind her, leaves burning hoofprints as she gallops, fires horn bolts, and when hurt makes lava erupt under you.
const UNIST=['sleep','idle','walk','paw','charge','daze','rear','buck','horn','gallop','roar','hit','erupt','tolava','bathe','lkick'];
const UNICLIP={sleep:'idle',idle:'idle',walk:'walk',paw:'paw',charge:'charge',daze:'idle',rear:'rear',buck:'buck',horn:'roar',gallop:'gallop',roar:'roar',hit:'hit',erupt:'rear',dead:'death',tolava:'gallop',bathe:'idle',lkick:'buck'};
const UNILOOP={idle:1,walk:1,gallop:1,charge:1};
const UNIH=4.4;   // her height in metres, horn tip included
function uniLoad(){if(UNI.state)return;UNI.state=1;fetch(V('fp/unicorn.txt')).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const D=skParse(b64buf(t));D.map=texLoader.load('fp/unicorn.jpg');D.map.encoding=THREE.sRGBEncoding;UNI.data=D;UNI.state=2;UNI.q1=new THREE.Quaternion();UNI.q2=new THREE.Quaternion()}).catch(()=>{UNI.state=0})}
function uniMake(){const D=UNI.data,m=D.m,mat=new THREE.MeshStandardMaterial({map:D.map,skinning:true,roughness:.75,metalness:.15,emissive:0xff5a20,emissiveMap:D.map,emissiveIntensity:.32,side:THREE.DoubleSide});
 const mesh=new THREE.SkinnedMesh(D.g,mat),bones=m.bones.map(b=>{const o=new THREE.Bone();o.name=b.n;o.position.set(b.t[0],b.t[1],b.t[2]);o.quaternion.set(b.q[0],b.q[1],b.q[2],b.q[3]);o.scale.set(b.s[0],b.s[1],b.s[2]);return o});
 m.bones.forEach((b,i)=>{if(b.p<0)mesh.add(bones[i]);else bones[b.p].add(bones[i])});
 const inv=[];for(let i=0;i<bones.length;i++)inv.push(new THREE.Matrix4().fromArray(m.ibm,i*16));mesh.bind(new THREE.Skeleton(bones,inv),new THREE.Matrix4());mesh.frustumCulled=false;
 const g=new THREE.Group();g.add(mesh);g.scale.setScalar(UNIH/D.h);const L=new THREE.PointLight(0xff6a30,1.6,18,2);L.position.set(0,.55*D.h,0);g.add(L);scene.add(g);
 UNI.mesh={g,mesh,mat,bones,clip:'idle',t:0,prev:null,pt:0,fade:0,pa:[0,0,0],pb:[0,0,0],head:bones.findIndex(b=>b.n==='Head_3')}}
// pose her from a state name and the time spent in it
function uniPose(st,bt,dt){const R=UNI.mesh,D=UNI.data,C=D.clips,fps=D.m.fps,cn=UNICLIP[st]||'idle';
 if(cn!==R.clip){R.prev=R.clip;R.pt=R.t;R.fade=1;R.clip=cn}R.fade=Math.max(0,R.fade-dt*6);
 const lp=!!UNILOOP[cn],A=C[cn];R.t=lp?(st==='charge'?G.time*1.25:st==='gallop'?G.time:G.time*.9):Math.min(bt,A.dur-.001);if(st==='daze')R.t=G.time*.5;
 const P=R.fade>0&&R.prev?C[R.prev]:null,q1=UNI.q1,q2=UNI.q2,bs=D.m.bones;
 for(let i=0;i<R.bones.length;i++){const b=bs[i];if(!skQ(A,fps,i,R.t,lp,q1))q1.set(b.q[0],b.q[1],b.q[2],b.q[3]);
  if(P){if(!skQ(P,fps,i,R.pt,!!UNILOOP[R.prev],q2))q2.set(b.q[0],b.q[1],b.q[2],b.q[3]);q1.slerp(q2,R.fade)}R.bones[i].quaternion.copy(q1)}
 const pa=skPel(A,fps,R.t,lp,R.pa);if(P){const pb=skPel(P,fps,R.pt,!!UNILOOP[R.prev],R.pb);for(let k=0;k<3;k++)pa[k]+=(pb[k]-pa[k])*R.fade}R.bones[0].position.set(pa[0],pa[1],pa[2])}
function uniOf(){return G.enemies.find(e=>!e.dead&&e.type==='unicorn')||null}
// where her horn tip is, in the world
function uniHorn(e){const fx=Math.sin(e.rot),fz=Math.cos(e.rot);return{x:e.x+fx*2.7,y:3.6,z:e.z+fz*2.7}}
function spawnUnicorn(){const n=Math.max(1,players.filter(p=>!p.ai).length),hp=1500*n,before=G.enemies.length,A=G.arena;spawnEnemy('unicorn',A.x,A.z);const e=G.enemies[before];if(!e)return;
 Object.assign(e,{hp,max:hp,rot:PI,bs:'sleep',bt:0,cd:3,home:{x:e.x,z:e.z},rage:0,fade:1,atk:0,daze:0,dmgWin:0,lastHp:hp,foals:0});G.boss=e;G.uh={ring:[],fire:[],er:[],bolt:[]}}
function uniSet(e,s){e.bs=s;e.bt=0;e.done=0}
function uniPush(p,dx,dz,dist){const l=Math.hypot(dx,dz)||1;for(let k=0;k<8;k++){const x=p.x+dx/l*dist/8,z=p.z+dz/l*dist/8;if(blockedAt(x,z,p.H.rad))break;p.x=x;p.z=z}}
// her long body: the closest point on her spine to (x,z)
function uniSeg(e,x,z){const fx=Math.sin(e.rot),fz=Math.cos(e.rot),t=clamp((x-e.x)*fx+(z-e.z)*fz,-1.9,2.3);return{x:e.x+fx*t,z:e.z+fz*t,t}}
function uniAI(e,dt){const H=G.uh||(G.uh={ring:[],fire:[],er:[],bolt:[]});
 if(!G.tsAwake){if(!players.some(q=>q.alive&&inArena(q,-2)))return;G.tsAwake=true;uniSet(e,'roar');sfx('drain');G.flash=Math.max(G.flash,.4);
  banner('The Dark Unicorn awakens!','Once a Valkyrie’s Pegasus · his wings torn away, a horn grown from the darkness',3.5);setTimeout(()=>{if(G.lava)banner('Dark Unicorn','Dodge his charge · Get out of his fire rings · Never stand behind him',3)},3600);for(const q of humans())if(q.hero==='valkyrie')pmsg(q,'Kaela knows him… her lost Pegasus, dragged into the darkness years ago');uniPortrait();for(const q of humans()){pmsg(q,'The Dark Unicorn wakes!');rumble(q,600,1)}}
 const p=tsTarget(e);e.bt+=dt;e.cd-=dt;if(e.daze>0)e.daze-=dt;const fx=Math.sin(e.rot),fz=Math.cos(e.rot),hpF=e.hp/e.max,fast=1+e.rage*.18;
 if(e.frz>0){e.frz-=dt;return}
 // a big hit makes her flinch; rage at a quarter of her health
 e.dmgWin=Math.max(0,e.dmgWin-dt*e.max*.01);if(e.hp<e.lastHp){e.dmgWin+=e.lastHp-e.hp;e.lastHp=e.hp}
 if((e.bs==='idle'||e.bs==='walk')&&e.dmgWin>e.max*.03){e.dmgWin=0;uniSet(e,'hit')}
 if(hpF<.5&&!e.foals){e.foals=1;uniSet(e,'roar');e.summon=1}
 if(hpF<.25&&e.rage<2){e.rage=2;uniSet(e,'roar');banner('His mane bursts into flame!','He runs faster and charges twice in a row',3);for(const q of humans())rumble(q,500,.8)}
 else if(hpF<.6&&e.rage<1)e.rage=1;
 // her body pushes heroes away; it burns to touch
 for(const q of players){if(!q.alive)continue;const s=uniSeg(e,q.x,q.z),dx=q.x-s.x,dz=q.z-s.z,dd=Math.hypot(dx,dz),m=1.15+q.H.rad;if(dd<m&&dd>1e-3){q.x=s.x+dx/dd*m;q.z=s.z+dz/dd*m;if((e.atk-=dt)<=0){e.atk=.9;hurtPlayer(q,22)}}}
 if(!p){if(e.bs!=='idle')uniSet(e,'idle');return}
 const d=Math.hypot(p.x-e.x,p.z-e.z),a=angTo(e,p);e.lavaCd=(e.lavaCd||0)-dt;
 // lava heals her (a lot while she bathes in it)
 if(lavaAt(e.x,e.z)&&e.hp<e.max){const r=e.bs==='bathe'||e.bs==='lkick'?.03:.008;e.hp=Math.min(e.max,e.hp+e.max*r*dt);e.lastHp=e.hp;if(Math.random()<dt*8)burst(e.x+rf(-1.5,1.5),.3,e.z+rf(-1.5,1.5),Math.random()<.5?0xffb040:0xff6010,3,3)}
 const behind=players.find(q=>q.alive&&Math.hypot(q.x-e.x,q.z-e.z)<6.5&&Math.abs(Math.atan2(Math.sin(angTo(e,q)-e.rot),Math.cos(angTo(e,q)-e.rot)))>2.3);
 switch(e.bs){
 case 'sleep':uniSet(e,'idle');break;
 case 'idle':case 'walk':{const off=turnTo(e,a,1.5*fast,dt);
  if(d>11&&off<1){e.bs='walk';const sp=3.6*fast;e.x+=fx*sp*dt;e.z+=fz*sp*dt;collide(e,1.6)}else e.bs='idle';
  if(e.cd<=0){const r=Math.random(),pool=hpF<.75&&e.lavaCd<=0?uniNearLava(e):null;
   if(pool){uniSet(e,'tolava');e.goal=pool;e.lavaCd=16}
   else if(behind){uniSet(e,'buck');e.kickHit=new Set()}
   else if(d>7&&r<.38){uniSet(e,'paw');e.charges=e.rage>=2?2:1}
   else if(d<16&&r<.62)uniSet(e,hpF<.5&&Math.random()<.5?'erupt':'rear');
   else if(hpF<.8&&r<.82)uniSet(e,'horn');
   else{uniSet(e,'gallop');const t=Math.random()*TAU,rr=rf(.3,.7)*G.arena.r;e.goal={x:G.arena.x+Math.cos(t)*rr,z:G.arena.z+Math.sin(t)*rr}}}break}
 // she paws the ground (your warning), then charges in a straight line
 case 'paw':turnTo(e,a,2.2*fast,dt);if(e.bt>(e.charges===1&&e.second?.7:1.6)/fast){uniSet(e,'charge');e.cdir=e.rot;e.hitSet=new Set();e.print=0;sfx('thud')}break;
 case 'charge':{const sp=17*fast;turnTo(e,a,.5,dt);const nx=e.x+Math.sin(e.rot)*sp*dt,nz=e.z+Math.cos(e.rot)*sp*dt;
  if(blockedAt(nx+Math.sin(e.rot)*2.2,nz+Math.cos(e.rot)*2.2,1.2)){uniSet(e,'daze');e.daze=2.6;G.flash=Math.max(G.flash,.3);sfx('slam');sfx('thud');burst(e.x+Math.sin(e.rot)*2.6,1.6,e.z+Math.cos(e.rot)*2.6,0x9a8070,30,7);for(const q of humans()){q.shake=Math.max(q.shake||0,.5);rumble(q,500,1)}
   for(const q of humans())if(G.time-(q.dzMsg||-99)>20){q.dzMsg=G.time;pmsg(q,'He hit the wall and is dazed! Hit him now: double damage')}break}
  e.x=nx;e.z=nz;if((e.print-=dt)<=0){e.print=.16;if(H.fire.length<40)H.fire.push({x:e.x-Math.sin(e.rot)*1.6+rf(-.4,.4),z:e.z-Math.cos(e.rot)*1.6+rf(-.4,.4),t:4.5})}
  const hx=e.x+Math.sin(e.rot)*2.4,hz=e.z+Math.cos(e.rot)*2.4;
  for(const q of players){if(!q.alive||e.hitSet.has(q))continue;const s=uniSeg(e,q.x,q.z);if(Math.hypot(q.x-s.x,q.z-s.z)<1.6+q.H.rad||Math.hypot(q.x-hx,q.z-hz)<1.4+q.H.rad){e.hitSet.add(q);hurtPlayer(q,75);rumble(q,500,1);q.shake=Math.max(q.shake||0,.5);const side=Math.sign((q.x-e.x)*Math.cos(e.rot)-(q.z-e.z)*Math.sin(e.rot))||1;uniPush(q,Math.sin(e.rot)*2+Math.cos(e.rot)*side*3,Math.cos(e.rot)*2-Math.sin(e.rot)*side*3,4.5);burst(q.x,1.3,q.z,0xff6020,14,4);pmsg(q,'Gored by his horn! Dash sideways when he paws the ground')}}
  if(e.bt>2.6){if(e.charges>1){e.charges--;e.second=1;uniSet(e,'paw');e.charges=1;e.second=1}else{e.second=0;uniSet(e,'idle');e.cd=rf(1,1.8)/fast}}break}
 case 'daze':if(e.bt>2.6){uniSet(e,'roar');e.cd=.5}break;
 // rear up and slam both front hooves down: a ring of fire rolls out across the floor
 case 'rear':case 'erupt':turnTo(e,a,e.bt<.6?2.4:0,dt);if(e.bt>1.6&&!e.done){e.done=1;H.ring.push({x:e.x+fx*1.8,z:e.z+fz*1.8,r:1.2,max:e.bs==='erupt'?11:17,hit:new Set()});sfx('slam');sfx('gen');G.flash=Math.max(G.flash,.25);
   for(const q of humans()){if(Math.hypot(q.x-e.x,q.z-e.z)<24){q.shake=Math.max(q.shake||0,.45);rumble(q,450,1)}}
   if(e.bs==='erupt'){const al=players.filter(q=>q.alive&&inArena(q,6));for(const q of al)for(let k=0;k<2;k++)H.er.push({x:q.x+(k?rf(-2.5,2.5):0),z:q.z+(k?rf(-2.5,2.5):0),t:-(.15+k*.5)});pmsg(p,'The ground glows under you: move!')}}
  if(e.bt>2.2){uniSet(e,'idle');e.cd=rf(1,1.8)/fast}break;
 // anyone behind her gets both back hooves
 case 'buck':if(e.bt>.42&&e.bt<.72)for(const q of players){if(!q.alive||e.kickHit.has(q))continue;const dq=Math.hypot(q.x-e.x,q.z-e.z),da=Math.abs(Math.atan2(Math.sin(angTo(e,q)-e.rot),Math.cos(angTo(e,q)-e.rot)));if(dq<6.8&&da>2.0){e.kickHit.add(q);hurtPlayer(q,85);rumble(q,600,1);q.shake=Math.max(q.shake||0,.6);uniPush(q,q.x-e.x,q.z-e.z,6);burst(q.x,1.2,q.z,0xffa040,16,5);sfx('slam');pmsg(q,'Kicked! Never stand behind him')}}
  if((e.bt>1.25&&e.done<1)||(e.bt>1.47&&e.done<2)){e.done++;sfx('thud');for(const q of players)if(q.alive&&Math.hypot(q.x-(e.x-fx*2),q.z-(e.z-fz*2))<3.4){hurtPlayer(q,35);rumble(q,300,.8)}burst(e.x-fx*2,.3,e.z-fz*2,0xff7030,14,4)}
  if(e.bt>1.7){uniSet(e,'idle');e.cd=rf(.8,1.4)/fast}break;
 // horn bolts: three volleys of three
 case 'horn':turnTo(e,a,2,dt);{const v=e.bt>.55?(e.bt>.85?(e.bt>1.15?3:2):1):0;while((e.done||0)<v){e.done=(e.done||0)+1;const h=uniHorn(e);for(const s of [-.16,0,.16]){const tx=p.x-h.x,tz=p.z-h.z,l=Math.hypot(tx,tz)||1,c=Math.cos(s),sn=Math.sin(s);H.bolt.push({x:h.x,y:h.y,z:h.z,vx:(tx/l*c-tz/l*sn)*13,vz:(tx/l*sn+tz/l*c)*13,vy:(1.3-h.y)/Math.max(.4,l/13),life:3})}sfx('fireball')}}
  if(e.bt>1.5){uniSet(e,'idle');e.cd=rf(1,1.6)/fast}break;
 // gallop to another spot, leaving burning hoofprints
 case 'gallop':{const g=e.goal||e.home,ga=Math.atan2(g.x-e.x,g.z-e.z);turnTo(e,ga,3,dt);const sp=11*fast;e.x+=Math.sin(e.rot)*sp*dt;e.z+=Math.cos(e.rot)*sp*dt;collide(e,1.6);
  if((e.print=(e.print||0)-dt)<=0){e.print=.22;if(H.fire.length<40)H.fire.push({x:e.x-Math.sin(e.rot)*1.6,z:e.z-Math.cos(e.rot)*1.6,t:4})}
  if(Math.hypot(g.x-e.x,g.z-e.z)<3||e.bt>4){uniSet(e,'idle');e.cd=rf(.5,1)/fast}break}
 case 'roar':if(e.summon&&e.bt>.7){e.summon=0;for(let k=0;k<3;k++){const t=Math.random()*TAU,x=e.x+Math.cos(t)*7,z=e.z+Math.sin(t)*7;if(!blockedAt(x,z,1))lavamSpawn(0,x,z,1.6)}banner('Lava monsters rise to his call!','Each one splits in two when it breaks',2.5)}
  if(e.bt>1.5){uniSet(e,'idle');e.cd=rf(.6,1.2)}break;
 case 'hit':if(e.bt>.5){uniSet(e,'idle')}break;
 // gallop to the nearest open lava
 case 'tolava':{const g=e.goal,ga=Math.atan2(g.x-e.x,g.z-e.z);turnTo(e,ga,3.5,dt);const sp=12*fast;e.x+=Math.sin(e.rot)*sp*dt;e.z+=Math.cos(e.rot)*sp*dt;collide(e,1.6);
  if((e.print=(e.print||0)-dt)<=0){e.print=.22;if(H.fire.length<40)H.fire.push({x:e.x-Math.sin(e.rot)*1.6,z:e.z-Math.cos(e.rot)*1.6,t:4})}
  if(lavaAt(e.x,e.z)||Math.hypot(g.x-e.x,g.z-e.z)<1.2){uniSet(e,'bathe');e.bathT=0;if(!G.uniBathMsg){G.uniBathMsg=1;banner('He heals in the lava!','Shoot the cracked ceiling above his pool to bury it',3)}}else if(e.bt>5){uniSet(e,'idle');e.cd=.5}break}
 // standing in lava: heal, and turn her back to you to kick lava
 case 'bathe':e.bathT=(e.bathT||0)+dt;turnTo(e,a+PI,2.2,dt);if(!lavaAt(e.x,e.z)||hpF>.97||e.bathT>10){uniSet(e,'idle');e.cd=.4;break}if(e.bt>1.1){e.bathT+=0;uniSet(e,'lkick')}break;
 case 'lkick':if(e.bt>.45&&!e.done){e.done=1;uniLavaKick(e,p)}if(e.bt>1.7){const bt=e.bathT;uniSet(e,lavaAt(e.x,e.z)?'bathe':'idle');e.bathT=bt+1.7}break}}
// her fire: rings, burning hoofprints, eruptions and horn bolts. The host decides who gets hurt; everyone sees them.
function uniTick(dt){const H=G.uh;if(!H)return;const host=G.net!=='client';
 if(host){
  for(const r of H.ring){r.r+=11*dt;if(r.r>r.max)r.dead=1;for(const q of players){if(!q.alive||r.hit.has(q))continue;const dq=Math.hypot(q.x-r.x,q.z-r.z);if(Math.abs(dq-r.r)<.75+q.H.rad){r.hit.add(q);hurtPlayer(q,60);rumble(q,400,1);burst(q.x,.8,q.z,0xff6020,12,4);pmsg(q,'Fire ring! Dash through it or stay far away')}}}
  for(const f of H.fire){f.t-=dt;for(const q of players)if(q.alive&&Math.hypot(q.x-f.x,q.z-f.z)<1.1){if(G.time-(q.burnT||-9)>.35){q.burnT=G.time;hurtPlayer(q,8)}}}
  for(const k of H.er){k.t+=dt;if(k.t>=1.1&&!k.hit){k.hit=1;sfx('gen');for(const q of players)if(q.alive&&Math.hypot(q.x-k.x,q.z-k.z)<1.8){hurtPlayer(q,70);rumble(q,500,1);q.shake=Math.max(q.shake||0,.5)}}}
  for(const b of H.bolt){b.life-=dt;b.x+=b.vx*dt;b.z+=b.vz*dt;b.y=Math.max(1.1,b.y+b.vy*dt);if(b.life<=0||blk(Math.floor(b.x/T),Math.floor(b.z/T))){b.dead=1;burst(b.x,b.y,b.z,0xff5020,8,2.5);continue}
   for(const w of players)if(w.alive&&(w.hero==='wizard'||w.soulT>0)&&Math.hypot(b.x-w.x,b.z-w.z)<wizR(w)){b.dead=1;burst(b.x,b.y,b.z,0x9fd8ff,8,2)}
   if(!b.dead)for(const q of players)if(q.alive&&Math.hypot(b.x-q.x,b.z-q.z)<q.H.rad+.5){hurtPlayer(q,38);b.dead=1;burst(b.x,b.y,b.z,0xff5020,12,3);break}}
  uniGlobTick(dt);H.ring=H.ring.filter(r=>!r.dead);H.fire=H.fire.filter(f=>f.t>0);H.er=H.er.filter(k=>k.t<1.8);H.bolt=H.bolt.filter(b=>!b.dead)}
 // lava burns whoever steps in it (the Valkyrie flies over it)
 if(G.lavaM)for(const q of players){if(!q.alive||(G.net==='client'&&!q.local)||q.flyT>0)continue;if(lavaAt(q.x,q.z)){if(G.time-(q.lavaT||-9)>.3){q.lavaT=G.time;if(host)hurtPlayer(q,10);burst(q.x,.4,q.z,0xff6010,5,2.5)}if(q.local&&!q.ai&&G.time-(q.lavaMsg||-99)>15){q.lavaMsg=G.time;pmsg(q,'Lava! Get out, it burns')}}}}
function lavaAt(x,z){const m=G.lavaM;if(!m)return false;const i=Math.floor(x/T),j=Math.floor(z/T);return i>=0&&j>=0&&i<G.W&&j<G.H&&m[j*G.W+i]===1}
function uniDraw(dt){if(!G.lg||!G.lava){if(UNI.mesh)UNI.mesh.g.visible=false;return}
 const net=G.net==='client';let e=net?null:uniOf();
 if(net&&!(G.tsNet&&G.tsNet.length>6)&&UNI.netE){const o=UNI.netE;UNI.corpse={x:o.x,z:o.z,rot:o.rot,t:0};UNI.netE=null}
 if(net&&G.tsNet&&G.tsNet.length>6){const N=G.tsNet;e=UNI.netE||(UNI.netE={});e.bs=UNIST[N[0]]||'idle';e.bt=N[3]/100;e.x=N[4]/10;e.z=N[5]/10;e.rot=N[6]/100;e.daze=e.bs==='daze'?1:0}
 const C=UNI.corpse;uniLoad();if(UNI.state!==2)return;if(!UNI.mesh)uniMake();const R=UNI.mesh;
 if(!e&&!C){R.g.visible=false;}else{R.g.visible=true;
  if(e){if(R.asc){R.asc=0;R.mat.transparent=false;R.mat.opacity=1;R.mat.depthWrite=true;R.mat.emissive.setHex(0xff5a20);R.mat.needsUpdate=true}uniPose(e.bs,e.bt,dt);R.g.position.set(e.x,0,e.z);R.g.rotation.y=e.rot;const fl=e.flash>0;R.mat.emissiveIntensity=fl?.9:e.rage>=2||(net&&G.tsNet[1]<250)?.55+Math.sin(G.time*8)*.12:.32}
  else uniAscend(C,R,dt)}
 if(!C&&UNI.beam)UNI.beam.visible=false;
 if(e&&R.g.visible)uniFire(e,R);
 if(e){const fx=Math.sin(e.rot),fz=Math.cos(e.rot);GL.halo.add(e.x+fx*2.2,3.3,e.z+fz*2.2,.5,.12,.04);if(Math.random()<.5)spark(e.x+rf(-1.5,1.5),rf(2.6,3.6),e.z+rf(-1.5,1.5),Math.random()<.5?0xff6020:0xffb040,.5);
  if(e.daze>0||e.bs==='daze'){const h=uniHorn(e);for(let k=0;k<3;k++){const t=G.time*4+k*TAU/3;GL.spark.add(e.x+fx*1.8+Math.cos(t)*.8,3.9,e.z+fz*1.8+Math.sin(t)*.8,1,1,.5)}}
  if(e.bs==='horn'||(e.bs==='paw'&&Math.random()<.4)){const h=uniHorn(e);GL.orb.add(h.x,h.y,h.z,1,.3,.05)}}
 // hazards
 const H=net?(G.uniNet||null):G.uh;let ri=0;
 if(H){for(const r of H.ring||[]){const m=uniRing(ri++);m.visible=true;m.position.set(r.x,.06,r.z);m.scale.setScalar(r.r);m.material.opacity=.85*(1-r.r/(r.max||17))+.15;for(let k=0;k<4;k++){const t=Math.random()*TAU;burst(r.x+Math.cos(t)*r.r,.3,r.z+Math.sin(t)*r.r,Math.random()<.5?0xff5010:0xffa040,1,2)}}
  for(const f of H.fire||[]){const s=Math.min(1,(f.t||1));GL.flame.add(f.x+rf(-.15,.15),.35,f.z+rf(-.15,.15),s,.55*s,.2*s);if(Math.random()<.15)spark(f.x+rf(-.5,.5),.4,f.z+rf(-.5,.5),0xff7020,.5)}
  for(const k of H.er||[]){if(k.t<1.1){const m=uniRing(ri++),w=Math.max(0,k.t)/1.1;m.visible=k.t>=0;m.position.set(k.x,.05,k.z);m.scale.setScalar(.6+w*1.2);m.material.opacity=.3+.6*w*(.6+.4*Math.sin(G.time*(12+w*20)))}
   else{if(!k.fx){k.fx=1;burst(k.x,.5,k.z,0xff5010,30,8);burst(k.x,2,k.z,0xffb040,16,6);G.flash=Math.max(G.flash,.12)}GL.flame.add(k.x,1+(k.t-1.1)*4,k.z,1,.5,.15)}}
  for(const g of H.glob||[]){GL.orb.add(g.x,g.y,g.z,1,.4,.05);if(Math.random()<.5)spark(g.x,g.y,g.z,0xff6010,.4)}
  for(const b of H.bolt||[]){GL.orb.add(b.x,b.y||1.5,b.z,1,.35,.08);if(Math.random()<.6)spark(b.x,b.y||1.5,b.z,0xff7030,.3)}}
 for(;ri<UNI.ringM.length;ri++)UNI.ringM[ri].visible=false;
 lavaDrawTick(dt)}
const _uv=new THREE.Vector3(),_uv2=new THREE.Vector3();
function uniFire(e,R){const B=R.bones,t=G.time,fx=Math.sin(e.rot),fz=Math.cos(e.rot);if(!R.mane)R.mane=['Head_0','Head_1','Head_2'].map(n=>B.findIndex(b=>b.name===n)).filter(i=>i>=0);
 // mane: flames streaming up off the neck
 for(const i of R.mane){B[i].getWorldPosition(_uv);for(let k=0;k<2;k++)GL.flame.add(_uv.x-fx*rf(.1,.6)+rf(-.15,.15),_uv.y+rf(.2,.7),_uv.z-fz*rf(.1,.6)+rf(-.15,.15),1,.45+Math.random()*.2,.12);if(Math.random()<.35)spark(_uv.x+rf(-.3,.3),_uv.y+.5,_uv.z+rf(-.3,.3),Math.random()<.5?0xff7020:0xffc050,.7)}
 // nostrils: puffs of smoke and embers with every snort, harder when she paws or screams
 if(R.head<0)return;B[R.head].getWorldPosition(_uv);const hot=e.bs==='paw'||e.bs==='roar'||e.bs==='horn'||e.bs==='charge',per=hot?.35:1.3,ph=(t+(e.ph||0))%per;
 if(ph<.22){const n=hot?4:2;for(let k=0;k<n;k++){const d=rf(.5,1),px=_uv.x+fx*(.75+d*.6),pz=_uv.z+fz*(.75+d*.6),py=_uv.y-.35;
   G.parts.length<1300&&G.parts.push({x:px+rf(-.1,.1),y:py,z:pz+rf(-.1,.1),vx:fx*rf(1.5,3.5),vy:rf(-.3,.4),vz:fz*rf(1.5,3.5),life:rf(.3,.6),c:Math.random()<.5?0xff6a20:0x3a2a24,g:true,ng:true});GL.flame.add(px,py,pz,.9,.4,.1)}}}
function uniRing(i){if(!UNI.ringM[i]){const m=new THREE.Mesh(new THREE.RingGeometry(.86,1,48,1),new THREE.MeshBasicMaterial({color:0xff6a20,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-PI/2;scene.add(m);UNI.ringM[i]=m}return UNI.ringM[i]}
function uniPortrait(){let im=document.getElementById('uniPic');if(!im){im=document.createElement('img');im.id='uniPic';im.src=V('sprites/unicorn_boss.jpg');im.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%) scale(.9);max-height:62vh;max-width:80vw;border-radius:14px;box-shadow:0 0 60px #f40;opacity:0;transition:opacity .6s,transform 3.5s;pointer-events:none;z-index:40';document.body.appendChild(im)}
 requestAnimationFrame(()=>{im.style.opacity=1;im.style.transform='translate(-50%,-50%) scale(1)'});setTimeout(()=>{im.style.opacity=0},2600)}
// the Dark Unicorn's end: she buckles, glows brighter and brighter white, bursts into shining dust and rises up a beam of light to the heavens
function uniAscend(C,R,dt){const t0=C.t;C.t+=dt;const t=C.t,M=R.mat,cl=(v)=>Math.max(0,Math.min(1,v));
 if(!R.asc){R.asc=1;M.transparent=true;M.depthWrite=true;M.needsUpdate=true}
 uniPose('dead',Math.min(t,.9),dt);R.g.rotation.y=C.rot;R.g.position.set(C.x,Math.max(0,t-1.1)*Math.max(0,t-1.1)*.9,C.z);
 const w=cl(t/1.1);M.emissive.setRGB(1,.35+.65*w,.13+.87*w);M.emissiveIntensity=.32+2.6*w;M.opacity=1-cl((t-1.1)/1.4);if(M.opacity<.5&&M.depthWrite){M.depthWrite=false;M.needsUpdate=true}
 R.g.visible=t<2.6;
 if(t0<1.1&&t>=1.1){burst(C.x,2.2,C.z,0xffffff,60,7);burst(C.x,2.4,C.z,0xfff0c0,30,4);G.flash=Math.max(G.flash,.8);sfx('ascend')}
 // shining dust: a few sparkles while she glows, a flood as she comes apart, then a trickle rising up the beam
 const rate=t<1.1?40*w:t<2.6?420:t<6?60*(1-(t-2.6)/3.4):0,B=R.bones;let n=rate*dt;n=Math.floor(n)+(Math.random()<n%1?1:0);
 for(let k=0;k<n&&G.parts.length<1300;k++){let x=C.x+rf(-1.2,1.2),y=rf(.5,3.5),z=C.z+rf(-1.2,1.2);
  if(t<2.6&&B&&B.length){B[Math.floor(Math.random()*B.length)].getWorldPosition(_uv);x=_uv.x+rf(-.25,.25);y=_uv.y+rf(-.25,.25);z=_uv.z+rf(-.25,.25)}
  const r=Math.random();G.parts.push({x,y,z,vx:rf(-.4,.4),vy:rf(1.2,3.8),vz:rf(-.4,.4),life:rf(1.4,3),c:r<.55?0xffffff:r<.8?0xfff2c8:0xd8e6ff,g:true,ng:true})}
 // the beam of light
 if(!UNI.beam){const g=new THREE.CylinderGeometry(1.3,1.6,40,24,1,true);g.translate(0,20,0);UNI.beam=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xfff6e0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));scene.add(UNI.beam)}
 const bm=UNI.beam,bo=cl((t-.8)/.6)*(1-cl((t-4)/2.5));bm.visible=bo>0;bm.position.set(C.x,0,C.z);bm.material.opacity=.38*bo;bm.scale.set(.8+.3*Math.sin(G.time*3),1,.8+.3*Math.sin(G.time*3));
 if(bo>0)GL.halo.add(C.x,2.4+Math.max(0,t-1.1)*1.5,C.z,bo,bo,.9*bo)}
function uniDown(e){G.exitLocked=false;if(G.exit&&G.exit.g)G.exit.g.visible=true;G.uh={ring:[],fire:[],er:[],bolt:[]};G.flash=1;sfx('up');UNI.corpse={x:e.x,z:e.z,rot:e.rot,t:0};
 burst(e.x,2.2,e.z,0xfff0d0,24,5);banner('The Dark Unicorn is free at last','The exit has opened in the middle of his lair',4);for(const q of humans())if(q.hero==='valkyrie')pmsg(q,'Rest now, old friend. Kaela has set her Pegasus free');for(const q of humans())rumble(q,700,1)}
// ---------- the lava lair's look: lava rooms and a lava moat with bridges, glowing cracks, embers, red light
let LAVATEX=null;
// the lava floor: molten orange with black crust and cracks, like the lava monsters' skin. Mapped in world space so it flows across cells.
const LAVAU={value:0};
function lavaMat(){if(!LAVATEX){LAVATEX=texLoader.load(V('sprites/lava_floor.jpg'));LAVATEX.wrapS=LAVATEX.wrapT=THREE.RepeatWrapping;LAVATEX.encoding=THREE.sRGBEncoding}
 const m=new THREE.MeshBasicMaterial({map:LAVATEX,color:0xffffff,fog:true});m.onBeforeCompile=sh=>{sh.uniforms.uT=LAVAU;sh.vertexShader='uniform float uT;\n'+sh.vertexShader.replace('#include <uv_vertex>',`#ifdef USE_UV
 #ifdef USE_INSTANCING
 vec4 wq=modelMatrix*instanceMatrix*vec4(position,1.);
 #else
 vec4 wq=modelMatrix*vec4(position,1.);
 #endif
 vUv=wq.xz/9.+vec2(uT*.012,uT*.007)+.03*vec2(sin(wq.z*.4+uT*.6),cos(wq.x*.4+uT*.5));
 #endif`)};return m}
function lavaDress(lg,L){const W=L.W,H=L.H,m=L.lava;G.lavaM=m;const cells=[];for(let k=0;k<W*H;k++)if(m[k])cells.push(k);
 const mat=lavaMat(),geo=new THREE.PlaneGeometry(T,T);geo.rotateX(-PI/2);
 const im=new THREE.InstancedMesh(geo,mat,Math.max(1,cells.length)),mm=new THREE.Matrix4();cells.forEach((k,n)=>{mm.makeTranslation((k%W)*T+T/2,.07,Math.floor(k/W)*T+T/2);im.setMatrixAt(n,mm)});im.count=cells.length;lg.add(im);
 G.lavaIM=im;G.lavaIdx=new Map(cells.map((k,n)=>[k,n]));G.lavaMat=mat;lcrBuild(lg,L);
 // one big red light over her cave (lights are costly on phones and headsets)
 {const l=new THREE.PointLight(0xff5a1a,2.2,60,1.3);l.position.set(G.arena.x,3,G.arena.z);lg.add(l)}
 // basalt spikes along the walls
 const g=L.g,rock=new THREE.MeshStandardMaterial({color:0x1c1614,roughness:1,emissive:0x220600}),q=new THREE.Quaternion(),near=[];
 for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const k=j*W+i;if(g[k]!==0||m[k])continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>g[(j+b)*W+i+a]===1)&&Math.random()<.35)near.push([i,j])}
 const sp=new THREE.InstancedMesh(new THREE.ConeGeometry(.45,1,6).translate(0,.5,0),rock,Math.max(1,near.length));near.forEach((c,n)=>{const s=rf(.4,.9);mm.compose(new THREE.Vector3(c[0]*T+rf(.5,T-.5),0,c[1]*T+rf(.5,T-.5)),q,new THREE.Vector3(s,rf(.6,2),s));sp.setMatrixAt(n,mm)});sp.count=near.length;lg.add(sp);
 G.lavaCells=cells}
function lavaDrawTick(dt){if(!G.lavaM)return;const t=G.time;LAVAU.value=t;if(G.lavaMat)G.lavaMat.color.setScalar(.92+.08*Math.sin(t*1.7))
 const me=players.find(q=>q.local&&q.alive)||players[0],C=G.lavaCells;if(!C||!C.length||!me)return;
 for(let n=0;n<3;n++){const k=C[Math.floor(Math.random()*C.length)],x=(k%G.W)*T+rf(0,T),z=Math.floor(k/G.W)*T+rf(0,T);if(Math.hypot(x-me.x,z-me.z)<30&&Math.random()<dt*25)spark(x,.3+Math.random()*.5,z,Math.random()<.5?0xffa030:0xff5010,1.1)}
 const near=inArena(me,6);scene.fog.density+=((near?.035:.05)-scene.fog.density)*Math.min(1,dt*1.5)}
function lavaCritters(L,cells){const R=Math.random,pick=a=>a[Math.floor(R()*a.length)],far=cells.filter(c=>Math.hypot(c[0]-L.start.cx,c[1]-L.start.cy)>9&&!L.lava[c[1]*L.W+c[0]]);if(!far.length)return;
 const at=c=>[c[0]*T+T/2+(R()-.5)*2.4,c[1]*T+T/2+(R()-.5)*2.4];
 for(let k=0;k<8;k++){const p=at(pick(far));if(!blockedAt(p[0],p[1],1))lavamSpawn(0,p[0],p[1],0)}
 for(const [t,n] of [['demon',6],['gremlin',8],['lobber',5],['sorcerer',4],['grunt',10]])for(let k=0;k<n;k++){const p=at(pick(far));if(!blockedAt(p[0],p[1],.5))spawnEnemy(t,p[0],p[1])}}
// ---------- lava monsters (level 40): they rise out of the lava and slide slowly after you.
// Big ones take 10-20 hits, then split into two; those take 5-10, split again; then 3-5; the smallest die in one hit.
function lavamSpawn(sz,x,z,rise){const before=G.enemies.length;spawnEnemy('lava'+sz,x,z);const e=G.enemies[before];if(!e)return null;const h=LAVAM.HITS[sz];
 e.hp=e.max=h[0]+Math.floor(Math.random()*(h[1]-h[0]+1));e.pass=false;e.rise=rise||0;e.riseMax=rise||0;if(rise){e.hidden=true;burst(x,.4,z,0xff6010,18,4);lavamNear(x,z,'lavarise')}return e}
function lavamNear(x,z,n){const me=players.find(q=>q.local&&q.alive);if(me&&Math.hypot(me.x-x,me.z-z)<26)sfx(n)}
// while rising it can't move or be hit; then it slides (true when the normal AI should be skipped)
function lavamTick(e,dt){if(e.rise>0){e.rise-=dt;e.hidden=e.rise>e.riseMax*.45;if(Math.random()<dt*20)burst(e.x+rf(-.6,.6),.3,e.z+rf(-.6,.6),Math.random()<.5?0xff7020:0xffb040,2,2.5);if(e.rise<=0)e.hidden=false;return true}
 if(EDEF[e.type].lavam===3&&!(e.stun>0)&&lavamHome(e,dt))return true;
 if(e.moving>.3&&Math.random()<dt*.5)lavamNear(e.x,e.z,'lavablub');return false}
function lavamSplit(e,sz){if(sz>=3){lavamNear(e.x,e.z,'lavadie');burst(e.x,.4,e.z,0x403030,8,2);return}lavamNear(e.x,e.z,'lavasplit');burst(e.x,LAVAM.H[sz]*.5,e.z,0xff5010,22,5);
 const a=e.rot+PI/2,d=LAVAM.H[sz]*.32;for(const s of [-1,1]){let x=e.x+Math.sin(a)*d*s,z=e.z+Math.cos(a)*d*s;if(blockedAt(x,z,.3)){x=e.x;z=e.z}const c=lavamSpawn(sz+1,x,z,0);if(c){c.rot=e.rot;c.kx=Math.sin(a)*s*3;c.kz=Math.cos(a)*s*3;c.stun=.35}}}
// now and then a big one rises out of the lava near a hero
function lavamRiseTick(dt){if(G.net==='client'||!G.lavaCells||!G.lavaCells.length)return;G.lavaRise=(G.lavaRise===undefined?6:G.lavaRise)-dt;if(G.lavaRise>0)return;G.lavaRise=rf(8,13);
 const hs=players.filter(q=>q.alive&&!q.ai);if(!hs.length)return;const big=G.enemies.filter(e=>!e.dead&&e.type==='lava0').length;if(big>=4+hs.length*2||G.enemies.length>=G.cap)return;
 const h=hs[Math.floor(Math.random()*hs.length)],C=G.lavaCells,W=G.W;for(let t=0;t<25;t++){const k=C[Math.floor(Math.random()*C.length)],x=(k%W)*T+T/2,z=Math.floor(k/W)*T+T/2,d=Math.hypot(x-h.x,z-h.z);if(d<7||d>24||blockedAt(x,z,1))continue;lavamSpawn(0,x,z,1.6);break}}
// Lava blobs are plain meshes from a pool (no instancing or custom shader: phones showed only their eyes with those). The goo wobble is done with scale.
function lavamDraw(){const L=LAVAM;if(L.state===0){fpModel(L,'lavam',(P,t)=>{L.geo=P.lavam;L.mat=new THREE.MeshStandardMaterial({map:t,emissive:0xff6a20,emissiveMap:t,emissiveIntensity:.85,roughness:.65,metalness:.05});
   L.mats={n:L.mat,f:L.mat.clone(),s:L.mat.clone(),h:L.mat.clone()};L.mats.f.color.setHex(0x9fd8ff);L.mats.f.emissiveIntensity=.25;L.mats.s.color.setHex(0x8a8a8a);L.mats.s.emissiveIntensity=.05;L.mats.h.color.setHex(0xffd0a0);L.mats.h.emissiveIntensity=1.3;L.pool=[];L.m=1})}
 if(!L.m)return;let n=0;const t=G.time;
 if(G.lg)for(const e of G.enemies){if(e.dead||e.hidden||n>=L.max)continue;const D0=EDEF[e.type];if(D0.lavam===undefined)continue;const h=L.H[D0.lavam],r=e.riseMax?Math.max(0,e.rise||0)/e.riseMax:0;
  let m=L.pool[n];if(!m){m=new THREE.Mesh(L.geo,L.mat);m.frustumCulled=false;scene.add(m);L.pool[n]=m}m.visible=true;
  const ph=e.x*.9+e.z*.7,sq=1+Math.sin(t*3+e.ph)*.04,wx=1+.05*Math.sin(t*4.3+ph),wz=1+.05*Math.cos(t*3.7+ph);
  m.position.set(e.x,-h*.9*r,e.z);m.rotation.set(.04*Math.sin(t*2.3+ph),e.rot,.04*Math.cos(t*2.9+ph));m.scale.set(h/sq*wx,h*sq,h/sq*wz);
  m.material=e.frz>0?(e.stone?L.mats.s:L.mats.f):e.flash>0?L.mats.h:L.mats.n;n++;
  const s=Math.sin(e.rot),c=Math.cos(e.rot),ey=h*.62-h*.9*r,ez=h*.33;for(const k of [-1,1])GL.eye.add(e.x+s*ez+c*h*.11*k,ey,e.z+c*ez-s*h*.11*k,1.3,.8,.15);
  if(Math.random()<.08)GL.flame.add(e.x+rf(-.3,.3)*h,.15,e.z+rf(-.3,.3)*h,.6,.25,.05)}
 for(let k=n;k<L.pool.length;k++)L.pool[k].visible=false}
// ---------- level 40 additions: cracked ceilings that bury the lava, the Unicorn healing and kicking lava, little blobs regrowing
// Cracked ceilings hang over the lava. Shoot one enough and it falls: rocks crush whatever is under it and cover that lava for good,
// so the Unicorn has fewer places to heal and fewer blobs can rise there.
const LCR_HITS=24;
function lcrBuild(lg,L){const W=L.W,H=L.H,m=L.lava,A=L.arena,seen=new Uint8Array(W*H),out=[];G.lcr=out;
 const add=(i,j)=>{if(out.some(c=>Math.abs(c.i-i)<3&&Math.abs(c.j-j)<3))return;const cells=[];for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const k=(j+b)*W+i+a;if(m[k]===1)cells.push(k)}if(cells.length)out.push({i,j,x:i*T+T/2,z:j*T+T/2,cells,hp:LCR_HITS,max:LCR_HITS,broken:false,ft:-1})};
 // around her moat, between the bridges
 for(let n=0;n<8;n++){const a=n*PI/4+PI/8-.4+.4,r=7.2;const i=Math.round(A.i+Math.cos(a)*r),j=Math.round(A.j+Math.sin(a)*r);if(m[j*W+i]===1)add(i,j)}
 // over each pool and lava room (one per patch, two for big ones)
 for(let k=0;k<W*H;k++){if(m[k]!==1||seen[k])continue;const comp=[],st=[k];seen[k]=1;while(st.length){const c=st.pop();comp.push(c);for(const d of [1,-1,W,-W]){const n=c+d;if(n>=0&&n<W*H&&m[n]===1&&!seen[n]){seen[n]=1;st.push(n)}}}
  const inMoat=comp.some(c=>Math.hypot(c%W-A.i,Math.floor(c/W)-A.j)>6.4&&Math.hypot(c%W-A.i,Math.floor(c/W)-A.j)<8.1);if(inMoat&&comp.length>8)continue;
  const cx=comp.reduce((s,c)=>s+c%W,0)/comp.length,cy=comp.reduce((s,c)=>s+Math.floor(c/W),0)/comp.length;let best=comp[0],bd=1e9;for(const c of comp){const d=Math.hypot(c%W-cx,Math.floor(c/W)-cy);if(d<bd){bd=d;best=c}}add(best%W,Math.floor(best/W));
  if(comp.length>12){let far=comp[0],fd=-1;for(const c of comp){const d=Math.hypot(c%W-(best%W),Math.floor(c/W)-Math.floor(best/W));if(d>fd){fd=d;far=c}}add(far%W,Math.floor(far/W))}}
 // looks: a cracked slab up at the top of the walls with rocks hanging down, glowing through the cracks
 const tex=lcrTex(),slabM=new THREE.MeshStandardMaterial({color:0x5a4a42,map:tex,emissive:0xff5a10,emissiveMap:tex,emissiveIntensity:.5,roughness:1,side:THREE.DoubleSide}),rockM=new THREE.MeshStandardMaterial({color:0x3a302c,roughness:1,emissive:0x3a0c00,flatShading:true});
 for(const c of out){const g=new THREE.Group();g.position.set(c.x,0,c.z);const s=new THREE.Mesh(new THREE.CircleGeometry(T*1.5,10),slabM);s.rotation.x=PI/2;s.position.y=WALLH-.05;g.add(s);c.rocks=[];
  for(let n=0;n<9;n++){const a=n/9*TAU+n,r=n?rf(.6,T*1.2):0,sz=rf(.55,1.1),h=rf(1.4,2.8),geo=n%3?new THREE.DodecahedronGeometry(sz,0):new THREE.ConeGeometry(sz*.8,h,6);const rm=new THREE.Mesh(geo,rockM);if(!(n%3))rm.rotation.x=PI;
   rm.position.set(Math.cos(a)*r,WALLH-(n%3?sz*.6:h/2),Math.sin(a)*r);rm.userData={y0:rm.position.y,vy:0,d:rf(0,.35),land:rf(.25,.7),sp:rf(-3,3)};g.add(rm);c.rocks.push(rm)}
  c.g=g;lg.add(g)}}
function lcrTex(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#46403c';x.fillRect(0,0,256,256);for(let i=0;i<400;i++){const v=40+Math.random()*50|0;x.fillStyle=`rgb(${v},${v-5},${v-8})`;x.fillRect(Math.random()*256,Math.random()*256,3+Math.random()*10,3+Math.random()*10)}
 x.strokeStyle='#ff7a20';for(let i=0;i<14;i++){x.lineWidth=1.5+Math.random()*2.5;x.beginPath();let px=128,py=128;x.moveTo(px,py);const a=Math.random()*TAU;for(let s=0;s<7;s++){px+=Math.cos(a+rf(-.7,.7))*20;py+=Math.sin(a+rf(-.7,.7))*20;x.lineTo(px,py)}x.stroke()}
 const t=new THREE.CanvasTexture(c);return t}
// a shot that passes under a cracked ceiling hits its hanging rocks
function lcrHit(b){if(!b.owner||b.owner.isEnemy)return false;for(const c of G.lcr){if(c.broken)continue;if(Math.hypot(b.x-c.x,b.z-c.z)>T*1.15+b.r||(b.y||1.4)<.9)continue;
  c.hp-=1;c.shake=.25;burst(b.x,Math.max(2.2,b.y||2),b.z,0x8a7a70,6,3);spark(b.x,b.y||2,b.z,0xffa040,.3);sfx('crumble');b.dead=true;
  const p=b.owner;if(p&&p.local&&!p.ai&&G.time-(p.lcrMsg||-99)>25){p.lcrMsg=G.time;pmsg(p,'The cracked ceiling is breaking! Drop it to bury the lava')}
  if(c.hp<=0)lcrBreak(c,true);return true}return false}
function lcrBreak(c,host){if(c.broken)return;c.broken=true;c.hp=0;c.ft=0;sfx('slam');sfx('crumble');G.flash=Math.max(G.flash,.15);
 for(const q of humans())if(Math.hypot(q.x-c.x,q.z-c.z)<30){q.shake=Math.max(q.shake||0,.4);rumble(q,500,1)}
 for(const k of c.cells){if(G.lavaM[k]===1)G.lavaM[k]=2;const n=G.lavaIdx&&G.lavaIdx.get(k);if(n!==undefined&&G.lavaIM){G.lavaIM.setMatrixAt(n,new THREE.Matrix4().makeScale(0,0,0));G.lavaIM.instanceMatrix.needsUpdate=true}}
 G.lavaCells=G.lavaCells.filter(k=>G.lavaM[k]===1);lavaDistBuild();
 if(host){const e=uniOf();setTimeout(()=>{if(!G.lavaM)return;for(const q of players)if(q.alive&&Math.hypot(q.x-c.x,q.z-c.z)<T*1.6){hurtPlayer(q,35);pmsg(q,'Falling rocks!')}
   for(const e2 of G.enemies)if(!e2.dead&&Math.hypot(e2.x-c.x,e2.z-c.z)<T*1.7){const D0=EDEF[e2.type];if(D0.uni){HEADOK=true;hurtEnemy(e2,e2.max*.04,null,undefined,undefined,0,true);HEADOK=false;uniSet(e2,'daze');e2.daze=2.6;banner('Buried in rock!','His lava pool is gone · Hit him now: double damage',2.5)}else if(!D0.boss){e2.dead=true;burst(e2.x,1,e2.z,D0.burst||0xff5010,14,4)}}},420)}
 for(const q of humans())if(Math.hypot(q.x-c.x,q.z-c.z)<40){pmsg(q,'The ceiling came down and buried the lava!');break}}
function lcrTick(dt){if(!G.lcr)return;for(const c of G.lcr){if(!c.g)continue;
 if(!c.broken){const w=1-c.hp/c.max;if(c.shake>0){c.shake-=dt;c.g.position.x=c.x+rf(-.06,.06);c.g.position.z=c.z+rf(-.06,.06)}else{c.g.position.x=c.x;c.g.position.z=c.z}
  if(w>.3&&Math.random()<dt*w*3)burst(c.x+rf(-2,2),WALLH-.6,c.z+rf(-2,2),0x7a6a60,2,1.5);GL.flame.add(c.x,WALLH-.4,c.z,.3+w*.8,.12+w*.3,.02);continue}
 if(c.ft<0||c.ft>4)continue;c.ft+=dt;c.g.position.set(c.x,0,c.z);
 for(const r of c.rocks){const u=r.userData;if(c.ft<u.d)continue;if(r.position.y>u.land){u.vy-=30*dt;r.position.y=Math.max(u.land,r.position.y+u.vy*dt);r.rotation.x+=u.sp*dt;r.rotation.z+=u.sp*.7*dt;if(r.position.y<=u.land){burst(c.x+r.position.x,.4,c.z+r.position.z,0x6a5a50,10,4);burst(c.x+r.position.x,.3,c.z+r.position.z,0xff6010,5,3)}}}
 if(c.g.children[0])c.g.children[0].visible=false}}
// distance (in cells) to the nearest open lava, for the little blobs that run home to grow big again
function lavaDistBuild(){const W=G.W,H=G.H,m=G.lavaM,d=new Int16Array(W*H).fill(-1),q=[];if(!m)return;for(let k=0;k<W*H;k++)if(m[k]===1){d[k]=0;q.push(k)}
 for(let h=0;h<q.length;h++){const c=q[h];for(const s of [1,-1,W,-W]){const n=c+s;if(n<0||n>=W*H||d[n]>=0)continue;if(G.g[n]!==0&&m[n]!==1)continue;d[n]=d[c]+1;q.push(n)}}G.ldist=d}
// tiny blobs flee to the lava; when they reach it they melt in and a big one rises there a few seconds later
function lavamHome(e,dt){if(!G.ldist)lavaDistBuild();const d=G.ldist;if(!d)return false;const W=G.W,i=Math.floor(e.x/T),j=Math.floor(e.z/T),k=j*W+i;if(d[k]<0)return false;
 if(d[k]===0||lavaAt(e.x,e.z)){e.dead=true;burst(e.x,.3,e.z,0xff6010,10,3);lavamNear(e.x,e.z,'lavablub');(G.regrow||(G.regrow=[])).push({x:e.x,z:e.z,t:4});return true}
 let best=k;for(const s of [1,-1,W,-W])if(d[k+s]>=0&&d[k+s]<d[best])best=k+s;const tx=(best%W)*T+T/2,tz=Math.floor(best/W)*T+T/2,a=Math.atan2(tx-e.x,tz-e.z);
 e.rot=a;const sp=3.4*G.spd;e.x+=Math.sin(a)*sp*dt;e.z+=Math.cos(a)*sp*dt;collide(e,.3);e.moving=1;return true}
function lavamRegrowTick(dt){if(!G.regrow||!G.regrow.length)return;for(const r of G.regrow){r.t-=dt;if(r.t<=0){r.done=1;if(G.enemies.length<G.cap&&lavaAt(r.x,r.z))lavamSpawn(0,r.x,r.z,1.6)}}G.regrow=G.regrow.filter(r=>!r.done)}
// the Unicorn: lava heals her, and from a pool she kicks lava at you
function uniNearLava(e){const C=G.lavaCells||[],W=G.W;let best=null,bd=1e9;for(const k of C){const x=(k%W)*T+T/2,z=Math.floor(k/W)*T+T/2;if(G.arena&&Math.hypot(x-G.arena.x,z-G.arena.z)>G.arena.r+2)continue;const d=Math.hypot(x-e.x,z-e.z);if(d<bd){bd=d;best={x,z}}}return best}
function uniLavaKick(e,p){const H=G.uh;H.glob=H.glob||[];const n=e.rage>=2?7:5;for(let k=0;k<n;k++){const tg=k?{x:p.x+rf(-3,3),z:p.z+rf(-3,3)}:p,sx=e.x-Math.sin(e.rot)*2.2,sz=e.z-Math.cos(e.rot)*2.2,dx=tg.x-sx,dz=tg.z-sz,l=Math.hypot(dx,dz)||1,tt=clamp(l/14,.5,1.4);
  H.glob.push({x:sx,y:.8,z:sz,vx:dx/tt,vz:dz/tt,vy:(0-.8+15*tt*tt)/tt,life:tt+.2})}sfx('gen');burst(e.x-Math.sin(e.rot)*2.2,.6,e.z-Math.cos(e.rot)*2.2,0xff6010,20,6)}
function uniGlobTick(dt){const H=G.uh;if(!H||!H.glob)return;for(const g of H.glob){g.vy-=30*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;g.z+=g.vz*dt;if(g.y<=.1||blk(Math.floor(g.x/T),Math.floor(g.z/T))){g.dead=1;g.y=.1;burst(g.x,.3,g.z,0xff6010,12,4);if(H.fire.length<44)H.fire.push({x:g.x,z:g.z,t:5});
   for(const q of players)if(q.alive&&Math.hypot(q.x-g.x,q.z-g.z)<1.7){hurtPlayer(q,40);rumble(q,300,.8);burst(q.x,1,q.z,0xff6020,10,3)}}}H.glob=H.glob.filter(g=>!g.dead)}
function uniSnapB(e){return[Math.max(0,UNIST.indexOf(e.bs)),Math.round(e.hp/e.max*1000),100,Math.round(Math.min(e.bt,9)*100),Math.round(e.x*10),Math.round(e.z*10),Math.round(e.rot*100)]}
function uniSnapU(){const H=G.uh,r=v=>Math.round(v*10);return[H.ring.slice(0,6).map(o=>[r(o.x),r(o.z),r(o.r),r(o.max)]),H.fire.slice(0,30).map(o=>[r(o.x),r(o.z),r(o.t)]),H.er.slice(0,10).map(o=>[r(o.x),r(o.z),r(o.t)]),H.bolt.slice(0,20).map(o=>[r(o.x),r(o.z),r(o.y)]),(H.glob||[]).slice(0,14).map(o=>[r(o.x),r(o.z),r(o.y)])]}
function uniUnU(U){const old=G.uniNet,ers=old?old.er:[];return{ring:(U[0]||[]).map(o=>({x:o[0]/10,z:o[1]/10,r:o[2]/10,max:o[3]/10})),fire:(U[1]||[]).map(o=>({x:o[0]/10,z:o[1]/10,t:o[2]/10})),er:(U[2]||[]).map(o=>{const x=o[0]/10,z=o[1]/10,p=ers.find(k=>Math.abs(k.x-x)<.05&&Math.abs(k.z-z)<.05);return{x,z,t:o[2]/10,fx:p?p.fx:0}}),bolt:(U[3]||[]).map(o=>({x:o[0]/10,z:o[1]/10,y:o[2]/10})),glob:(U[4]||[]).map(o=>({x:o[0]/10,z:o[1]/10,y:o[2]/10}))}}

// ---------- flood levels (an easy one at 7, then 22, 29, 36 ...): the water rises; past the knees heroes slow down and snake trolls swim faster
function makeFlood(easy){const w=G.W*T,h=G.H*T,c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#1d5866';x.fillRect(0,0,256,256);
 for(let i=0;i<140;i++){x.strokeStyle=`rgba(170,230,240,${.05+Math.random()*.12})`;x.lineWidth=1+Math.random()*2;x.beginPath();const a=Math.random()*256,b=Math.random()*256,r=6+Math.random()*26;x.arc(a,b,r,Math.random()*3,Math.random()*3+2);x.stroke()}
 const tex=new THREE.CanvasTexture(c);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.repeat&&tex.repeat.set(G.W/2,G.H/2);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex,color:0x7fc4d0,emissive:0x0b3440,roughness:.15,metalness:.2,transparent:true,opacity:.62,depthWrite:false}));
 m.rotation.x=-PI/2;m.position.set(w/2,.02,h/2);m.renderOrder=2;G.lg.add(m);G.flood=easy?{h:.02,mesh:m,tex,said:0,max:WALLH-.1,rate:1.3/260,quota:{eel:2,drowned:1}}:{h:.02,mesh:m,tex,said:0,max:WALLH-.1,rate:1.3/170};makeFalls(easy?3:5);
 if(!G.demo){banner('The dungeon is flooding!','Find the keys and the exit before the water rises',3.5);say('The dungeon is flooding! Find the exit!',true)}}
// water pours in through openings high on the walls and splashes where it hits the surface
function makeFalls(n){const f=G.flood,W=G.W,g=G.g,c=document.createElement('canvas');c.width=64;c.height=256;const x=c.getContext('2d');x.clearRect(0,0,64,256);
 for(let i=0;i<46;i++){const a=Math.random()*64,w=2+Math.random()*7;const gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,'rgba(220,245,255,.0)');gr.addColorStop(.5,`rgba(200,238,250,${.35+Math.random()*.4})`);gr.addColorStop(1,'rgba(220,245,255,.0)');x.fillStyle=gr;x.fillRect(a,Math.random()*128,w,128+Math.random()*128)}
 const tex=new THREE.CanvasTexture(c);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;f.falls=[];f.fallTex=tex;
 const spots=[];for(let j=1;j<G.H-1;j++)for(let i=1;i<W-1;i++){if(g[j*W+i]!==1)continue;for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]])if(g[(j+dz)*W+i+dx]===0&&g[(j+dz*2)*W+i+dx*2]===0)spots.push([i,j,dx,dz])}
 const sx=G.start?G.start.x:0,sz=G.start?G.start.z:0;
 for(let k=0;k<n&&spots.length;k++){let best=null,bs=-1;for(let t=0;t<40;t++){const c=spots[rnd(spots.length)],px=c[0]*T+T/2,pz=c[1]*T+T/2;let sc=Math.hypot(px-sx,pz-sz)>10?1:0;for(const o of f.falls)sc+=Math.min(1,Math.hypot(o.x-px,o.z-pz)/30);if(sc>bs){bs=sc;best=c}}
  const [i,j,dx,dz]=best,wx=i*T+T/2+dx*(T/2+.03),wz=j*T+T/2+dz*(T/2+.03),ry=Math.atan2(dx,dz),top=WALLH*.74;
  const hole=new THREE.Mesh(new THREE.CircleGeometry(.62,20),new THREE.MeshBasicMaterial({color:0x0b0806}));hole.position.set(wx,top+.25,wz);hole.rotation.y=ry;G.lg.add(hole);
  const lip=new THREE.Mesh(new THREE.TorusGeometry(.66,.09,6,20),new THREE.MeshStandardMaterial({color:0x4a4038,roughness:.9}));lip.position.copy(hole.position);lip.rotation.y=ry;G.lg.add(lip);
  const geo=new THREE.PlaneGeometry(1.05,1);geo.translate(0,-.5,0);const sh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tex,color:0xcdeefa,transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide,fog:true}));
  sh.position.set(wx+dx*.32,top+.35,wz+dz*.32);sh.rotation.y=ry;sh.rotation.x=0;G.lg.add(sh);f.falls.push({x:wx+dx*.55,z:wz+dz*.55,top:top+.35,sh,t:0})}}
function fallsTick(f,dt){if(!f.falls)return;const frz=f.frz>0;if(f.fallTex.offset&&!frz)f.fallTex.offset.y=(f.fallTex.offset.y+dt*1.6)%1;
 for(const w of f.falls){const len=Math.max(.05,w.top-f.h);w.sh.scale.y=len;w.sh.material.opacity=frz?.5:.85;w.sh.material.color.setHex(frz?0xffffff:0xcdeefa);
  if(!frz&&(w.t-=dt)<=0){w.t=.07;burst(w.x+rf(-.3,.3),f.h+.05,w.z+rf(-.3,.3),0xd8f4ff,4,2.6);if(Math.random()<.5)spark(w.x+rf(-.6,.6),f.h+.02,w.z+rf(-.6,.6),0xffffff,.5)}}}
// under the water: blue haze over your eyes and you start drowning
function drownTick(f,dt){for(const p of players){if(!p.alive||p.flyT>0)continue;let eye=p.H.eye+(p.swimY||0);if(p.local&&p.cam){p.cam.getWorldPosition(_v);eye=_v.y}const under=f.h>eye-.04;
  if(p.local&&p.cam){if(!p.uw){p.uw=new THREE.Mesh(new THREE.PlaneGeometry(3,3),new THREE.MeshBasicMaterial({color:0x14586a,transparent:true,opacity:0,depthTest:false,depthWrite:false,fog:false}));p.uw.renderOrder=997;p.uw.position.set(0,0,-.3);p.uw.frustumCulled=false;p.cam.add(p.uw)}
   p.uw.material.opacity+=((under?.55:0)-p.uw.material.opacity)*.15;p.uw.visible=p.uw.material.opacity>.02}
  if(under&&G.net!=='client'&&G.transT<=0){hurtPlayer(p,p.max*.07*dt/G.dmgScale);if(!p.drownSaid){p.drownSaid=1;pmsg(p,'You’re underwater! You’re drowning!');rumble(p,300,.7)}}else p.drownSaid=0}}
function floodSlow(p){const f=G&&G.flood;if(!f||(p&&p.flyT>0))return 1;if(p&&p.swimY>.05)return .72;return 1-clamp((f.h-.45)/.8,0,1)*.45}
const canSwim=p=>p.hero!=='valkyrie';
function swimTick(p,dt){const f=G&&G.flood;let tg=0;if(f&&p.alive&&canSwim(p))tg=clamp(f.h+.32-p.H.eye,0,WALLH-.3-p.H.eye);p.swimY=(p.swimY||0)+(tg-(p.swimY||0))*Math.min(1,(dt||.016)*4);
 if(p.local&&!p.ai&&f){if(tg>.05&&!p.swimSaid){p.swimSaid=1;pmsg(p,'You’re swimming! Keep your head above the water')}
  if(!canSwim(p)&&f.h>p.H.eye-.35&&!p.heavySaid){p.heavySaid=1;pmsg(p,'Your armour is too heavy to swim: get out before the water covers your head!')}}
 return p.swimY}
function floodTick(dt){const f=G.flood;if(!f)return;if(f.frz>0){f.frz-=dt;if(f.frz<=0)for(const q of humans())pmsg(q,'The water moves again!')}else if(G.net!=='client'&&G.transT<=0)f.h=Math.min(f.max,f.h+f.rate*dt);
 if(f.mesh.material.color)f.mesh.material.color.setHex(f.frz>0?0xdaf6ff:0x7fc4d0);
 f.mesh.position.y=f.h;if(f.tex.offset){f.tex.offset.x=(G.time*.015)%1;f.tex.offset.y=(G.time*.01)%1}
 const marks=[[.45,'The water is at your knees'],[.85,'The water is at your waist. You’re slowing down'],[1.2,'The water is at your chest! Hurry!'],[1.6,'The water is over your head! Swim for the exit (the Valkyrie can’t swim)!'],[3.4,'The water is rising toward the ceiling!'],[4.3,'Almost no air left! Get to the exit!']];
 if(f.said<marks.length&&f.h>=marks[f.said][0]){for(const q of humans()){pmsg(q,marks[f.said][1]);rumble(q,180,.4)}if(f.said<1)say(marks[f.said][1],true);f.said++}
 if(G.net!=='client'&&G.transT<=0&&!(f.frz>0))waterSpawn(f,dt);fallsTick(f,dt);drownTick(f,dt);
 if(f.h>.3&&Math.random()<dt*3)for(const q of players)if(q.alive&&q.moving>.5)spark(q.x+rf(-.5,.5),f.h+.05,q.z+rf(-.5,.5),0xbfeaff,.4)}

// ---------- VR comfort: turning style and a darkened edge while moving
const COMF={turn:'snap30',vig:false,seat:false,body:false,wizSwap:false,xbLeft:false};try{const c=JSON.parse(localStorage.getItem('sgvr_comfort')||'{}');if(['snap30','snap45','smooth'].includes(c.turn))COMF.turn=c.turn;COMF.vig=!!c.vig;COMF.seat=!!c.seat;COMF.body=!!c.body;COMF.wizSwap=!!c.wizSwap;COMF.xbLeft=!!c.xbLeft;COMF.posSet=!!c.posSet;COMF.hAdj=clamp(+c.hAdj||0,-40,80);if(c.cal&&c.cal.eye>.9&&c.cal.eye<2.3&&c.cal.span>.8&&c.cal.span<2.6)COMF.cal={eye:+c.cal.eye,span:+c.cal.span}}catch(e){}
function setComf(k,v){COMF[k]=v;try{localStorage.setItem('sgvr_comfort',JSON.stringify(COMF))}catch(e){}const t=$('#comfTurn'),g=$('#comfVig'),st=$('#comfSeat'),bd=$('#comfBody'),ws=$('#comfWiz'),xl=$('#comfXb');if(ws)ws.checked=COMF.wizSwap;if(xl)xl.checked=COMF.xbLeft;if(t)t.value=COMF.turn;if(g)g.checked=COMF.vig;if(st)st.checked=COMF.seat;if(bd)bd.checked=COMF.body}
$('#comfTurn').value=COMF.turn;$('#comfVig').checked=COMF.vig;$('#comfTurn').addEventListener('change',e=>setComf('turn',e.target.value));$('#comfVig').addEventListener('change',e=>setComf('vig',e.target.checked));$('#comfSeat').checked=COMF.seat;$('#comfSeat').addEventListener('change',e=>setComf('seat',e.target.checked));$('#comfBody').checked=COMF.body;$('#comfBody').addEventListener('change',e=>setComf('body',e.target.checked));$('#comfWiz').checked=COMF.wizSwap;$('#comfWiz').addEventListener('change',e=>setComf('wizSwap',e.target.checked));$('#comfXb').checked=COMF.xbLeft;$('#comfXb').addEventListener('change',e=>setComf('xbLeft',e.target.checked));
let VIG=null;
function vigTick(p){if(!p||!p.cam)return;if(!VIG){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),gr=x.createRadialGradient(128,128,40,128,128,128);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.55,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,1)');x.fillStyle=gr;x.fillRect(0,0,256,256);
  VIG=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false,depthWrite:false,fog:false,opacity:0}));VIG.renderOrder=998;VIG.position.set(0,0,-.5);VIG.frustumCulled=false}
 if(VIG.parent!==p.cam)p.cam.add(VIG);const want=COMF.vig&&renderer.xr.isPresenting&&!G.paused?clamp((p.moving||0)+(p.dash>0?1:0),0,1)*.9:0;VIG.material.opacity+=(want-VIG.material.opacity)*.2;VIG.visible=VIG.material.opacity>.02}

// ---------- water monsters on flood levels: electric eels and drowned skeletons rise from the water (no generators)
// three swim frames: curved, straight, curved the other way, straight ... so he wiggles as he swims
const EELTOP=(()=>{try{const fr=[];for(const k of [1,0,2,0]){}for(const k of [0,1,2]){const geo=new THREE.PlaneGeometry(1.15,2.3),mat=new THREE.MeshBasicMaterial({transparent:true,opacity:.85,depthWrite:false,fog:true,color:0x9fe8c8}),m=new THREE.InstancedMesh(geo,mat,160);m.count=0;m.frustumCulled=false;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m);
  const P={m,n:0,max:160,ok:false};texLoader.load('sprites/m_eel_top'+k+'.webp',t=>{t.encoding=THREE.sRGBEncoding;mat.map=t;mat.needsUpdate=true;P.ok=true},undefined,()=>{});fr.push(P)}return fr}catch(e){return null}})();
const EELSEQ=[1,0,2,0];
// drowned skeletons seen from above, under the surface, before they rise
const SKTOP={};for(const [k,w,h] of [['drowned',1.55,2.3],['drownbrute',1.95,2.3]]){try{const mat=new THREE.MeshBasicMaterial({transparent:true,opacity:.72,depthWrite:false,fog:true,color:0x8ec4c8}),m=new THREE.InstancedMesh(new THREE.PlaneGeometry(w,h),mat,80);m.count=0;m.frustumCulled=false;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(m);
 const P={m,n:0,max:80,ok:false};texLoader.load('sprites/m_'+k+'_top.webp',t=>{t.encoding=THREE.sRGBEncoding;mat.map=t;mat.needsUpdate=true;P.ok=true},undefined,()=>{});SKTOP[k]=P}catch(e){}}
function surface(e){e.riseAt=G.time;const h=G.flood?G.flood.h:0;burst(e.x,h+.1,e.z,0xbfeaff,18,3.5);ring(e.x,e.z,1.3,0xbfeaff);if(G.time-(G.splashT||0)>.25){G.splashT=G.time;sfx('dash')}}
function waterY(e,t){const h=G.flood?G.flood.h:0;if(e.type==='eel')return Math.max(0,h-.62)+Math.sin(t*5+e.ph)*.12;const r=clamp((t-(e.riseAt||-9))/1,0,1);return -(1-r)*(1-r)*2.6}
function drawWater(e,t){if(!e.hidden)return false;const h=G.flood?G.flood.h:.3;
 if(e.type==='eel'){const P=EELTOP&&EELTOP[EELSEQ[Math.floor(t*(e.moving>.3?7:3)+e.ph*2)%4]];if(P&&P.ok&&P.n<P.max){D.position.set(e.x,h-.07,e.z);D.rotation.set(-PI/2,0,e.rot);D.scale.set(1,1,1);D.updateMatrix();P.m.setMatrixAt(P.n++,D.matrix)}if(Math.random()<.25)GL.spark.add(e.x+rf(-.3,.3),h+.03,e.z+rf(-.3,.3),.3,1,.6);return true}
 const SP=SKTOP[e.type];if(SP&&SP.ok&&SP.n<SP.max){D.position.set(e.x,h-.3+Math.sin(t*2+e.ph)*.04,e.z);D.rotation.set(-PI/2,0,e.rot);D.scale.set(1,1,1);D.updateMatrix();SP.m.setMatrixAt(SP.n++,D.matrix)}
 if(Math.random()<.5)GL.spark.add(e.x+rf(-.6,.6),h+.04,e.z+rf(-.6,.6),.55,.8,.85);if(Math.random()<.06)ring(e.x,e.z,.6+Math.random()*.8,0x9fd8e8);return true}
function waterAI(e,dt){const f=G.flood,n=nearest(e);
 if(e.type==='eel'){if(e.hidden){if(n&&n.d<4.5){e.hidden=false;surface(e)}}else if(n&&n.d>9.5&&G.time-(e.riseAt||0)>2.5){e.hidden=true;burst(e.x,(f?f.h:0)+.1,e.z,0x9fffc0,8,2)}return false}
 if(e.hidden){if(e.lurk&&!(n&&n.d<6.5))return true;e.wait=(e.wait||1.3)-dt;if(e.wait<=0){e.hidden=false;surface(e)}return true}
 return G.time-(e.riseAt||-9)<1}
function waterSpawn(f,dt){if(f.h<.35||G.deathCalm)return;const deep=clamp((f.h-.35)/(1.3-.35),0,1),rate=(.3+2.4*Math.pow(deep,1.4))*(1+Math.max(0,G.level-22)*.03);
 if(Math.random()>rate*dt)return;let wm=0;for(const e of G.enemies)if(!e.dead&&EDEF[e.type].water)wm++;if(wm>=18+deep*40||G.enemies.length>=G.cap)return;
 const alive=players.filter(p=>p.alive);if(!alive.length)return;const p=alive[Math.floor(Math.random()*alive.length)];
 for(let k=0;k<12;k++){const a=Math.random()*TAU,d=rf(5,13),x=p.x+Math.cos(a)*d,z=p.z+Math.sin(a)*d;if(blockedAt(x,z,.6))continue;
  let type;if(f.quota){const left=Object.keys(f.quota).filter(k=>f.quota[k]>0);if(!left.length)return;type=left[rnd(left.length)]}else{const r=Math.random();type=r<.35?'eel':r<.8?'drowned':'drownbrute'}const before=G.enemies.length;spawnEnemy(type,x,z);const e=G.enemies[before];if(e&&e.type===type){e.hidden=true;e.wait=rf(1,1.8);if(f.quota)f.quota[type]--}return}}

let VRDEAD=null;
function vrDeadTick(p){const show=!!(p&&!p.alive&&G&&!G.over&&renderer.xr.isPresenting);if(!show){if(VRDEAD)VRDEAD.visible=false;return}
 if(!VRDEAD){const c=document.createElement('canvas');c.width=1024;c.height=300;const x=c.getContext('2d');x.fillStyle='rgba(40,0,0,.82)';x.fillRect(0,0,1024,300);x.strokeStyle='#ff9a70';x.lineWidth=6;x.strokeRect(3,3,1018,294);
  x.textAlign='center';x.fillStyle='#ffc35a';x.font='bold 70px serif';x.fillText('You have fallen',512,110);x.fillStyle='#fff1d6';x.font='34px sans-serif';x.fillText('You come back on the next level if a friend reaches the exit.',512,180);x.fillText('Click the left stick for the pause menu.',512,235);
  VRDEAD=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.32),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false,fog:false}));VRDEAD.renderOrder=997;VRDEAD.position.set(0,-.05,-1.4);VRDEAD.frustumCulled=false}
 if(VRDEAD.parent!==p.cam)p.cam.add(VRDEAD);VRDEAD.visible=true}

// ---------- loading screen, safety warnings, reduce-flashing option
const SAFE={on:false};
function setSafe(v){SAFE.on=!!v;document.body.classList.toggle('safe',SAFE.on);for(const id of ['bootSafe','safeFx']){const c=document.getElementById(id);if(c)c.checked=SAFE.on}try{localStorage.setItem('sgvr_safe',SAFE.on?'1':'0')}catch(x){}}
(function boot(){let saved=null;try{saved=localStorage.getItem('sgvr_safe')}catch(x){}
 let rm=false;try{rm=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(x){}
 setSafe(saved===null?rm:saved==='1');
 for(const id of ['bootSafe','safeFx']){const c=document.getElementById(id);if(c)c.addEventListener('change',()=>setSafe(c.checked))}
 const el=document.getElementById('boot');if(!el)return;
 for(const i of el.querySelectorAll('.bheroes i'))i.style.backgroundImage=`url(${V('sprites/'+i.dataset.s+'.webp')})`;
 const fp=['barb_hold_iron','barb_throw','barb_rune','barb_rune_ghost','barb_skull','barb_skull_smoke','barb_skull_ghost','elf_draw','elf_release','elf_draw_magic','elf_release_magic','valk_hold','valk_hold_glow','valk_hold_spirit','valk_throw','valk_empty','vr_hand_r','vr_staff_l','vr_sleeve_r','vr_sleeve_l','wiz_L_idle','wiz_L_glow','wiz_S_idle','wiz_S_glow'];
 const sp=['angel','angel_face','elf','barbarian','wizard','valkyrie','valkyrie_throw','m_ghost','m_grunt','m_demon','m_gargoyle','m_lobber','m_sorcerer','m_naga','m_death','m_knife','m_knife5','m_eel','m_eel_top0','m_eel_top1','m_eel_top2','m_drowned','m_drownbrute','m_drowned_top','m_drownbrute_top'];
 const urls=[...fp.map(n=>'fp/'+n+'.webp'),...sp.map(n=>'sprites/'+n+'.webp')];
 const bar=document.getElementById('bootBar'),txt=document.getElementById('bootTxt'),go=document.getElementById('bootGo');let done=0,ready=false;
 const finish=()=>{if(ready)return;ready=true;bar.style.width='100%';txt.textContent='Ready. Please read the warnings below.';go.disabled=false;go.textContent='I understand — continue'};
 const step=()=>{done++;bar.style.width=Math.round(done/urls.length*100)+'%';txt.textContent=`Loading heroes and monsters… ${Math.round(done/urls.length*100)}%`;if(done>=urls.length)finish()};
 for(const u of urls){const im=new Image();im.onload=im.onerror=step;im.src=V(u)}
 setTimeout(finish,15000);
 go.addEventListener('click',()=>{if(!ready)return;try{initAudio()}catch(x){}BOOTDONE=true;el.hidden=true;el.style.display='none';const b=document.getElementById('startBtn');if(b)b.focus()});
 // reopening the game (a phone or headset waking the old page, or coming back after a while) shows the warnings again
 const reshow=()=>{if(G&&!G.demo&&!G.over)return;el.hidden=false;el.style.display='';BOOTDONE=false;el.scrollTop=0;if(ready)go.disabled=false};
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 let hidAt=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)hidAt=Date.now();else if(hidAt&&Date.now()-hidAt>60000)reshow()});
})();

// =====================================================================================================
// ---------- Level 50: Hellhacker's lair. A burning maze around his pit; only hell dogs and skeletons live here.
// =====================================================================================================
function genHell(){const NC=17,W=NC*3+1,H=W,g=new Uint8Array(W*H).fill(1),cx=Math.floor(W/2),cy=cx,AR=9,arena=new Uint8Array(W*H);
 for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const dx=i-cx,dy=j-cy,a=Math.atan2(dy,dx),R=AR-.4+Math.sin(a*3+.7)*.5+Math.sin(a*5)*.3;if(Math.hypot(dx,dy)<R){g[j*W+i]=0;arena[j*W+i]=1}}
 // a maze of halls two squares wide (cells 2x2 with 1-square walls), kept clear of a thick rock ring around the pit
 const ox=a=>1+3*a,cc=a=>ox(a)+1,keep=(a,b)=>Math.hypot(cc(a)-cx,cc(b)-cy)<AR+3.2,open=(i,j)=>{if(i>0&&j>0&&i<W-1&&j<H-1)g[j*W+i]=0},cell=(a,b)=>{for(let y=0;y<2;y++)for(let x=0;x<2;x++)open(ox(a)+x,ox(b)+y)};
 const link=(a,b,c,d)=>{if(c!==a){const x=ox(Math.min(a,c))+2;for(let y=0;y<2;y++)open(x,ox(b)+y)}else{const y=ox(Math.min(b,d))+2;for(let x=0;x<2;x++)open(ox(a)+x,y)}};
 const vis=new Uint8Array(NC*NC),st=[[0,0]];vis[0]=1;cell(0,0);
 while(st.length){const [a,b]=st[st.length-1],nb=[];for(const [da,db] of [[1,0],[-1,0],[0,1],[0,-1]]){const c=a+da,d=b+db;if(c<0||d<0||c>=NC||d>=NC||vis[d*NC+c]||keep(c,d))continue;nb.push([c,d])}
  if(!nb.length){st.pop();continue}const [c,d]=nb[rnd(nb.length)];vis[d*NC+c]=1;cell(c,d);link(a,b,c,d);st.push([c,d])}
 // a few loops so it isn't one single path
 for(let n=0;n<Math.round(NC*NC*.05);n++){const a=rnd(NC-1),b=rnd(NC-1),hz=Math.random()<.5,c=hz?a+1:a,d=hz?b:b+1;if(vis[b*NC+a]&&vis[d*NC+c])link(a,b,c,d)}
 // two gates through the rock ring, on opposite sides, two squares wide
 const a0=RNG()*TAU,gates=[];for(const ga of [a0,a0+PI]){let best=null,bd=1e9;for(let b=0;b<NC;b++)for(let a=0;a<NC;a++){if(!vis[b*NC+a])continue;const d=Math.hypot(cc(a)-(cx+Math.cos(ga)*(AR+4)),cc(b)-(cy+Math.sin(ga)*(AR+4)));if(d<bd){bd=d;best=[ox(a),ox(b)]}}
  if(!best)continue;gates.push(ga);let [x,y]=best;for(let s=0;s<60&&!arena[y*W+x];s++){const dx=cx-x,dy=cy-y;if(Math.abs(dx)>=Math.abs(dy))x+=Math.sign(dx);else y+=Math.sign(dy);open(x,y);open(x+1,y);open(x,y+1);open(x+1,y+1)}}
 // the start: the maze corner farthest (by walking) from the pit
 const dist=new Int32Array(W*H).fill(-1),q=[cy*W+cx];dist[q[0]]=0;for(let h=0;h<q.length;h++){const k=q[h];for(const o of [1,-1,W,-W]){const n=k+o;if(g[n]===0&&dist[n]<0){dist[n]=dist[k]+1;q.push(n)}}}
 let sc=[2,2],sd=-1;for(const [i,j] of [[1,1],[W-3,1],[1,H-3],[W-3,H-3]]){const d=dist[j*W+i];if(d>sd){sd=d;sc=[i+(i<cx?1:0),j+(j<cy?1:0)]}}
 const sx=clamp(sc[0],2,W-3),sy=clamp(sc[1],2,H-3);for(let j=sy-1;j<=sy+1;j++)for(let i=sx-1;i<=sx+1;i++)g[j*W+i]=0;
 const start={x:sx-1,y:sy-1,w:3,h:3,cx:sx,cy:sy},ex={x:cx-1,y:cy-1,w:3,h:3,cx,cy};
 // lava pits around the edge of his pit (hell dogs crawl out of them), kept away from the gates
 const pits=[];for(let n=0;n<14&&pits.length<5;n++){const a=a0+PI/5+n*TAU/14+RNG()*.2;if(gates.some(b=>Math.abs(Math.atan2(Math.sin(a-b),Math.cos(a-b)))<.55))continue;if(pits.some(p=>Math.abs(Math.atan2(Math.sin(a-p.a),Math.cos(a-p.a)))<.9))continue;
  const r=AR-2.6;pits.push({a,x:(cx+.5+Math.cos(a)*r)*T,z:(cy+.5+Math.sin(a)*r)*T,r:1.7})}
 return{W,H,g,start,ex,rooms:[start],secret:null,boss:true,hell:true,lava:null,arena:{i:cx,j:cy,r:AR-.7},arenaMask:arena,webs:[],wet:new Uint8Array(W*H),wetRooms:[],pits}}
function hellDress(lg,L){const W=L.W,H=L.H,g=L.g,rock=new THREE.MeshStandardMaterial({color:0x2a1714,roughness:1,emissive:0x1a0402}),mm=new THREE.Matrix4(),q=new THREE.Quaternion();
 const cells=[];for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(g[j*W+i]===0)cells.push([i,j]);
 const near=cells.filter(([i,j])=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>g[(j+b)*W+i+a]===1)&&RNG()<.45),m2=new THREE.InstancedMesh(new THREE.ConeGeometry(.45,1,7).translate(0,.5,0),rock,Math.max(1,near.length));
 near.forEach((c,k)=>{const s=rf(.35,.8);mm.compose(new THREE.Vector3(c[0]*T+rf(.5,T-.5),0,c[1]*T+rf(.5,T-.5)),q,new THREE.Vector3(s,rf(.5,1.5),s));m2.setMatrixAt(k,mm)});m2.count=near.length;lg.add(m2);
 // the lava pits: molten floor with a rim of black rock and a red glow
 G.hpits=[];for(const p of L.pits||[]){const m=new THREE.Mesh(new THREE.CircleGeometry(p.r,28),lavaMat());m.rotation.x=-PI/2;m.position.set(p.x,.04,p.z);lg.add(m);
  for(let k=0;k<12;k++){const a=k/12*TAU+rf(-.1,.1),s=rf(.3,.55),r=new THREE.Mesh(new THREE.DodecahedronGeometry(s,0),rock);r.position.set(p.x+Math.cos(a)*(p.r+.15),s*.3,p.z+Math.sin(a)*(p.r+.15));r.rotation.set(rf(0,3),rf(0,3),rf(0,3));lg.add(r)}
  const Lt=new THREE.PointLight(0xff4a10,2.2,10,1.6);Lt.position.set(p.x,1.2,p.z);lg.add(Lt);G.hpits.push({x:p.x,z:p.z,r:p.r,light:Lt})}}
function hellCritters(L,cells){const far=cells.filter(c=>Math.hypot(c[0]-L.start.cx,c[1]-L.start.cy)>7);if(!far.length)return;const pick=()=>far[rnd(far.length)];
 const kinds=['skelh','skelh','skelw','hdog','hdog'],W=L.W,g=L.g;let k=0;
 // the walking route from the start to his pit: generators sit along it every so often, so the group has to fight through them
 const s0=L.start.cy*W+L.start.cx,goal=L.ex.cy*W+L.ex.cx,prev=new Int32Array(W*L.H).fill(-1),q=[s0];prev[s0]=s0;for(let h=0;h<q.length&&prev[goal]<0;h++){const c=q[h];for(const n of [c+1,c-1,c+W,c-W])if(g[n]===0&&prev[n]<0){prev[n]=c;q.push(n)}}
 const route=[];if(prev[goal]>=0)for(let c=goal;c!==s0;c=prev[c])route.push(c);route.reverse();
 for(let i=9;i<route.length;i+=Math.max(7,Math.floor(route.length/12))){const c=route[i],x=c%W,y=Math.floor(c/W);if(L.arenaMask[c])break;addGen(kinds[k++%kinds.length],x*T+T/2,y*T+T/2)}
 for(let n=0;n<10;n++){const c=pick();addGen(kinds[k++%kinds.length],c[0]*T+T/2,c[1]*T+T/2)}
 for(let k=0;k<20;k++){const c=pick(),b=G.enemies.length;spawnEnemy(kinds[rnd(kinds.length)],c[0]*T+T/2+rf(-1,1),c[1]*T+T/2+rf(-1,1));const e=G.enemies[b];if(e)e.riseT=0}}
// ---------- the 3D hell dogs and skeletons (skinned meshes, a pool per kind, given to the monsters nearest the camera)
const SK3={hdog:{file:'helldog',h:2.1,s:0,pool:[],atk:'bite',emi:0x401008},skelh:{file:'skelh',h:2.15,s:0,pool:[],atk:'claw_attack',emi:0x120806},skelw:{file:'skelw',h:2.2,s:0,pool:[],atk:'claw_attack',emi:0x120806}};
const SK3LOOP={idle:1,walk:1,run:1,wing_flap_hover:1,bite:1,claw_attack:1};
function sk3Load(k){const S=SK3[k];if(S.s)return;S.s=1;fetch(V('fp/'+S.file+'.txt')).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const D=skParse(b64buf(t));D.map=texLoader.load(V('fp/'+S.file+'.jpg'));D.map.encoding=THREE.sRGBEncoding;S.D=D;S.sc=S.h/D.h;S.q1=new THREE.Quaternion();S.q2=new THREE.Quaternion();S.s=2}).catch(()=>{S.s=0})}
function skMesh(D,emi,sc){const m=D.m,mat=new THREE.MeshStandardMaterial({map:D.map,skinning:true,roughness:.8,metalness:.05,emissive:emi,emissiveMap:D.map,emissiveIntensity:.6,side:THREE.DoubleSide});
 const mesh=new THREE.SkinnedMesh(D.g,mat),bones=m.bones.map(b=>{const o=new THREE.Bone();o.name=b.n;o.position.set(b.t[0],b.t[1],b.t[2]);o.quaternion.set(b.q[0],b.q[1],b.q[2],b.q[3]);o.scale.set(b.s[0],b.s[1],b.s[2]);return o});
 m.bones.forEach((b,i)=>{if(b.p<0)mesh.add(bones[i]);else bones[b.p].add(bones[i])});
 const inv=[];for(let i=0;i<bones.length;i++)inv.push(new THREE.Matrix4().fromArray(m.ibm,i*16));mesh.bind(new THREE.Skeleton(bones,inv),new THREE.Matrix4());mesh.frustumCulled=false;
 const g=new THREE.Group();g.add(mesh);g.scale.setScalar(sc);return{g,mesh,mat,bones,e:null,cur:null,t:0,prev:null,pt:0,fade:0,pa:[0,0,0],pb:[0,0,0]}}
// play clip 'want' on a skinned mesh (crossfading from the last one); rate scales the clock
function skAnim(R,D,q1,q2,loops,want,dt,rate){const C=D.clips,m=D.m,fps=m.fps;if(!C[want])want=C.idle?'idle':Object.keys(C)[0];if(want!==R.cur){R.prev=R.cur;R.pt=R.t;R.cur=want;R.t=0;R.fade=R.prev?1:0}
 R.t+=dt*(rate||1);R.pt+=dt;R.fade=Math.max(0,R.fade-dt/.2);const A=C[R.cur],B=R.fade>0&&R.prev?C[R.prev]:null,la=!!loops[R.cur],lb=!!loops[R.prev];
 for(let i=0;i<R.bones.length;i++){const b=m.bones[i];if(!skQ(A,fps,i,R.t,la,q1))q1.set(b.q[0],b.q[1],b.q[2],b.q[3]);if(B){if(!skQ(B,fps,i,R.pt,lb,q2))q2.set(b.q[0],b.q[1],b.q[2],b.q[3]);q1.slerp(q2,R.fade)}R.bones[i].quaternion.copy(q1)}
 const pa=skPel(A,fps,R.t,la,R.pa);if(B){const pb=skPel(B,fps,R.pt,lb,R.pb);for(let k=0;k<3;k++)pa[k]+=(pb[k]-pa[k])*R.fade}R.bones[m.pel||0].position.set(pa[0],pa[1],pa[2])}
function sk3Draw(dt){if(!G||!G.lg)return;const cam=players[0]&&players[0].cam;if(cam)cam.getWorldPosition(_v);const client=G.net==='client';
 for(const k in SK3){const S=SK3[k],list=G.enemies.filter(e=>!e.dead&&e.type===k);
  if(!list.length){for(const R of S.pool){R.e=null;R.g.visible=false}continue}sk3Load(k);if(S.s!==2)continue;
  list.sort((a,b)=>((a.x-_v.x)**2+(a.z-_v.z)**2)-((b.x-_v.x)**2+(b.z-_v.z)**2));
  const N=Math.min(list.length,quality==='high'?14:9),want=new Set(list.slice(0,N));
  for(const R of S.pool)if(R.e&&(!want.has(R.e)||R.e.dead||!G.enemies.includes(R.e))){R.e=null;R.g.visible=false}
  for(const e of want){if(S.pool.some(R=>R.e===e))continue;let R=S.pool.find(R=>!R.e);if(!R){if(S.pool.length>=N+4)continue;R=skMesh(S.D,S.emi,S.sc);scene.add(R.g);S.pool.push(R)}
   R.e=e;R.cur=null;R.yaw=e.rot||0;R.lx=e.x;R.lz=e.z;R.mv=0;R.hitT=0;R.rise=0;if(client&&e.riseT===undefined&&k!=='hdog'&&G.gens.some(g=>Math.hypot(g.x-e.x,g.z-e.z)<1.7))e.riseT=2.2;R.g.visible=true}
  for(const R of S.pool){const e=R.e;if(!e)continue;R.g.visible=true;R.g.position.set(e.x,0,e.z);
   const sp=Math.hypot(e.x-R.lx,e.z-R.lz)/Math.max(dt,1e-3);R.lx=e.x;R.lz=e.z;R.mv+=(sp-R.mv)*Math.min(1,dt*6);
   if(client&&e.riseT>0)e.riseT-=dt;
   R.yaw+=angD((e.rot||0)-R.yaw)*Math.min(1,dt*(client?6:12));R.g.rotation.y=R.yaw;
   if(e.flash>0&&R.hitT<=0)R.hitT=.3;R.hitT-=dt;
   let near=99;for(const p of players)if(p.alive)near=Math.min(near,Math.hypot(p.x-e.x,p.z-e.z));
   const fz=e.frz>0,run=k==='hdog'?R.mv>3.2:R.mv>2.4;
   const clip=e.riseT>0?'rise_from_ground':R.hitT>0?'hit':near<EDEF[k].r+1.5?S.atk:R.mv>.35?(run?'run':'walk'):'idle';
   skAnim(R,S.D,S.q1,S.q2,SK3LOOP,clip,fz?0:dt,clip==='walk'||clip==='run'?clamp(R.mv/(k==='hdog'?(run?6:2.6):(run?4.2:2.2)),.6,1.6):1);
   R.mat.emissive.setHex(e.flash>0?0xff3010:fz?0x3a6a90:S.emi)}}}
// ---------- Hellhacker himself
const HH={state:0,D:null,R:null,parts:null,partsState:0,q1:null,q2:null,knifeM:new THREE.Matrix4().fromArray([0.564002,-0.018976,-0.203819,0,-0.191236,0.16425,-0.544473,0,0.073015,0.576769,0.148347,0,0.058184,-0.014798,0.350437,1]),headC:[0,.89979,.05047],h:3.9,dt:.016};
const HHST=['sleep','laugh','walk','run','slash','heavy','chain','slide','break','rip','spin','idle'];
const HHCLIP={sleep:'idle',laugh:'laugh',walk:'walk',run:'run',slash:'slash',heavy:'heavy',chain:'slash',slide:'slide',break:'laugh',rip:'rip',spin:'spin',idle:'idle'};
const HHLOOP={idle:1,walk:1,run:1};
function hhLoad(){if(HH.state)return;HH.state=1;const get=n=>fetch(V('fp/'+n+'.txt')).then(r=>{if(!r.ok)throw 0;return r.text()}).then(b64buf);
 Promise.all([get('hellhacker'),get('hellhacker_parts')]).then(([a,b])=>{const D=skParse(a);D.map=texLoader.load(V('fp/hellhacker.jpg'));D.map.encoding=THREE.sRGBEncoding;HH.D=D;HH.parts=wmPart(b);
  const ct=texLoader.load(V('fp/cleaver.jpg'));ct.encoding=THREE.sRGBEncoding;HH.cmat=new THREE.MeshStandardMaterial({map:ct,metalness:.7,roughness:.45,emissive:0x220a06});HH.q1=new THREE.Quaternion();HH.q2=new THREE.Quaternion();HH.state=2}).catch(()=>{HH.state=0})}
function hhMake(){const D=HH.D,sc=HH.h/D.h,R=skMesh(D,0x3a0804,sc);R.mat.emissiveIntensity=.5;scene.add(R.g);
 R.head=R.bones.findIndex(b=>b.name==='Head');R.hand=R.bones.findIndex(b=>b.name==='RightHand');R.lhand=R.bones.findIndex(b=>b.name==='LeftHand');
 // the cleaver in his right hand
 const kn=new THREE.Mesh(HH.parts.cleaver,HH.cmat);kn.matrixAutoUpdate=false;kn.matrix.copy(HH.knifeM);kn.frustumCulled=false;if(R.hand>=0)R.bones[R.hand].add(kn);R.knife=kn;
 // his head, as its own piece for when he tears it off
 const hm=new THREE.Mesh(HH.parts.head,R.mat.clone());hm.material.skinning=false;hm.scale.setScalar(sc);hm.visible=false;hm.frustumCulled=false;scene.add(hm);R.headM=hm;
 // the thrown cleaver and its chain
 const fk=new THREE.Mesh(HH.parts.cleaver,HH.cmat);fk.scale.setScalar(sc*.6);fk.visible=false;scene.add(fk);R.flyK=fk;
 const ch=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1,6,1,true).translate(0,.5,0).rotateX(PI/2),new THREE.MeshStandardMaterial({color:0x2a2624,metalness:.8,roughness:.4}));ch.visible=false;scene.add(ch);R.chain=ch;
 R.sc=sc;HH.R=R;return R}
function spawnHellhacker(){const n=Math.max(1,players.filter(p=>!p.ai).length),A=G.arena,before=G.enemies.length;spawnEnemy('hellhacker',A.x,A.z);const e=G.enemies[before];if(!e)return;
 const s=G.start||A;Object.assign(e,{hp:1400*n,max:1400*n,cl:500*n,clMax:500*n,ph:1,rot:Math.atan2(s.x-A.x,s.z-A.z),bs:'sleep',bt:0,cd:2,home:{x:e.x,z:e.z},atk:0,hits:new Set(),headOff:false,ripCd:3,spinCd:4});G.boss=e;
 G.hh={globs:[],rings:[],fires:[],head:null,cleav:null,drag:null,pitT:5,dogT:3,dogs:0}}
function hhSet(e,s){e.bs=s;e.bt=0;e.hits=new Set();e.done=0}
function hhTarget(e){let b=null,bd=1e9;for(const q of players){if(!q.alive)continue;const d=Math.hypot(q.x-e.x,q.z-e.z)+(inArena(q,1)?0:40);if(d<bd){bd=d;b=q}}return b?{p:b,d:Math.hypot(b.x-e.x,b.z-e.z)}:null}
function hhFace(e,x,z,dt,k){const a=Math.atan2(x-e.x,z-e.z);e.rot+=angD(a-e.rot)*Math.min(1,dt*(k||6))}
function hhMove(e,dx,dz,s,dt){const l=Math.hypot(dx,dz)||1;e.x+=dx/l*s*dt;e.z+=dz/l*s*dt;collide(e,1.2);const A=G.arena,ax=e.x-A.x,az=e.z-A.z,d=Math.hypot(ax,az),m=A.r-1.4;if(d>m){e.x=A.x+ax/d*m;e.z=A.z+az/d*m}}
// damage: while his cleaver holds, hits break the cleaver (the first bar); when it shatters he laughs and his real, much bigger bar shows
function hhHurt(e,dmg,p){if(!G.tsAwake||e.bs==='break'||(e.bs==='laugh'&&e.intro))return true;
 if(e.ph===1){e.cl-=dmg;e.flash=.12;sfx('clang');if(e.cl<=0){e.cl=0;hhBreak(e)}return true}
 if(e.headOff)dmg*=2;e.hp-=dmg;e.flash=.12;sfx('hit');if(e.hp<=0)killEnemy(e,p);return true}
function hhBreak(e){hhSet(e,'break');e.ph=2;const H=G.hh;H.cleav=null;H.drag=null;G.flash=1;sfx('shock');
 const fx=Math.sin(e.rot),fz=Math.cos(e.rot);for(let k=0;k<4;k++)burst(e.x+fx*1.6,2.2,e.z+fz*1.6,k%2?0x9a9a9a:0xff6020,24,7);
 banner('His cleaver shatters!','Hellhacker laughs… now his true strength shows',3.5);for(const q of humans())rumble(q,700,1)}
function hhAI(e,dt){const H=G.hh||(G.hh={globs:[],rings:[],fires:[],head:null,cleav:null,drag:null,pitT:5,dogT:3,dogs:0});e.flash-=dt;
 if(!G.tsAwake){if(!players.some(q=>q.alive&&inArena(q,-2)))return;G.tsAwake=true;hhSet(e,'laugh');e.intro=1;sfx('drain');G.flash=Math.max(G.flash,.4);
  banner('Hellhacker','He who turned Aldric’s teacher to the dark. Break his cleaver!',4);for(const q of humans())rumble(q,600,1)}
 e.bt+=dt;e.cd-=dt;e.ripCd-=dt;e.spinCd-=dt;const n=hhTarget(e);if(!n)return;const tp=n.p,d=n.d,fx=Math.sin(e.rot),fz=Math.cos(e.rot),ph2=e.ph===2,rage=ph2&&e.hp<e.max*.5;
 for(const q of players){if(!q.alive)continue;const dx=q.x-e.x,dz=q.z-e.z,l=Math.hypot(dx,dz),m=1.3+q.H.rad;if(l<m&&l>1e-4){const nx=e.x+dx/l*m,nz=e.z+dz/l*m;if(!blockedAt(nx,nz,q.H.rad)){q.x=nx;q.z=nz}}}
 const hitCone=(R,deg,dmg)=>{for(const q of players){if(!q.alive||e.hits.has(q))continue;const dx=q.x-e.x,dz=q.z-e.z,l=Math.hypot(dx,dz);if(l>R)continue;if(l>1.5&&(dx*fx+dz*fz)/l<Math.cos(deg*PI/180))continue;e.hits.add(q);hurtPlayer(q,dmg);uniPush(q,dx,dz,2.5);rumble(q,300,1)}};
 switch(e.bs){
  case 'laugh':if(e.bt>(e.intro?3:4.8)){e.intro=0;hhSet(e,'walk')}return;
  case 'break':if(e.bt>4.8){hhSet(e,'walk');e.ripCd=1.5;banner('Break his body now!','When he throws his head, his neck is open: every hit counts double',3)}return;
  case 'slash':if(e.bt<1.1)hhFace(e,tp.x,tp.z,dt,7);if(e.bt>1.3&&e.bt<1.7)hitCone(5.4,70,ph2?26:34);if(e.bt>2.35){hhSet(e,'walk');e.cd=rage?.45:.8}return;
  case 'heavy':if(e.bt<1.2)hhFace(e,tp.x,tp.z,dt,5);if(e.bt>1.7&&!e.done){e.done=1;const sx=e.x+fx*2.6,sz=e.z+fz*2.6;H.rings.push({x:sx,z:sz,r:.5,max:9,hit:new Set()});burst(sx,.4,sz,0xff5020,30,8);sfx('shock');G.flash=Math.max(G.flash,.3);
    for(const q of players){if(!q.alive)continue;const dx=q.x-sx,dz=q.z-sz,l=Math.hypot(dx,dz);if(l<3.3){hurtPlayer(q,ph2?36:46);uniPush(q,dx,dz,4);rumble(q,500,1)}}}
   if(e.bt>2.45){hhSet(e,'walk');e.cd=rage?.5:.9}return;
  case 'chain':if(e.bt<.85)hhFace(e,tp.x,tp.z,dt,8);
   if(e.bt>.85&&!e.done){e.done=1;const l=Math.max(1,d),lead=Math.min(l/24,.8);const tx=tp.x+(tp.vx||0)*lead,tz=tp.z+(tp.vz||0)*lead,dx=tx-e.x,dz=tz-e.z,dl=Math.hypot(dx,dz)||1;H.cleav={x:e.x+fx*1.2,y:2.4,z:e.z+fz*1.2,vx:dx/dl*24,vz:dz/dl*24,out:true,t:0,spin:0};sfx('swing')}
   if(e.done&&!H.cleav&&!H.drag&&e.bt>1.4){hhSet(e,'walk');e.cd=.7}if(e.bt>5){H.cleav=null;H.drag=null;hhSet(e,'walk')}return;
  case 'slide':{const t=e.bt;if(t<1.3){hhFace(e,tp.x,tp.z,dt,5);hhMove(e,fx,fz,7.5,dt)}else if(t<3.2){const s=10*(1-(t-1.3)/1.9);hhMove(e,fx,fz,Math.max(0,s),dt);if(Math.random()<.6)burst(e.x,.2,e.z,0x8a6a5a,2,2)}
   for(const q of players){if(!q.alive||e.hits.has(q))continue;const dx=q.x-e.x,dz=q.z-e.z;if(Math.hypot(dx,dz)<2.1){e.hits.add(q);hurtPlayer(q,30);uniPush(q,dx+fx,dz+fz,6);rumble(q,500,1)}}
   if(t>3.9){hhSet(e,'walk');e.cd=.6}return}
  case 'rip':if(e.bt<1.2)hhFace(e,tp.x,tp.z,dt,6);if(e.bt>1.35&&!e.headOff){e.headOff=true;sfx('drain');G.flash=Math.max(G.flash,.2)}
   if(e.bt>2.05&&!e.done){e.done=1;const hx=e.x+fx*.9,hz=e.z+fz*.9,dx=tp.x-hx,dz=tp.z-hz,dl=Math.hypot(dx,dz)||1;H.head={x:hx,y:3.6,z:hz,vx:dx/dl*7,vy:1.5,vz:dz/dl*7,st:'spin',t:0,yaw:e.rot,p:tp,hp:6};sfx('swing');
    for(const q of humans())pmsg(q,'He threw his head! Shoot it before it bites')}
   if(e.bt>3.6){hhSet(e,'walk');e.cd=.6}return;
  case 'spin':hhMove(e,tp.x-e.x,tp.z-e.z,2.4,dt);e.tick=(e.tick||0)-dt;if(e.tick<=0){e.tick=.35;for(const q of players){if(!q.alive)continue;const dx=q.x-e.x,dz=q.z-e.z;if(Math.hypot(dx,dz)<3.7){hurtPlayer(q,16);uniPush(q,dx,dz,2.2)}}}
   if(Math.random()<.5)spark(e.x+rf(-2,2),rf(1,3),e.z+rf(-2,2),0xff5020,.5);if(e.bt>4.9){hhSet(e,'walk');e.cd=.8;e.spinCd=14}return;
  default:{// walk / run toward the nearest hero, then pick a move
   const far=d>10;if(e.bs!==(far?'run':'walk')){e.bs=far?'run':'walk'}hhFace(e,tp.x,tp.z,dt,5);if(d>3.6)hhMove(e,tp.x-e.x,tp.z-e.z,far?5.2:2.6,dt);
   if(e.cd>0)return;const r=Math.random();
   if(ph2&&!e.headOff&&!H.head&&e.ripCd<=0&&r<.45&&d<16)hhSet(e,'rip');
   else if(rage&&e.spinCd<=0&&d<9&&r<.6)hhSet(e,'spin');
   else if(d<4.8)hhSet(e,r<.6?'slash':'heavy');
   else if(!ph2&&d>8&&d<20&&r<.5)hhSet(e,'chain');
   else if(d>7&&r<.4)hhSet(e,'slide');
   else e.cd=.4}}}
// hazards, the flying head, the cleaver on its chain, the lava pits (host runs them; everyone sees them)
function hhTick(dt){if(!G.hell)return;const H=G.hh,host=G.net!=='client',e=G.boss&&G.boss.type==='hellhacker'&&!G.boss.dead?G.boss:null;
 // pits burn whoever steps in
 for(const pt of G.hpits||[]){if(pt.light)pt.light.intensity=2+Math.sin(G.time*3+pt.x)*.4;if(Math.random()<dt*6)spark(pt.x+rf(-1,1),.4,pt.z+rf(-1,1),Math.random()<.5?0xff5010:0xffa040,.7);
  for(const q of players){if(!q.alive||q.flyT>0||(!host&&!q.local))continue;if(Math.hypot(q.x-pt.x,q.z-pt.z)<pt.r){if(G.time-(q.lavaT||-9)>.3){q.lavaT=G.time;if(host)hurtPlayer(q,10);burst(q.x,.4,q.z,0xff6010,5,2.5)}if(q.local&&!q.ai&&G.time-(q.lavaMsg||-99)>15){q.lavaMsg=G.time;pmsg(q,'Lava! Get out, it burns')}}}}
 if(!host||!H)return;
 // rings from his slam
 for(const r of H.rings){r.r+=14*dt;for(const q of players){if(!q.alive||r.hit.has(q)||q.flyT>0)continue;const l=Math.hypot(q.x-r.x,q.z-r.z);if(Math.abs(l-r.r)<.8){r.hit.add(q);hurtPlayer(q,18);rumble(q,250,.8)}}}H.rings=H.rings.filter(r=>r.r<r.max);
 // lava blobs thrown from the pits
 for(const g of H.globs){g.x+=g.vx*dt;g.z+=g.vz*dt;g.y+=g.vy*dt;g.vy-=14*dt;if(g.y<=.2){g.dead=1;burst(g.x,.4,g.z,0xff5010,26,7);burst(g.x,1,g.z,0xffb040,10,4);sfx('lavahit');H.fires.push({x:g.x,z:g.z,t:3.2});
   for(const q of players){if(!q.alive)continue;const l=Math.hypot(q.x-g.x,q.z-g.z);if(l<2.5){hurtPlayer(q,26);rumble(q,300,.8)}}}}H.globs=H.globs.filter(g=>!g.dead);
 for(const f of H.fires){f.t-=dt;for(const q of players){if(!q.alive||q.flyT>0)continue;if(Math.hypot(q.x-f.x,q.z-f.z)<1.5&&G.time-(q.fireT||-9)>.5){q.fireT=G.time;hurtPlayer(q,8)}}}H.fires=H.fires.filter(f=>f.t>0);
 if(!e||!G.tsAwake)return;
 // pits spit lava blobs into the arena, and hell dogs climb out of them
 const pits=G.hpits||[];H.pitT-=dt;if(pits.length&&H.pitT<=0){H.pitT=e.ph===2?rf(3.5,5.5):rf(5,7.5);const pt=pits[rnd(pits.length)],tg=players.filter(q=>q.alive&&inArena(q,0));const nb=1+(Math.random()<.5?1:0);
  for(let k=0;k<nb;k++){const q=tg.length?tg[rnd(tg.length)]:null,tx=q?q.x+rf(-1.5,1.5):G.arena.x+rf(-6,6),tz=q?q.z+rf(-1.5,1.5):G.arena.z+rf(-6,6),tt=1.3;H.globs.push({x:pt.x,y:.6,z:pt.z,vx:(tx-pt.x)/tt,vy:14*tt/2,vz:(tz-pt.z)/tt})}
  burst(pt.x,.6,pt.z,0xff6010,20,6);sfx('lob')}
 H.dogT-=dt;if(pits.length&&H.dogT<=0){H.dogT=rf(7,10);const n=Math.max(1,players.filter(p=>!p.ai).length),live=G.enemies.filter(o=>!o.dead&&o.type==='hdog'&&inArena(o,2)).length;
  if(live<2+n){const pt=pits[rnd(pits.length)],b=G.enemies.length;spawnEnemy('hdog',pt.x,pt.z);const o=G.enemies[b];if(o){o.riseT=0;burst(pt.x,.8,pt.z,0xff5010,24,6);if(!H.dogs++)for(const q of humans())pmsg(q,'Hell dogs are climbing out of the lava!')}}}
 // the cleaver on its chain: flies out, drags whoever it hits back to him
 const C=H.cleav;if(C){C.t+=dt;C.spin+=dt*16;const hx=e.x+Math.sin(e.rot)*1.2,hz=e.z+Math.cos(e.rot)*1.2;
  if(C.out){C.x+=C.vx*dt;C.z+=C.vz*dt;if(blockedAt(C.x,C.z,.3)||C.t>.85)C.out=false;
   for(const q of players){if(!q.alive)continue;if(Math.hypot(q.x-C.x,q.z-C.z)<1.3){hurtPlayer(q,22);H.drag={p:q,t:1};C.out=false;sfx('clang');pmsg(q,'The chain has you!');rumble(q,600,1);break}}}
  else{const dx=hx-C.x,dz=hz-C.z,l=Math.hypot(dx,dz);if(l<1.4){H.cleav=null}else{const s=Math.min(l,26*dt);C.x+=dx/l*s;C.z+=dz/l*s}}}
 const Dg=H.drag;if(Dg){Dg.t-=dt;const q=Dg.p;if(!q.alive||Dg.t<=0)H.drag=null;else{const dx=e.x-q.x,dz=e.z-q.z,l=Math.hypot(dx,dz);if(l<3.2)H.drag=null;else{const s=Math.min(l-3,16*dt),nx=q.x+dx/l*s,nz=q.z+dz/l*s;if(!blockedAt(nx,nz,q.H.rad)){q.x=nx;q.z=nz}if(H.cleav){H.cleav.x=q.x;H.cleav.z=q.z}}}}
 // the head: spins, straightens to face its target, flies at them and latches on to drink their life
 const Hd=H.head;if(Hd){Hd.t+=dt;
  if(Hd.st==='spin'){Hd.x+=Hd.vx*dt;Hd.z+=Hd.vz*dt;Hd.y=Math.max(1.6,Hd.y+Hd.vy*dt);Hd.vy-=3*dt;Hd.yaw+=dt*18;if(Hd.t>.75)Hd.st='home'}
  else if(Hd.st==='home'){let p=Hd.p;if(!p||!p.alive){const nn=hhTarget(Hd);p=Hd.p=nn&&nn.p}if(!p){Hd.st='back'}else{const dx=p.x-Hd.x,dz=p.z-Hd.z,dy=2.0-Hd.y,l=Math.hypot(dx,dz)||1;const a=Math.atan2(dx,dz);Hd.yaw+=angD(a-Hd.yaw)*Math.min(1,dt*8);const s=8.5;Hd.x+=dx/l*s*dt;Hd.z+=dz/l*s*dt;Hd.y+=dy*Math.min(1,dt*3);
    if(l<1.1){Hd.st='latch';Hd.t=0;sfx('drain');pmsg(p,'His head has you! Drink a potion or get your team to shoot it off');for(const q of players)if(q!==p&&q.alive)pmsg(q,'Shoot the head off '+p.H.name+'!');rumble(p,800,1)}if(Hd.t>7)Hd.st='back'}}
  else if(Hd.st==='latch'){const p=Hd.p;if(!p||!p.alive){Hd.st='back'}else{Hd.x=p.x;Hd.z=p.z;Hd.y=2.05;Hd.yaw=p.yaw+PI;const am=14*dt;hurtPlayer(p,am);if(e)e.hp=Math.min(e.max,e.hp+5*dt*Math.max(1,players.filter(q=>!q.ai).length));if(Math.random()<.4)spark(p.x,1.6,p.z,0xff2020,.4);if(Hd.t>14)Hd.st='back'}}
  else if(Hd.st==='back'){if(!e){H.head=null}else{const tx=e.x,tz=e.z,ty=3.55,dx=tx-Hd.x,dz=tz-Hd.z,dy=ty-Hd.y,l=Math.hypot(dx,dz,dy);Hd.yaw+=dt*10;if(l<.6){H.head=null;e.headOff=false;e.ripCd=9;burst(e.x,3.5,e.z,0xff3010,14,4);sfx('drain')}else{const s=Math.min(l,13*dt);Hd.x+=dx/l*s;Hd.z+=dz/l*s;Hd.y+=dy/l*s}}}}}
function hhHeadOff(why){const Hd=G.hh&&G.hh.head;if(!Hd||Hd.st==='back')return;const p=Hd.p;Hd.st='back';Hd.t=0;burst(Hd.x,Hd.y,Hd.z,0xffe0a0,20,5);sfx('clang');if(p&&why)pmsg(p,why==='potion'?'The potion burns him off you!':'Your team shot the head off!')}
// a shot near the flying or latched head knocks it about; six hits send it back
function hhHeadShot(b){const Hd=G.hh&&G.hh.head;if(!Hd||Hd.st==='back')return false;if(Hd.st==='latch'&&b.owner===Hd.p)return false;if(Math.hypot(b.x-Hd.x,b.z-Hd.z)>.9+b.r||Math.abs((b.y||1.4)-Hd.y)>1.1)return false;
 Hd.hp-=1;burst(Hd.x,Hd.y,Hd.z,0xff5030,8,3);sfx('hit');if(Hd.hp<=0)hhHeadOff('shot');return true}
function hhDown(e){G.exitLocked=false;if(G.exit&&G.exit.g)G.exit.g.visible=true;const H=G.hh;if(H){H.globs=[];H.rings=[];H.head=null;H.cleav=null;H.drag=null}G.flash=1;sfx('shock');
 for(let k=0;k<6;k++)burst(e.x+rf(-1.5,1.5),rf(.5,4),e.z+rf(-1.5,1.5),k%2?0xff3010:0xffb040,30,9);
 for(const o of G.enemies)if(!o.dead&&o!==e&&EDEF[o.type].sk3&&inArena(o,3)){o.dead=true;burst(o.x,1,o.z,EDEF[o.type].burst,14,6)}
 HH.boom={x:e.x,z:e.z,t:0,lg:G.lg};banner('Hellhacker is destroyed!','The exit has opened in the middle of his lair',4);for(const q of humans())rumble(q,900,1)}
// ---------- drawing him (host from the boss, clients from the snapshot)
function hhSnapB(e){const H=G.hh||{},Hd=H.head,C=H.cleav;return[HHST.indexOf(e.bs),Math.round(clamp(e.ph===1?e.cl/e.clMax:e.hp/e.max,0,1)*1000),e.ph,Math.round(Math.min(e.bt,9)*100),Math.round(e.x*10),Math.round(e.z*10),Math.round(e.rot*100),e.headOff?1:0,
 Hd?['spin','home','latch','back'].indexOf(Hd.st)+1:0,Hd?Math.round(Hd.x*10):0,Hd?Math.round(Hd.y*10):0,Hd?Math.round(Hd.z*10):0,Hd?Math.round(Hd.yaw*100):0,C?1:0,C?Math.round(C.x*10):0,C?Math.round(C.z*10):0]}
function hhSnapH(){const H=G.hh;return{g:H.globs.slice(0,12).map(g=>[Math.round(g.x*10),Math.round(g.y*10),Math.round(g.z*10)]),r:H.rings.map(r=>[Math.round(r.x*10),Math.round(r.z*10),Math.round(r.r*10)]),f:H.fires.slice(0,12).map(f=>[Math.round(f.x*10),Math.round(f.z*10)])}}
function hhView(){if(G.net!=='client'){const e=G.boss;if(!e||e.dead||e.type!=='hellhacker')return null;const H=G.hh||{},Hd=H.head,C=H.cleav;return{bs:e.bs,bt:e.bt,ph:e.ph,x:e.x,z:e.z,rot:e.rot,headOff:e.headOff,hd:Hd?{st:Hd.st,x:Hd.x,y:Hd.y,z:Hd.z,yaw:Hd.yaw}:null,cl:C?{x:C.x,z:C.z}:null,awake:G.tsAwake}}
 const N=G.tsNet;if(!N||N.length<16)return null;const o=HH.nv||(HH.nv={x:N[4]/10,z:N[5]/10,rot:N[6]/100});const k=Math.min(1,HH.dt*10);o.x+=(N[4]/10-o.x)*k;o.z+=(N[5]/10-o.z)*k;o.rot+=angD(N[6]/100-o.rot)*k;
 o.bs=HHST[N[0]]||'idle';if(o.bs!==o.lbs||N[3]/100<(o.lbt||0)-.3){o.lbs=o.bs;o.bt=N[3]/100}else o.bt=Math.max(o.bt+HH.dt,N[3]/100-.2);o.lbt=N[3]/100;o.ph=N[2];o.headOff=!!N[7];
 o.hd=N[8]?{st:['spin','home','latch','back'][N[8]-1],x:N[9]/10,y:N[10]/10,z:N[11]/10,yaw:N[12]/100}:null;o.cl=N[13]?{x:N[14]/10,z:N[15]/10}:null;o.awake=N[0]!==0;return o}
function hhDraw(dt){HH.dt=dt;if(!G.lg||!G.hell){if(HH.R){HH.R.g.visible=false;HH.R.headM.visible=false;HH.R.flyK.visible=false;HH.R.chain.visible=false}return}
 if(HH.boom&&HH.boom.lg!==G.lg)HH.boom=null;const B=HH.boom;if(B){B.t+=dt;if(B.t<1.4&&Math.random()<dt*20)burst(B.x+rf(-2,2),rf(.5,4.5),B.z+rf(-2,2),Math.random()<.5?0xff3010:0xffb040,10,6);if(B.t<2)GL.halo.add(B.x,2.5,B.z,1,.4,.1)}
 const v=hhView();hhLoad();if(HH.state!==2)return;const R=HH.R||hhMake();
 if(!v){R.g.visible=false;R.headM.visible=false;R.flyK.visible=false;R.chain.visible=false;return}
 R.g.visible=true;R.g.position.set(v.x,0,v.z);R.g.rotation.y=v.rot;
 const clip=HHCLIP[v.bs]||'idle',lp=!!HHLOOP[clip];if(clip!==R.cur){R.prev=R.cur;R.pt=R.t;R.cur=clip;R.fade=R.prev?1:0}
 R.t=lp?(v.bs==='run'?G.time*1.1:G.time*.95):v.bt;R.pt+=dt;R.fade=Math.max(0,R.fade-dt/.2);
 {const D=HH.D,C=D.clips,m=D.m,fps=m.fps,A=C[clip],Pc=R.fade>0&&R.prev?C[R.prev]:null,q1=HH.q1,q2=HH.q2;
  for(let i=0;i<R.bones.length;i++){const b=m.bones[i];if(!skQ(A,fps,i,R.t,lp,q1))q1.set(b.q[0],b.q[1],b.q[2],b.q[3]);if(Pc){if(!skQ(Pc,fps,i,R.pt,!!HHLOOP[R.prev],q2))q2.set(b.q[0],b.q[1],b.q[2],b.q[3]);q1.slerp(q2,R.fade)}R.bones[i].quaternion.copy(q1)}
  const pa=skPel(A,fps,R.t,lp,R.pa);if(Pc){const pb=skPel(Pc,fps,R.pt,!!HHLOOP[R.prev],R.pb);for(let k=0;k<3;k++)pa[k]+=(pb[k]-pa[k])*R.fade}R.bones[m.pel||0].position.set(pa[0],pa[1],pa[2])}
 const e=G.net!=='client'?G.boss:null;R.mat.emissiveIntensity=e&&e.flash>0?1.1:v.ph===2?.65+Math.sin(G.time*6)*.1:.5;R.mat.emissive.setHex(e&&e.flash>0?0xff4020:0x3a0804);
 R.knife.visible=v.ph===1&&!v.cl;
 const hb=R.head>=0?R.bones[R.head]:null;if(hb)hb.scale.setScalar(v.headOff?.001:1);
 // the head in his hands while he tears it off, then flying, latched, or coming back
 const hm=R.headM;hm.visible=false;
 if(v.headOff&&v.bs==='rip'&&v.bt<2.1&&R.hand>=0&&R.lhand>=0){R.g.updateMatrixWorld(true);R.bones[R.hand].getWorldPosition(_uv);R.bones[R.lhand].getWorldPosition(_uv2);hm.position.set((_uv.x+_uv2.x)/2,(_uv.y+_uv2.y)/2+.25,(_uv.z+_uv2.z)/2);hm.rotation.set(0,v.rot,0);hm.visible=true}
 else if(v.hd){hm.position.set(v.hd.x,v.hd.y,v.hd.z);hm.rotation.set(v.hd.st==='latch'?.4:0,v.hd.yaw,0);hm.visible=true;GL.halo.add(v.hd.x,v.hd.y,v.hd.z,.5,.1,.05);if(Math.random()<.5)spark(v.hd.x+rf(-.3,.3),v.hd.y-.3,v.hd.z+rf(-.3,.3),0xff2010,.4)}
 // the thrown cleaver and its chain back to his hand
 if(v.cl&&R.hand>=0){R.g.updateMatrixWorld(true);R.bones[R.hand].getWorldPosition(_uv);const k=R.flyK;k.visible=true;k.position.set(v.cl.x,2.2,v.cl.z);k.rotation.set(G.time*14,v.rot,PI/2);
  const c=R.chain,dx=v.cl.x-_uv.x,dy=2.2-_uv.y,dz=v.cl.z-_uv.z,l=Math.hypot(dx,dy,dz);c.visible=true;c.position.copy(_uv);c.scale.set(1,1,l);c.lookAt(v.cl.x,2.2,v.cl.z)}else{R.flyK.visible=false;R.chain.visible=false}
 // his rage glow, and embers off him in the second half
 if(v.ph===2&&Math.random()<.5)spark(v.x+rf(-1,1),rf(1.5,3.8),v.z+rf(-1,1),Math.random()<.5?0xff3010:0xffa040,.6);
 // hazards
 const Hn=G.net==='client'?G.hhNet:G.hh;let ri=0;
 if(Hn){for(const r of Hn.rings||[]){const m=hhRing(ri++);m.visible=true;m.position.set(r.x,.06,r.z);m.scale.setScalar(r.r);m.material.opacity=.85*(1-r.r/9)+.1}
  for(const g of Hn.globs||[]){GL.orb.add(g.x,g.y,g.z,1,.4,.05);if(Math.random()<.6)spark(g.x,g.y,g.z,0xff6010,.4)}
  for(const f of Hn.fires||[]){GL.flame.add(f.x+rf(-.3,.3),.4,f.z+rf(-.3,.3),1,.5,.15);if(Math.random()<.2)spark(f.x+rf(-.6,.6),.4,f.z+rf(-.6,.6),0xff7020,.5)}}
 for(;ri<(HH.rings||[]).length;ri++)HH.rings[ri].visible=false}
function hhRing(i){const L=HH.rings||(HH.rings=[]);if(!L[i]){const m=new THREE.Mesh(new THREE.RingGeometry(.85,1,48,1),new THREE.MeshBasicMaterial({color:0xff5a18,transparent:true,opacity:.8,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));m.rotation.x=-PI/2;scene.add(m);L[i]=m}return L[i]}
function hhUnH(o){return{globs:(o.g||[]).map(a=>({x:a[0]/10,y:a[1]/10,z:a[2]/10})),rings:(o.r||[]).map(a=>({x:a[0]/10,z:a[1]/10,r:a[2]/10})),fires:(o.f||[]).map(a=>({x:a[0]/10,z:a[1]/10}))}}

//__DBG__
}
