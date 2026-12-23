// Start page: a mosaic of small abstract loops, one idea of the project each. Everything repeats every LOOP ms without a visible seam.
{
const LOOP=12000,TAU=Math.PI*2,OR='#f0833f',BL='#7aa2ff',TE='#0b6f75',PU='#b9a5ee',CR='#ece7db',DK='#17181b',YE='#f0c15c',NV='#1f2c5c';
const home=document.getElementById('home'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,ez=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,cl=x=>Math.max(0,Math.min(1,x)),fr=x=>x-Math.floor(x);
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU);g.fill()},rr=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
// first f of a polyline's length; returns the point reached
function part(g,P,f0,f1){let T=0;const S=[];for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);S.push(d);T+=d}const at=d=>{let i=0;while(i<S.length-1&&d>S[i])d-=S[i++];const u=S[i]?d/S[i]:0;return[P[i][0]+(P[i+1][0]-P[i][0])*u,P[i][1]+(P[i+1][1]-P[i][1])*u,i]};
 const a=at(f0*T),b=at(f1*T);g.beginPath();g.moveTo(a[0],a[1]);for(let i=a[2]+1;i<=b[2];i++)g.lineTo(P[i][0],P[i][1]);g.lineTo(b[0],b[1]);g.stroke();return b}
const V={
// one depot, many doors: paths leave the centre, a door lights up, the path is pulled back
depot(g,w,h,p){const n=9,s=Math.min(w,h)/(n+.6),cx=w/2,cy=h/2,nx=Math.ceil(w/s/2),ny=Math.ceil(h/s/2);for(let i=-nx;i<=nx;i++)for(let j=-ny;j<=ny;j++)dot(g,cx+i*s,cy+j*s,s*.055,'#17181b88');
 const R=[[[0,-2],[3,-2],[3,-3]],[[-2,0],[-2,3],[-4,3]],[[0,3],[2,3],[2,4]],[[-1,0],[-1,-3],[-3,-3]],[[2,0],[2,1],[4,1]],[[0,1],[-1,1],[-1,4]],[[1,0],[1,-4]],[[-3,0],[-3,-1],[-4,-1]]];
 g.lineCap=g.lineJoin='round';g.lineWidth=s*.17;R.forEach((r,i)=>{const q=fr(p*2-i/8);if(q>.62)return;const P=[[0,0],...r].map(a=>[cx+a[0]*s,cy+a[1]*s]),e=P[P.length-1],o=ez(cl(q/.24)),b=ez(cl((q-.36)/.26)),k=Math.sin(cl((q-.2)/.34)*Math.PI);
  dot(g,e[0],e[1],s*.52*k,CR);g.strokeStyle=DK;if(o-b>.005){const t=part(g,P,0,b?1-b:o);dot(g,t[0],t[1],s*.2,DK)}});
 const z=s*(.62+.05*Math.sin(p*TAU*8));rr(g,cx-z/2,cy-z/2,z,z,s*.1,CR)},
// three rhythms on one clock, never in step
dial(g,w,h,p){const x=w/2,y=h/2,R=Math.min(w,h)*.4;g.lineCap='round';[[1,NV,0,.62],[.68,TE,-.16,.46],[.36,OR,-.36,.34]].forEach(([r,c,o,l],i)=>{const a=(p+o)*TAU,q=(l+.1*Math.sin(p*TAU*2+i*2))*TAU;g.lineWidth=R*.21;g.strokeStyle='#17181b14';g.beginPath();g.arc(x,y,R*r,0,TAU);g.stroke();g.strokeStyle=c;g.beginPath();g.arc(x,y,R*r,a-q,a);g.stroke()});dot(g,x,y,R*.07,DK)},
// staying home rises straight; the courier zigzags; they meet once
meet(g,w,h,p){const m=h*.1,N=9,cx=w*.5,P=[],a=Math.min(w*.32,h*.34);for(let i=0;i<=N;i++)P.push([cx-a*.75+(i===5?a*.75:(i%2?1:-1)*a*(.35+.12*(i%3))-a*.1),h-m-(h-2*m)*i/N]);const S=[[cx,h-m],[cx,m]],f=ez(cl(p/.6)),b=ez(cl((p-.72)/.26));g.lineCap=g.lineJoin='round';
 g.lineWidth=Math.min(w,h)*.028;g.strokeStyle=CR;if(f>b)part(g,S,b,f);g.strokeStyle=OR;if(f>b){const t=part(g,P,b,f);dot(g,t[0],t[1],g.lineWidth*1.25,OR)}
 const k=cl((p-.36)/.2),o=1-cl((p-.7)/.1);if(k>0&&o>0){const[x,y]=P[5];g.lineWidth*=.6;g.globalAlpha=o;g.strokeStyle=CR;g.beginPath();g.arc(x,y,a*.32*ez(k),0,TAU);g.stroke();dot(g,x,y,a*.1*ez(k),CR);g.globalAlpha=1}},
// a belief is struck out and turned over
card(g,w,h,p){const q=fr(p*2),H=Math.min(h*.72,w*1.02),W=H*.7,t=ez(cl((q-.34)/.16))+ez(cl((q-.84)/.16)),c=Math.cos(t*Math.PI),back=c<0;g.save();g.translate(w/2,h/2);g.rotate(-.1+.05*Math.sin(p*TAU));g.scale(Math.max(.02,Math.abs(c)),1);rr(g,-W/2,-H/2,W,H,W*.1,back?DK:CR);
 if(back){const s=1+.06*Math.sin(p*TAU*4);dot(g,0,0,W*.26*s,OR);dot(g,W*.12,-W*.1,W*.17*s,YE)}else{g.fillStyle=BL;g.beginPath();g.ellipse(0,0,W*.34,H*.39,-.42,0,TAU);g.fill();const f=ez(cl((q-.08)/.18));g.strokeStyle=DK;g.lineCap='round';g.lineWidth=W*.055;if(f>0&&q<.5){g.beginPath();g.moveTo(-W*.3,0);g.lineTo(-W*.3+W*.6*f,0);g.stroke()}}g.restore()},
// windows go dark, one light keeps moving
sleep(g,w,h,p){const nx=5,ny=Math.max(4,Math.round(5*h/w)),s=Math.min(w/(nx+1),h/(ny+1)),x0=(w-s*(nx-1))/2,y0=(h-s*(ny-1))/2;for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const d=((i*7+j*11)%13)/13*.3,o=ez(cl((p-.08-d)/.07))-ez(cl((p-.6-d)/.07)),z=s*.5;g.globalAlpha=1-.87*o;rr(g,x0+i*s-z/2,y0+j*s-z/2,z,z,z*.14,CR);g.globalAlpha=1}
 const P=[];for(let j=0;j<=ny;j++){const y=y0+(j-.5)*s;P.push(...(j%2?[[x0+(nx-.5)*s,y],[x0-.5*s,y]]:[[x0-.5*s,y],[x0+(nx-.5)*s,y]]))}g.strokeStyle=OR;g.lineCap=g.lineJoin='round';g.lineWidth=s*.12;const f=p<.5?ez(p*2):1-ez(p*2-1),t=part(g,P,Math.max(0,f-.07),Math.min(1,f+.0001));dot(g,t[0],t[1],s*.17,OR)},
