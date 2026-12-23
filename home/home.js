// Start page: one simulated courier day on Akat's streets, with four small moving pictures that open the site's sections.
// t runs in seconds from 08:00 to 02:00 (64800). Data: home/home.json (P nodes in metres from the depot, E edges, T courier legs, D half-hourly dial).
{
const $=i=>document.getElementById(i),END=64800,cv=$('hmap'),g=cv.getContext('2d'),heat=document.createElement('canvas'),h=heat.getContext('2d'),base=document.createElement('canvas'),b=base.getContext('2d');
const TX={tr:{h:'Kenti yeniden öğrenmek',p:'Kent uyurken kim yolda? Bir kuryelik gününü izle ya da haritaya dokunup sipariş ver.',on:'kurye yolda',km:'km sürüldü',play:'Oynat',pause:'Durdur',time:'Günün saati',map:'Akat sokaklarında simüle edilmiş kurye hareketi. Dokununca depodan o noktaya bir kurye yola çıkar.',src:'Kurye verisi simülasyondur · araç ve insan ritmi: İBB Açık Veri, 2024 · sokaklar: OpenStreetMap',go:'Siparişin yola çıktı',done:'Siparişin için kurye {} km sürdü',
  t:[['Zihin haritası','Aynı saat, üç ayrı ritim'],['Video','Bir kuryenin zikzak günü'],['Unlearning Cards','Bir inanış, bir yeni okuma'],['Oyun','Dört kart çek, kenti oku']],dep:'Depo',far:'uzaklık',
  c:[['Tek bir saat vardır.','Mahalle ve kurye farklı saatlerle çalışır.'],['Konut sokakları sakindir.','Siparişlerin çoğu konut sokaklarına gider.'],['Teslimat tek yönlüdür.','Dönüş yolu da emektir.'],['İstanbul hiç uyumaz.','Kent uyur, hareket kuryeyle sürer.']],k:['Emek','Zaman','Mekân','Yöntem']},
 en:{h:'Relearning the city',p:'Who is on the road while the city sleeps? Watch a day of courier rides, or tap the map to place an order.',on:'couriers on the road',km:'km ridden',play:'Play',pause:'Pause',time:'Time of day',map:'Simulated courier movement on the streets of Akat. Tap to send a courier from the depot to that point.',src:'Courier data is simulated · vehicle and people rhythms: IMM Open Data, 2024 · streets: OpenStreetMap',go:'Your order is on its way',done:'A courier rode {} km for your order',
  t:[['Mind map','Same hour, three rhythms'],['Video',"One courier's zigzag day"],['Unlearning Cards','One belief, one new reading'],['Game','Draw four cards, read the city']],dep:'Depot',far:'distance',
  c:[['There is one clock.','The neighborhood and the courier run on different clocks.'],['Residential streets are quiet.','Most orders go to residential streets.'],['Delivery is one-way.','The ride back is labor too.'],['Istanbul never sleeps.','The city sleeps, movement continues with the courier.']],k:['Labor','Time','Space','Method']}};
const OR='#f0833f',BL='#7aa2ff',GR='#8d95a5',TE='#4fc3c0',INK='#ece7db',KC=['#f0a06e','#8db4f0','#7fcfcf','#b9a5ee'];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let L='tr',D=null,A=null,t=39000,run=!still,vis=false,raf=0,last=0,W=0,H=0,dp=1,z=1,cx=0,cy=0,mine=null,msgT=0,ci=0,hidx=0;
const X=n=>cx+D.P[n*2]*z,Y=n=>cy-D.P[n*2+1]*z,hm=s=>{const m=Math.floor(s/60)+480;return String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
function prep(l){let s=0;const c=[0];for(let i=1;i<l.length;i++){s+=Math.hypot(D.P[l[i]*2]-D.P[l[i-1]*2],D.P[l[i]*2+1]-D.P[l[i-1]*2+1]);c.push(s)}return c}
function at(l,c,f){const d=f*c[c.length-1];let i=1;while(i<c.length-1&&c[i]<d)i++;const u=(d-c[i-1])/((c[i]-c[i-1])||1),a=l[i-1],e=l[i]??a;return[X(a)+(X(e)-X(a))*u,Y(a)+(Y(e)-Y(a))*u,i]}
function size(){const r=cv.getBoundingClientRect();if(!r.width||!D)return;W=r.width;H=r.height;dp=Math.min(2,devicePixelRatio||1);for(const c of[cv,heat,base]){c.width=W*dp;c.height=H*dp;c.getContext('2d').setTransform(dp,0,0,dp,0,0)}
 const wide=W>820;z=Math.max(W/(wide?4700:3300),(H-(wide?150:0))/3300);cx=W*(wide?.6:.52);cy=H*(W>600?.4:.56);
 b.clearRect(0,0,W,H);b.lineCap='round';for(const m of[0,1]){b.strokeStyle=m?'rgba(236,231,219,.3)':'rgba(236,231,219,.13)';b.lineWidth=m?1.3:.8;b.beginPath();for(let i=0;i<D.E.length;i+=3)if(D.E[i+2]===m){b.moveTo(X(D.E[i]),Y(D.E[i]));b.lineTo(X(D.E[i+1]),Y(D.E[i+1]))}b.stroke()}
 rebuild();draw()}
// streets already ridden today stay lit
function stamp(T){h.beginPath();T[4].forEach((n,i)=>i?h.lineTo(X(n),Y(n)):h.moveTo(X(n),Y(n)));h.stroke()}
function rebuild(){h.clearRect(0,0,W,H);h.lineJoin='round';h.strokeStyle='rgba(240,131,63,.13)';h.lineWidth=1.7;hidx=0;while(hidx<D.T.length&&D.T[hidx][2]<=t)stamp(D.T[hidx++])}
function draw(){if(!W)return;const l=TX[L],hr=t/3600+8,day=Math.max(0,Math.min(1,(18.6-hr)/1.6));
 g.fillStyle=`rgb(${17+day*20},${18+day*23},${20+day*27})`;g.fillRect(0,0,W,H);g.drawImage(base,0,0,W,H);g.drawImage(heat,0,0,W,H);
 let n=0;g.lineCap=g.lineJoin='round';
 for(const T of D.T){if(T[1]>t||T[2]<t)continue;n++;const f=(t-T[1])/(T[2]-T[1]||1),p=at(T[4],T[5],f);g.strokeStyle=T[3]?OR:'rgba(240,131,63,.45)';g.lineWidth=2.6;g.beginPath();for(let i=0;i<p[2];i++)i?g.lineTo(X(T[4][i]),Y(T[4][i])):g.moveTo(X(T[4][i]),Y(T[4][i]));g.lineTo(p[0],p[1]);g.stroke();
  if(T[3]){const e=T[4][T[4].length-1];g.strokeStyle=OR;g.lineWidth=1.5;g.beginPath();g.arc(X(e),Y(e),5+3*Math.sin(t/90),0,7);g.stroke()}
  g.fillStyle='rgba(240,131,63,.22)';g.beginPath();g.arc(p[0],p[1],14,0,7);g.fill();g.fillStyle=OR;g.beginPath();g.arc(p[0],p[1],8.5,0,7);g.fill();g.fillStyle='#17120e';g.font='800 11px "Inter Tight",sans-serif';g.textAlign='center';g.fillText(T[0],p[0],p[1]+4)}
 if(mine){const m=mine,p=at(m.l,m.c,m.f);g.strokeStyle=BL;g.lineWidth=3;g.beginPath();for(let i=0;i<p[2];i++)i?g.lineTo(X(m.l[i]),Y(m.l[i])):g.moveTo(X(m.l[i]),Y(m.l[i]));g.lineTo(p[0],p[1]);g.stroke();g.beginPath();g.arc(X(m.d),Y(m.d),9,0,7);g.stroke();if(m.f<1){g.fillStyle=BL;g.beginPath();g.arc(p[0],p[1],8,0,7);g.fill()}}
 const x=X(0),y=Y(0);g.fillStyle=INK;g.fillRect(x-7,y-7,14,14);g.font='700 14px "Inter Tight",sans-serif';g.textAlign='left';g.lineWidth=5;g.strokeStyle='#141518';g.strokeText(l.dep,x+13,y+5);g.fillText(l.dep,x+13,y+5);
 let km=0;for(const T of D.T){if(T[1]>=t)continue;km+=T[5][T[5].length-1]*Math.min(1,(t-T[1])/(T[2]-T[1]||1))/1000}
 $('hclock').textContent=hm(t);$('hon').textContent=n+' '+l.on;$('hkm').textContent=Math.round(km)+' '+l.km;$('hr').value=t;$('hr').setAttribute('aria-valuetext',hm(t));dial();path()}
function fit(c){const w=c.clientWidth,q=c.clientHeight;if(c.width!==Math.round(w*dp)||c.height!==Math.round(q*dp)){c.width=Math.round(w*dp);c.height=Math.round(q*dp)}const k=c.getContext('2d');k.setTransform(dp,0,0,dp,0,0);k.clearRect(0,0,w,q);return[k,w,q]}
function dial(){const[k,w,q]=fit($('v0'));if(!w)return;const R=Math.min(w,q)/2-3,x=w/2,y=q/2,an=v=>v/24*Math.PI*2-Math.PI/2,now=(t/3600+8)%24;
 [[0,GR,.7],[1,TE,.45],[2,OR,.2]].forEach(([s,c,r])=>{const v=D.D[s],mx=Math.max(...v),r0=R*r;k.fillStyle=c;for(let i=0;i<48;i++){if(!v[i])continue;const p=(now*2-i+48)%48;k.globalAlpha=p<1?1:.55;k.beginPath();k.arc(x,y,r0+R*.22*v[i]/mx,an(i/2),an(i/2+.5));k.arc(x,y,r0,an(i/2+.5),an(i/2),true);k.fill()}});
 k.globalAlpha=1;k.strokeStyle=INK;k.lineWidth=2;k.beginPath();k.moveTo(x,y);k.lineTo(x+Math.cos(an(now))*R,y+Math.sin(an(now))*R);k.stroke();k.fillStyle=INK;k.beginPath();k.arc(x,y,3,0,7);k.fill()}
// distance from the depot (up) against time (right) for courier 3
function path(){const[k,w,q]=fit($('v1'));if(!w)return;const s0=28800,sx=s=>4+(s-s0)/(END-s0)*(w-8),sy=d=>q-6-d/2200*(q-14),dn=n=>Math.hypot(D.P[n*2],D.P[n*2+1]);
 k.lineJoin='round';for(const[al,lim]of[[.25,END],[1,t<s0?END:t]]){k.globalAlpha=t<s0&&al===1?.5:al;k.strokeStyle=OR;k.lineWidth=al===1?2:1.2;k.beginPath();let px=sx(s0),py=sy(0);k.moveTo(px,py);
  for(const T of D.T){if(T[0]!==3||T[1]>lim)continue;const L0=T[4].length-1;for(let i=0;i<=L0;i+=Math.max(1,L0>>3)){const s=T[1]+(T[2]-T[1])*T[5][i]/(T[5][L0]||1);if(s>lim)break;k.lineTo(sx(s),sy(dn(T[4][i])))}if(T[2]<=lim)k.lineTo(sx(T[2]),sy(dn(T[4][L0])))}k.stroke()}
 k.globalAlpha=1;if(t>=s0){k.strokeStyle='rgba(236,231,219,.5)';k.lineWidth=1;k.beginPath();k.moveTo(sx(t),4);k.lineTo(sx(t),q-4);k.stroke()}}
function tick(n){raf=0;if(!vis)return;const d=Math.min(60,n-last);last=n;if(run){t+=d*.5;if(t>=END){t=0;rebuild()}while(hidx<D.T.length&&D.T[hidx][2]<=t)stamp(D.T[hidx++])}
 if(mine&&mine.f<1){mine.f=Math.min(1,mine.f+d/(still?1:mine.ms));if(mine.f===1){say(TX[L].done.replace('{}',(mine.km*2).toLocaleString(L,{maximumFractionDigits:1})));setTimeout(m=>{if(mine===m){mine=null;draw()}},4000,mine)}}
 draw();loop()}
function loop(){if(vis&&D&&!raf&&(run||(mine&&mine.f<1))){last=performance.now();raf=requestAnimationFrame(tick)}}
function say(s){$('hmsg').textContent=s;$('hmsg').classList.add('on');clearTimeout(msgT);msgT=setTimeout(()=>$('hmsg').classList.remove('on'),5000)}
function order(px,py){let d=-1,m=1e9;for(let i=1;i<A.length;i++){const q=Math.hypot(X(i)-px,Y(i)-py);if(q<m&&R0[i]<1e9){m=q;d=i}}if(d<0)return;const l=[d];while(l[0]!==0)l.unshift(PV[l[0]]);const c=prep(l),km=c[c.length-1]/1000,back=l.slice(0,-1).reverse(),a=l.concat(back);mine={d,l:a,c:prep(a),f:0,km,ms:1800+km*1500};say(TX[L].go);loop()}
let R0,PV;
function graph(){const n=D.P.length/2;A=Array.from({length:n},()=>[]);for(let i=0;i<D.E.length;i+=3){const a=D.E[i],e=D.E[i+1],w=Math.hypot(D.P[a*2]-D.P[e*2],D.P[a*2+1]-D.P[e*2+1]);A[a].push([e,w]);A[e].push([a,w])}
 // shortest distances from the depot, once
 R0=new Float64Array(n).fill(1e9);PV=new Int32Array(n);R0[0]=0;const q=[[0,0]],up=i=>{while(i){const p=i-1>>1;if(q[p][0]<=q[i][0])break;[q[p],q[i]]=[q[i],q[p]];i=p}};
 while(q.length){const[w,u]=q[0],e=q.pop();if(q.length){q[0]=e;let i=0;for(;;){let c=2*i+1;if(c>=q.length)break;if(c+1<q.length&&q[c+1][0]<q[c][0])c++;if(q[i][0]<=q[c][0])break;[q[i],q[c]]=[q[c],q[i]];i=c}}if(w>R0[u])continue;for(const[v,k]of A[u])if(w+k<R0[v]){R0[v]=w+k;PV[v]=u;q.push([w+k,v]);up(q.length-1)}}}
function face(){const l=TX[L],c=l.c[ci%4];$('v2f').textContent=c[0];$('v2b').textContent=c[1]}
setInterval(()=>{if(!vis||!run)return;const c=$('v2');if(c.classList.contains('on')){c.classList.remove('on');setTimeout(()=>{ci++;face()},350)}else c.classList.add('on')},2800);
window.homeView={show(v){vis=v;if(v)requestAnimationFrame(()=>{size();loop()})},
 lang(l){L=l;const x=TX[l];$('hh').textContent=x.h;$('hp').textContent=x.p;$('hsrc').textContent=x.src;cv.setAttribute('aria-label',x.map);$('hr').setAttribute('aria-label',x.time);$('hplay').setAttribute('aria-label',run?x.pause:x.play);
  x.t.forEach((v,i)=>{$('t'+i).querySelector('b').textContent=v[0];$('t'+i).querySelector('small').textContent=v[1]});$('v3').innerHTML=x.k.map((k,i)=>`<i style="--k:${i};background:${KC[i]}">${k}</i>`).join('');face();if(D&&vis)draw()}};
const icon=()=>{$('hplay').innerHTML=run?'<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>';$('hplay').setAttribute('aria-label',run?TX[L].pause:TX[L].play)};icon();
$('hplay').onclick=()=>{run=!run;icon();loop()};
$('hr').oninput=e=>{t=+e.target.value;rebuild();draw()};
cv.onclick=e=>{if(!D)return;const r=cv.getBoundingClientRect();order(e.clientX-r.left,e.clientY-r.top)};
const hro=new ResizeObserver(()=>{if(vis)size()});hro.observe(cv);
fetch('home/home.json').then(r=>r.json()).then(j=>{D=j;D.T.sort((a,e)=>a[2]-e[2]);for(const T of D.T)T.push(prep(T[4]));D.T.sort((a,e)=>a[2]-e[2]);graph();if(vis){size();loop()}}).catch(()=>{});
}
