/* Cómo trabajamos · movimiento de los cuatro dibujos.
   Un solo bucle a 30 fps que solo avanza en los dibujos visibles. Con movimiento reducido quedan quietos. */
(()=>{
const cs=[...document.querySelectorAll('.ctc')];if(cs.length<4)return;
const calma=matchMedia('(prefers-reduced-motion:reduce)').matches,NS='http://www.w3.org/2000/svg';
const mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);p&&p.append(e);return e};
const cl=x=>x<0?0:x>1?1:x,su=x=>(x=cl(x),x*x*(3-2*x)),frac=x=>x-Math.floor(x);
const svg=i=>cs[i].querySelector('svg'),pon=(e,x,y)=>e.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`),ve=(e,o)=>e.style.opacity=o.toFixed(2);
const dado=(s,l,f)=>mk('rect',{x:-l/2,y:-l/2,width:l,height:l,fill:f,style:'opacity:0'},s);
/* aviso cuadrado que se abre alrededor de un nodo */
const onda=(s,x,y,c)=>{const g=mk('g',{transform:`translate(${x} ${y})`},s),r=mk('rect',{x:-5,y:-5,width:10,height:10,stroke:c,'vector-effect':'non-scaling-stroke',style:'opacity:0'},g);return u=>{const on=u>=0&&u<1;r.style.opacity=on?((1-u)*.8).toFixed(2):0;if(on)r.setAttribute('transform',`scale(${(1+su(u)*1.5).toFixed(2)})`)}};
const mueve=(p,g)=>{const m=g.getAttribute('transform').match(/[-\d.]+/g).map(Number),N=48,L=p.getTotalLength(),P=[];for(let i=0;i<=N;i++){const q=p.getPointAtLength(L*i/N);P.push([q.x+m[0],q.y+m[1]])}return u=>{const k=cl(u)*N,i=Math.min(N-1,k|0),f=k-i;return[P[i][0]+(P[i+1][0]-P[i][0])*f,P[i][1]+(P[i+1][1]-P[i][1])*f]}};

/* 01 · Qwi gira aparte; lo que sale del ADMS y del SCADA no llega a entrar */
const uno=(()=>{const s=svg(0),G=[...s.querySelectorAll('g')],X=206,Y=150,R=88,ax=[.3739,.9275],pe=[.9275,-.3739],rot=Math.atan2(ax[1],ax[0])*180/Math.PI;
 const p1=[X+ax[0]*R,Y+ax[1]*R],p2=[X-ax[0]*R,Y-ax[1]*R],at=[G[0],G[1]].map(g=>{g.setAttribute('transform','translate(0 0)');g.setAttribute('stroke-linejoin','round');return[...g.querySelectorAll('.l')]});
 const globo=t=>at.forEach((L,b)=>L.forEach((e,i)=>{const f=frac(i/L.length+(b?1:-1)*t/46),c=Math.cos(f*Math.PI);e.setAttribute('d',`M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}A${R} ${Math.max(.4,Math.abs(c)*R).toFixed(2)} ${rot.toFixed(1)} 0 ${c>0?0:1} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`)}));
 globo(0);if(calma)return()=>{};
 const an=mueve(G[2].querySelector('.l'),G[2]),q=[...s.querySelectorAll('rect.q')],v=q[0],w=q[1];let u0=0,m=1e9;for(let i=0;i<100;i++){const[x,y]=an(i/100),d=Math.hypot(x-285.8,y-126.8);if(d<m){m=d;u0=i/100}}
 [v,w].forEach(e=>{const l=+e.getAttribute('width');e.setAttribute('x',-l/2);e.setAttribute('y',-l/2)});
 const ci=t=>{pon(w,...an(frac(u0+t/16)));pon(v,...an(frac(u0+.5+t/16)))};ci(0);
 const cr=[...s.querySelectorAll('path.q')].filter(e=>e.getAttribute('stroke')=='#b2cd69'),sg=[[104,0],[196,1.9]].map(([y,d],i)=>({y,d,e:dado(s,4,'#f3f2ec'),o:onda(s,99.1,y,'#b2cd69'),x:cr[i]}));
 return t=>{globo(t);ci(t);sg.forEach(k=>{const c=frac((t-k.d+3.8)/3.8)*3.8,a=t>=k.d?c:9,u=a/1.5;pon(k.e,29+62*su(u),k.y);ve(k.e,a<1.5?Math.min(1,u*6):1-(a-1.5)/.25>0?1-(a-1.5)/.25:0);k.o((a-1.45)/.8)})}})();

/* 02 · cada formato entra por turno en el modelo */
const dos=(()=>{const s=svg(1),G=[...s.querySelectorAll('g')],q=[...s.querySelectorAll('rect.q')],T=[...s.querySelectorAll('text')],fin=[2,0,3,1];if(calma)return()=>{};
 const V=G.map(g=>[...g.querySelectorAll('.l')].filter((_,i)=>i%2==0).map(p=>mueve(p,g))),D=V[0].map(()=>dado(s,3.6,'#0e1425')),on=fin.map((_,i)=>onda(s,290,[66,118,170,222][i],'#0e1425'));let act=-1;
 const turno=k=>{act=k;G.forEach((g,i)=>g.classList.toggle('on',i==k));q.forEach((e,i)=>e.classList.toggle('on',i<4?i==k:i-4==fin[k]));for(let i=0;i<4;i++)T[i].classList.toggle('on',i==k)};s.classList.add('tur');turno(1);
 return t=>{const n=Math.floor(t/3),k=[1,2,3,0][n%4],a=t%3;if(k!=act)turno(k);D.forEach((e,i)=>{const u=(a-.35-i*.16)/1.35;pon(e,...V[k][i](su(u)));ve(e,u>0&&u<1?Math.min(1,u*8,(1-u)*8):0)});on.forEach((o,i)=>o(i==fin[k]?(a-1.6)/.9:-1))}})();

/* 03 · el equipo mantiene Qwi dentro de los servidores */
const tres=(()=>{const s=svg(2);if(calma)return()=>{};const g=[...s.querySelectorAll('g')].pop(),V=[...g.querySelectorAll('.l')].filter((_,i)=>i%4==1).map(p=>mueve(p,g)),q=[...s.querySelectorAll('rect.q')],led=q.filter(e=>e.getAttribute('fill')=='#c8d1ea'),mio=q.find(e=>e.getAttribute('width')=='6'&&e.getAttribute('fill')=='#e1f0a8');
 const b=[...s.querySelectorAll('path.q')].find(e=>e.getAttribute('stroke')=='#e1f0a8'),B=[...Array(7)].map((_,i)=>mk('path',{d:`M${86+7*i} 149v8`,stroke:'#e1f0a8',style:'opacity:0'},s)),D=V.map(()=>dado(s,3.6,'#e1f0a8')),o1=onda(s,292,230,'#f3f2ec'),o2=onda(s,56,153,'#e1f0a8');
 return t=>{const a=t%4.2;led.forEach((e,i)=>ve(e,Math.sin(t*(1.3+i%5*.37)+i*2.1)>.55?.3:1));D.forEach((e,i)=>{const u=(a-.3-i*.18)/1.5;pon(e,...V[i](su(u)));ve(e,u>0&&u<1?Math.min(1,u*8,(1-u)*8):0)});o1(a/.8);o2((a-2.7)/.9);
  B.forEach((e,i)=>{const u=a-1.7-(6-i)*.13;ve(e,u<0?0:u<.2?u*5:cl(1-(u-.2)/1.1))});ve(mio,a>2.6&&a<3.5?1:.75)}})();

/* 04 · conversación, modelo, prueba y resultado, uno detrás de otro */
const cuatro=(()=>{const s=svg(3);if(calma)return()=>{};const G=[...s.querySelectorAll('g')],X=166,Y=152,R=104,an=[[71.7,108],[192.9,51.5],[266.5,125.1],[251.2,211.7]].map(p=>Math.atan2(p[1]-Y,p[0]-X)),q=[...s.querySelectorAll('rect.q')],T=[...s.querySelectorAll('text')],li=G[3],haz=[...G[1].querySelectorAll('.l'),...G[2].querySelectorAll('.l')];
 const A=mk('path',{stroke:'#0e1425','stroke-width':1.6,style:'opacity:0'}),L=mk('path',{stroke:'#0e1425','stroke-width':1.6,style:'opacity:0'});s.insertBefore(A,q[0]);s.insertBefore(L,q[0]);const d=dado(s,5,'#0e1425'),O=an.map(a=>onda(s,X+R*Math.cos(a),Y+R*Math.sin(a),'#0e1425')),paso=[.2,1.7,3.2,4.7];s.classList.add('tur');
 return t=>{const a=t%7.6,sale=1-cl((a-6.9)/.6);let th=an[0];for(let i=0;i<3;i++){const u=su((a-paso[i]-.25)/(paso[i+1]-paso[i]-.25));th+=(an[i+1]-an[i])*u}
  const p=(th-an[0])/(an[3]-an[0]),x=X+R*Math.cos(th),y=Y+R*Math.sin(th),x0=X+R*Math.cos(an[0]),y0=Y+R*Math.sin(an[0]);
  A.setAttribute('d',`M${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 ${th-an[0]>Math.PI?1:0} 1 ${x.toFixed(1)} ${y.toFixed(1)}`);ve(A,p>.001?sale:0);L.setAttribute('d',`M71.7 108L${(71.7+179.4*p).toFixed(1)} ${(108+103.6*p).toFixed(1)}`);ve(L,p>.001?sale:0);li.style.opacity=Math.max(.22,1-t*2).toFixed(2);
  pon(d,x,y);ve(d,p>.001&&p<.999?1:0);O.forEach((o,i)=>o((a-paso[i])/.9));[0,1,2].forEach(i=>q[i].classList.toggle('on',a>=paso[i]&&a<7));T.forEach((e,i)=>e.classList.toggle('on',a>=paso[i]&&a<7));
  haz.forEach((e,i)=>{const w=(p*(haz.length+5)-i)/5;e.style.strokeOpacity=(.55+.45*(w>0&&w<2?Math.sin(w/2*Math.PI):0)+(p>.99?.45*sale:0)).toFixed(2)})}})();

if(calma)return;
const F=[uno,dos,tres,cuatro],t=[0,0,0,0],on=[0,0,0,0],visto=[0,0,0,0];let raf=0,an=0;
const paso=n=>{raf=0;const dt=n-an;if(dt>=31){an=n;F.forEach((f,i)=>{if(on[i]&&visto[i]){t[i]+=Math.min(.06,dt/1000);f(t[i])}})}if(on.some((o,i)=>o&&visto[i])&&!document.hidden)raf=requestAnimationFrame(paso)};
const va=()=>{if(!raf&&!document.hidden)raf=requestAnimationFrame(paso)};
const io=new IntersectionObserver(es=>es.forEach(e=>{const i=cs.indexOf(e.target.closest('.ctc'));visto[i]=e.isIntersecting;va()}),{threshold:.15});cs.forEach(c=>io.observe(c.querySelector('.ctv')));
/* el bucle empieza cuando termina el trazado de entrada */
const mo=new MutationObserver(ms=>ms.forEach(m=>{const c=m.target,i=cs.indexOf(c);if(c.classList.contains('ya')&&!on[i]&&!c.dataset.v){c.dataset.v=1;setTimeout(()=>{c.classList.add('viva');on[i]=1;va()},2250+i*180)}}));cs.forEach(c=>mo.observe(c,{attributes:true,attributeFilter:['class']}));
document.addEventListener('visibilitychange',va);
})();