// the city's day and the courier's day: the same wave, late
wave(g,w,h,p){const f=(o,a,y)=>{g.beginPath();g.moveTo(0,h);for(let x=0;x<=w+4;x+=4)g.lineTo(x,y-a*Math.pow(.5+.5*Math.sin((x/w*1.5-p*2+o)*TAU),1.6));g.lineTo(w+4,h);g.fill()};const X=w*.5,v=(o,a,y)=>y-a*Math.pow(.5+.5*Math.sin((.75-p*2+o)*TAU),1.6);g.fillStyle=CR;f(0,h*.5,h*.82);dot(g,X,v(0,h*.5,h*.82),h*.045,DK);g.fillStyle=OR;f(-.3,h*.42,h*.94);dot(g,X,v(-.3,h*.42,h*.94),h*.045,YE)},
// work and stopping: the pauses between the bars open and close
pause(g,w,h,p){const n=11,q=w/n;for(let i=0;i<n;i++){const s=.5+.5*Math.sin(p*TAU*2+i*1.9),u=.16+.66*s,H=h*(.34+.36*(.5+.5*Math.sin(p*TAU+i*.7)));rr(g,i*q+q*(1-u)/2,h/2-H/2,q*u,H,Math.min(q*u/2,6),i===5?OR:DK)}}};
const C=[...home.querySelectorAll('canvas')].map(c=>({c,g:c.getContext('2d'),f:V[c.dataset.v]}));let vis=false,raf=0,t0=performance.now();
function draw(p){const d=Math.min(2,devicePixelRatio||1);for(const {c,g,f} of C){const w=c.clientWidth,h=c.clientHeight;if(!w)continue;const W=Math.round(w*d),H=Math.round(h*d);if(c.width!==W||c.height!==H){c.width=W;c.height=H}g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);f(g,w,h,p)}}
function tick(n){raf=0;if(!vis)return;draw(fr((n-t0)/LOOP));raf=requestAnimationFrame(tick)}
window.homeView={show(v){vis=v;if(!v){cancelAnimationFrame(raf);raf=0}else if(still)requestAnimationFrame(()=>draw(.3));else if(!raf)raf=requestAnimationFrame(tick)},
 lang(l){document.getElementById('hh').textContent=l==='tr'?'Kenti yeniden öğrenmek':'Relearning the city';document.getElementById('hp').textContent=l==='tr'?'Kentin ritmini kim tutar?':"Who keeps the city's rhythm?"}};
if(still)addEventListener('resize',()=>vis&&draw(.3));
}
