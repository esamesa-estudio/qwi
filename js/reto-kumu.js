/* EL RETO · Kumu. Un círculo con los centros de una subred: los que tienen medida y los que no; al calcular, todos quedan con su estado estimado. Cifras de ejemplo.
   Uso: <div data-reto-kumu></div>. Un solo SVG generado aquí, sin librerías. */
(()=>{
const NS='http://www.w3.org/2000/svg',CX=400,CY=400,R=270,LINEAS=22,PUNTOS=90,APOYOS=56,CON=38;
const C={qwi:'#324988',noche:'#0e1425',a2:'#c8d1ea',a4:'#5974c0',musgo:'#b2cd69',marfil:'#f3f2ec'},E='cubic-bezier(.2,.7,.1,1)';
/* g: ángulo en grados (0 a la derecha, 90 abajo). hasta: el mismo destino, recorriendo el círculo desde «Tu equipo» */
const DEST=[{id:'erronea',t:'Medida errónea · corregida',g:-150,hasta:210,c:C.musgo,lado:'izq',t0:1400,dur:1000},
 {id:'sin',t:'Sin medida · estimada',g:-95,hasta:265,c:C.a4,lado:'arriba',vigilar:1,t0:2400,dur:800},
 {id:'nosim',t:'No simultánea · ajustada',g:-35,hasta:-35,c:C.a4,lado:'der',vigilar:1,t0:2400,dur:800}];
/* centros sin medida */const falta=i=>[2,5,6,11,14,17,18,23,26,30,31,35,38,42,45,46,50,53].includes(i);
const pol=(g,r=R)=>[CX+r*Math.cos(g*Math.PI/180),CY+r*Math.sin(g*Math.PI/180)];
const el=(n,a={},p)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(p)p.append(e);return e};
const cuadro=(p,x,y,l,a)=>el('rect',{x:x-l/2,y:y-l/2,width:l,height:l,...a},p);
/* línea k del haz: cada punto se interpola entre el arco y la cuerda */
/* cajas: zonas que las líneas esquivan para que se lean la cifra y su texto */
const linea=(hasta,k,cajas=[])=>{let salto=1;const t=k/(LINEAS-1),a=pol(90),b=pol(hasta);let d='';for(let i=0;i<=PUNTOS;i++){const u=i/PUNTOS,[ax,ay]=pol(90+(hasta-90)*u),x=ax+(a[0]+(b[0]-a[0])*u-ax)*t,y=ay+(a[1]+(b[1]-a[1])*u-ay)*t;if(cajas.some(c=>x>c[0]&&x<c[2]&&y>c[1]&&y<c[3])){salto=1;continue}d+=(salto?'M':'L')+x.toFixed(1)+' '+y.toFixed(1);salto=0}return d};
const CSS=`.rtm{position:relative;width:100%}.rtm svg{display:block;width:100%;height:auto;overflow:visible}.rtm .esc{transform-box:fill-box;transform-origin:center}.rtm text{user-select:none}
.rtm.espera svg *{visibility:hidden}.rtm .mono{font-family:'Geist Mono',ui-monospace,monospace;font-weight:500;text-transform:uppercase}.rtm .num{font-family:Geist,system-ui,sans-serif;font-weight:400;letter-spacing:-.04em}
.rtm .pulso{opacity:0}.rtm.fuera .pulso{animation-play-state:paused!important}.rtm.reposo .pulso{animation:rtmp 3s ease-out infinite}@keyframes rtmp{0%{transform:scale(1);opacity:.8}60%,100%{transform:scale(2.4);opacity:0}}
@media(prefers-reduced-motion:reduce){.rtm .pulso{animation:none!important}}`;
const monta=raiz=>{const calma=matchMedia('(prefers-reduced-motion:reduce)').matches;
 raiz.classList.add('rtm');raiz.textContent='';
 const s=el('svg',{viewBox:'0 0 800 860',role:'img','aria-label':'Los 56 centros de una subred forman un círculo: 38 tienen medida y 18 no. Desde tu modelo de red salen tres haces hacia una medida errónea, un centro sin medida y una medida no simultánea. Al terminar, los 56 centros tienen estado estimado.'},raiz);
 const circ=el('circle',{cx:CX,cy:CY,r:R,fill:'none',stroke:C.qwi,'stroke-opacity':.18,pathLength:1,transform:`rotate(90 ${CX} ${CY})`},s);
 const gH=el('g',{fill:'none',stroke:C.qwi,'stroke-opacity':.38},s);DEST.forEach(d=>d.ls=Array.from({length:LINEAS},(_,k)=>el('path',{d:linea(d.hasta,k),pathLength:1},gH)));
 const gA=el('g',{fill:C.a2},s),ap=Array.from({length:APOYOS},(_,i)=>{const[x,y]=pol(90+(i+.5)*360/APOYOS);return falta(i)?cuadro(gA,x,y,7,{class:'esc',fill:C.musgo}):cuadro(gA,x,y,4,{class:'esc',fill:C.qwi})});
 const etiqueta=(t,lado,x,y,extra={})=>{const g=el('g',{},s),b=el('rect',{fill:C.noche},g),q=el('text',{class:'mono',fill:C.marfil,'dominant-baseline':'central'},g);q.textContent=t;return{g,b,q,lado,x,y,...extra}};
 const eq=pol(90),nEq=cuadro(s,...eq,11,{class:'esc',fill:C.noche}),iv=pol(150),nIv=el('rect',{x:iv[0]-6,y:iv[1]-6,width:12,height:12,fill:'none',stroke:C.qwi,'stroke-dasharray':'2 2'},s);
 DEST.forEach(d=>{const p=pol(d.g);d.p=p;d.pu=cuadro(s,...p,11,{class:'esc pulso',fill:'none',stroke:d.c,'vector-effect':'non-scaling-stroke'});d.n=cuadro(s,...p,11,{class:'esc',fill:d.c})});
 const num=el('text',{class:'num',x:CX,y:CY+22,'text-anchor':'middle','font-size':96,fill:C.noche},s),pie=el('text',{class:'mono',x:CX,'text-anchor':'middle',fill:C.qwi,'dominant-baseline':'central'},s);
 const eEq=etiqueta('Tu modelo de red','abajo',...eq),eIv=etiqueta('Zona sin visibilidad','izq',...iv);DEST.forEach(d=>d.e=etiqueta(d.t,d.lado,...d.p,{vigilar:d.vigilar}));
 const cifra=v=>{num.textContent=v},FIN='Centros con estado estimado',INI='Centros con medida';
 /* medidas: en pequeño se acerca el círculo, las etiquetas laterales entran y se ocultan las de «vigilar» */
 let antes=0;const mide=()=>{const w=s.getBoundingClientRect().width;if(!w)return;const peq=w<560,vb=peq?[120,112,560,650]:[0,0,800,860],k=w/vb[2],f=Math.max(11,(peq?10.5:10)/k),px=9/11*f,py=12/11*f;
  s.setAttribute('viewBox',vb.join(' '));const g=1/Math.min(1,k);[circ,gH,nIv].forEach(e=>e.setAttribute('stroke-width',g.toFixed(3)));
  [eEq,eIv,...DEST.map(d=>d.e)].forEach(e=>{e.q.setAttribute('font-size',f);e.g.style.display=peq&&e.vigilar?'none':'';const tw=e.q.getComputedTextLength()||e.q.textContent.length*f*.6,W=tw+py*2,H=f+px*2,dentro=peq&&(e.lado=='izq'||e.lado=='der'),L=dentro?(e.lado=='izq'?'der':'izq'):e.lado,X=L=='izq'?e.x-22-W:L=='der'?e.x+22:e.x-W/2,Y=L=='arriba'?e.y-22-H:L=='abajo'?e.y+22:e.y-H/2;
   for(const[a,v]of[['x',X],['y',Y],['width',W],['height',H]])e.b.setAttribute(a,v.toFixed(2));e.q.setAttribute('x',(X+py).toFixed(2));e.q.setAttribute('y',(Y+H/2).toFixed(2))});
  pie.setAttribute('font-size',f);const y=CY+22+26+f*.6;pie.setAttribute('y',y.toFixed(1));const pw=FIN.length*f*.6+12,cj=[[CX-38,CY-56,CX+38,y],[CX-pw/2,y-f*.9,CX+pw/2,y+f*.9]];if(f!==antes){antes=f;DEST.forEach(d=>d.ls.forEach((e,k)=>e.setAttribute('d',linea(d.hasta,k,cj))))}};
 cifra(APOYOS);pie.textContent=FIN;mide();new ResizeObserver(mide).observe(raiz);document.fonts?.ready.then(mide);
 if(calma)return;
 raiz.classList.add('espera');
 const an=(e,k,delay,duration,easing=E)=>e.animate(k,{delay,duration,easing,fill:'backwards'}),traza=(e,d,t)=>{e.setAttribute('stroke-dasharray','1 1');an(e,[{strokeDashoffset:1},{strokeDashoffset:0}],d,t).finished.then(()=>e.removeAttribute('stroke-dasharray')).catch(()=>{})},sube=(g,d)=>an(g,[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],d,450);
 const juega=()=>{raiz.classList.remove('espera');cifra(CON);pie.textContent=INI;
  traza(circ,0,600);                                                                                         /* 1 · círculo */
  ap.forEach((e,i)=>{an(e,[{transform:'scale(0)'},{transform:'scale(1)'}],300+i*12,240);if(falta(i)){const o={fill:C.marfil,stroke:C.qwi};e.animate([o,o],{duration:2600+i*14});e.animate([{...o,transform:'scale(1)'},{fill:C.musgo,stroke:C.musgo,transform:'scale(1.7)',offset:.4},{fill:C.musgo,transform:'scale(1)'}],{delay:2600+i*14,duration:420})}});                      /* 2 · apoyos */
  an(nEq,[{transform:'scale(0)'},{transform:'scale(1)'}],300,400);sube(eEq.g,450);an(num,[{opacity:0},{opacity:1}],300,500,'ease');an(pie,[{opacity:0},{opacity:1}],400,500,'ease');
  DEST.forEach(d=>{const fin=d.t0+d.dur;an(d.n,[{transform:'scale(0)'},{transform:'scale(.36)'}],300,400);d.ls.forEach((e,k)=>traza(e,d.t0+k*25,d.dur-(LINEAS-1)*25)); /* 3 y 4 · haces, de fuera a dentro */
   d.n.animate([{fill:C.a2,transform:'scale(.36)'},{fill:C.a2,transform:'scale(.36)'}],{delay:700,duration:fin-700});d.n.animate([{fill:C.a2,transform:'scale(.36)'},{fill:d.c,transform:'scale(1.4)',offset:.4},{fill:d.c,transform:'scale(1)'}],{delay:fin,duration:420,easing:'ease-out'});sube(d.e.g,fin+60)});
  const t0=performance.now();let otro=0;const cuenta=t=>{const q=Math.min(1,Math.max(0,(t-t0-2600)/800)),v=Math.round(CON+(APOYOS-CON)*(1-Math.pow(1-q,3)));cifra(v);if(q>.35&&!otro){otro=1;pie.textContent=FIN;pie.animate([{opacity:0},{opacity:1}],{duration:350})}if(q<1)requestAnimationFrame(cuenta)};requestAnimationFrame(cuenta); /* 5 · de 38 a 56 */
  an(nIv,[{opacity:0},{opacity:1}],3400,450,'ease');sube(eIv.g,3460);                                          /* 6 · inventario */
  setTimeout(()=>raiz.classList.add('reposo'),4300)};                                                          /* 7 · reposo */
 new IntersectionObserver((x,io)=>{if(x[0].isIntersecting){io.disconnect();juega()}},{threshold:.4}).observe(raiz);new IntersectionObserver(x=>raiz.classList.toggle('fuera',!x[0].isIntersecting)).observe(raiz)};
const st=document.createElement('style');st.textContent=CSS;document.head.append(st);
const ya=()=>document.querySelectorAll('[data-reto-kumu]').forEach(monta);document.readyState=='loading'?addEventListener('DOMContentLoaded',ya):ya()})();
