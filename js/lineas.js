/* LÍNEAS Y NODOS · sistema común de toda la web.
   1) Hilo: una línea en el margen izquierdo que se dibuja con el scroll y une todas las secciones.
   2) Ramas: en cada etiqueta de sección (.eb) sale un nodo y una línea corta hasta ella.
   3) Rejilla: las filas de tres columnas se separan con líneas que se desvanecen y nodos en los cruces.
   Para quitar una etiqueta del hilo, añade data-sin-rama. Los ajustes de color y fuerza están en el CSS de abajo. */
(()=>{
const D=document,R=D.documentElement,B=D.body,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const css=D.createElement('style');css.textContent=`
@property --hl{syntax:'<color>';inherits:true;initial-value:#324988}
#hilo{--hl:#324988;--x:calc(var(--g)*.4);position:absolute;left:0;top:0;width:var(--g);z-index:1;pointer-events:none;transition:--hl .9s;overflow:visible}
#hilo.os{--hl:#e1f0a8}#hilo .nz{--hl:#e1f0a8}
#hilo>i{position:absolute;left:var(--x);width:1px;top:0;height:100%}
#hilo .h0{opacity:.2;background:var(--hl)}#hilo .h1{opacity:.6;background:var(--hl);transform:scaleY(0);transform-origin:top}#hilo i.nz{background:#e1f0a8}
#hilo .pt{position:absolute;top:0;left:calc(var(--x) - 2px);will-change:transform;width:5px;height:5px;margin-top:-2px;background:var(--hl);opacity:.85}
#hilo .rm{position:absolute;left:var(--x);height:1px;background:var(--hl);opacity:0;transform:scaleX(0);transform-origin:left;transition:transform .7s cubic-bezier(.2,.7,.1,1) .1s,opacity .2s}
#hilo .nd{position:absolute;left:calc(var(--x) - 2px);width:5px;height:5px;margin-top:-2px;background:var(--hl);opacity:.35;transform:scale(.6);transition:transform .45s cubic-bezier(.2,.7,.1,1),opacity .45s}
#hilo .y.rm{transform:none;opacity:.6}#hilo .y.nd{transform:none;opacity:1}
.lns #rlx{border-left-color:transparent!important}.lns #rails i:first-child{opacity:0!important}
/* la etiqueta del hero siempre visible: el hilo sale de ella */
.js header.hx .eb.up{opacity:1;transform:none}
/* rejilla */
.cs .wtr3>div{padding:20px 16px 28px 0!important}.cs .wtr3>div+div{padding-left:16px!important}
.por{position:relative}.por>.rn{position:absolute;width:4px!important;height:4px;padding:0!important;margin:-1.5px 0 0 -1.5px;border:0!important;background:currentColor;opacity:.5}
@media(max-width:900px){.cs .wtr3>div,.cs .wtr3>div+div{padding:16px 0!important}.por>.rn{display:none}}
.lns .rj{position:relative;border-color:transparent!important}.lns .rj>*{border-left-color:transparent!important}
.rj>.rh,.rj>.rv,.rj>.rn{position:absolute;padding:0!important;margin:0;border:0;pointer-events:none;background:currentColor}
.rj>.rh{height:1px;background:linear-gradient(90deg,transparent,currentColor 14%,currentColor 86%,transparent);opacity:.22;transform:scaleX(0);transform-origin:left;transition:transform 1.5s cubic-bezier(.2,.7,.1,1) .15s}
.rj>.rv{width:1px;background:linear-gradient(currentColor,currentColor 45%,transparent);opacity:.2;transform:scaleY(0);transform-origin:top;transition:transform 1.2s cubic-bezier(.2,.7,.1,1) calc(.45s + var(--k)*.14s)}
.rj>.rv.lg{background:linear-gradient(transparent,currentColor 18%,currentColor 82%,transparent);opacity:.13}
.rj>.rn{width:4px;height:4px;margin:-1.5px 0 0 -1.5px;opacity:0;transform:scale(.2);transition:opacity .5s calc(.5s + var(--k)*.14s),transform .5s cubic-bezier(.2,.7,.1,1) calc(.5s + var(--k)*.14s)}
.rj.ya>.rh,.rj.ya>.rv{transform:none}.rj.ya>.rn{opacity:.6;transform:none}
@media(max-width:900px){.rj>.rv{display:none}.rj>.rn:not(.r0){display:none}}
@media(prefers-reduced-motion:reduce){#hilo *,.rj>*{transition:none!important}}`;
D.head.append(css);R.classList.add('lns');
/* ---------- rejilla ---------- */
const el=(c,s)=>{const e=D.createElement('i');e.className=c;e.setAttribute('aria-hidden','true');if(s)e.style.cssText=s;return e};
const G=[...D.querySelectorAll('.co,.wco,.tr3,.wtr3,.ct4')].filter(e=>!e.closest('.mk'));
const reja=e=>{[...e.children].forEach(c=>/^r[hvn]( |$)/.test(c.className)&&c.remove());const K=[...e.children].filter(c=>c.offsetWidth),caso=e.matches('.tr3,.wtr3'),cua=e.matches('.ct4'),doble=caso||cua,w=e.offsetWidth,h=e.offsetHeight;if(!K.length)return;
 const cs=getComputedStyle(e),gp=parseFloat(getComputedStyle(R).getPropertyValue('--gpx'))||16,una=innerWidth<=900,y0=doble?0:Math.max(8,parseFloat(cs.paddingTop)-20);
 const L=caso&&!una?-gp:0,W=caso&&!una?w+gp*2:w,xs=una?[]:cua?K.slice(1).map((k,i)=>[(K[i].offsetLeft+K[i].offsetWidth+k.offsetLeft)/2,k.offsetTop==K[i].offsetTop]).filter(q=>q[1]).map(q=>q[0]).filter((q,i,a)=>a.indexOf(q)==i):K.slice(1).map(k=>k.offsetLeft),hh=doble?h:h-y0-parseFloat(cs.paddingBottom)+16;
 e.append(el('rh',`left:${L}px;width:${W}px;top:${y0}px`));if(doble)e.append(el('rh',`left:${L}px;width:${W}px;top:${h-1}px`));
 xs.forEach((x,i)=>{e.append(el('rv',`left:${x}px;top:${y0}px;height:${hh}px;--k:${i}`),el('rn',`left:${x}px;top:${y0}px;--k:${i}`));if(doble)e.append(el('rn',`left:${x}px;top:${h-1}px;--k:${i+1}`))});
 if(caso&&!una){const s=e.closest('section'),a=e.getBoundingClientRect(),b=s.getBoundingClientRect(),conRaya=D.getElementById('rails');[L,L+W].forEach((x,i)=>{if(!conRaya)e.append(el('rv lg',`left:${x}px;top:${b.top-a.top}px;height:${b.height}px;--k:0`));e.append(el('rn',`left:${x}px;top:0;--k:${i*3}`),el('rn',`left:${x}px;top:${h-1}px;--k:${i*3+1}`))})}};
/* cifras de la home: conserva sus líneas y añade nodos en los cruces */
const cifras=()=>D.querySelectorAll('.por').forEach(e=>{[...e.children].forEach(c=>c.classList.contains('rn')&&c.remove());[...e.children].forEach(c=>{if(c.offsetLeft>4)[c.offsetTop,c.offsetTop+c.offsetHeight].forEach(y=>e.append(el('rn',`left:${c.offsetLeft}px;top:${y}px`)))})});
G.forEach(e=>e.classList.add('rj'));
const io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add('ya');io.unobserve(x.target)}}),{threshold:.25});G.forEach(e=>io.observe(e));
/* ---------- hilo ---------- */
const H=D.createElement('div');H.id='hilo';H.setAttribute('aria-hidden','true');if(getComputedStyle(B).position=='static')B.style.position='relative';B.append(H);
const Y=e=>{let y=0;for(;e&&e!==B;e=e.offsetParent)y+=e.offsetTop;return y},X=e=>{let x=0;for(;e&&e!==B;e=e.offsetParent)x+=e.offsetLeft;return x};
const fondo=()=>!!D.getElementById('bgx');
const oscura=s=>{if(s.id=='hero')return true;if(fondo())return null;const c=getComputedStyle(s).backgroundColor.match(/[\d.]+/g);return !!c&&(c[3]===undefined||+c[3]>.5)&&(.299*c[0]+.587*c[1]+.114*c[2])<140};
let A=[],T=[],y0=0,y1=0,cur=0,raf=0,pt,tr,last='';
const monta=()=>{const g=parseFloat(getComputedStyle(D.querySelector('.sec,header')||B).paddingLeft)||32,x0=g*.4;R.style.setProperty('--gpx',g/2);
 const S=[...B.children].filter(e=>/^(HEADER|SECTION)$/.test(e.tagName)&&e.offsetHeight),eb=[...D.querySelectorAll('.eb')].filter(e=>e.offsetWidth&&!e.closest('.card,.mk,.wc,.ui,footer,nav,[data-sin-rama]')&&X(e)<g+20);
 A=eb.map(e=>({y:Math.round(Y(e)+e.offsetHeight/2),w:X(e)-x0,s:e.closest('header,section')}));if(!S.length)return;
 const fin=S[S.length-1],ti=fin.matches('.cie,#cie')&&fin.querySelector('h2');if(ti){const l=parseFloat(getComputedStyle(ti).lineHeight)||60;A.push({y:Math.round(Y(ti)+l*.55),w:g-x0-8,s:fin})}
 A.sort((a,b)=>a.y-b.y);A=A.filter((a,i)=>!i||a.y-A[i-1].y>30);
 y0=A.length?A[0].y:Y(S[0])+120;y1=ti?A[A.length-1].y:fin.id=='cta'?Y(fin)+110:Y(fin)+fin.offsetHeight-60;
 H.style.height=y1+'px';H.textContent='';
 /* color por tramos y desvío por la línea de «Cómo funciona» */
 const N=D.getElementById('nbs'),dv=N&&N.offsetHeight?[Y(N),Y(N)+N.offsetHeight,X(N)+3]:null,st=[];let y=y0;
 S.forEach(s=>{const a=Math.max(y0,Y(s)),b=Math.min(y1,Y(s)+s.offsetHeight);if(b<=a)return;const c=oscura(s)?'#e1f0a8':'var(--hl)';if(a>y)st.push(['var(--hl)',y,a]);st.push([c,a,b]);y=b});if(y<y1)st.push(['var(--hl)',y,y1]);
 const cortes=[];st.forEach(([c,a,b])=>{if(dv&&a<dv[1]&&b>dv[0]){if(a<dv[0])cortes.push([c,a,dv[0]]);cortes.push(['transparent',Math.max(a,dv[0]),Math.min(b,dv[1])]);if(b>dv[1])cortes.push([c,dv[1],b])}else cortes.push([c,a,b])});
 T=[];cortes.forEach(([c,a,b])=>{if(c=='transparent'||b-a<1)return;for(let p=a;p<b;p+=1500){const q=Math.min(b,p+1500),k=c=='var(--hl)'?'':' nz',pos=`top:${p}px;height:${q-p}px`;H.append(el('h0'+k,pos));const e=el('h1'+k,pos);H.append(e);T.push({e,a:p,b:q,v:-1})}});tr=[];
 const rama=(y,w,nz,nodo=1)=>{const r=el('rm'+(nz?' nz':''),`top:${y}px;width:${Math.max(0,w)}px`);H.append(r);tr.push([y,r]);if(nodo){const n=el('nd'+(nz?' nz':''),`top:${y}px`);H.append(n);tr.push([y,n])}};
 A.forEach(a=>rama(a.y,a.w-4,oscura(a.s)));if(dv){rama(dv[0],dv[2]-x0,0);rama(dv[1],dv[2]-x0,0)}
 pt=el('pt');pt.dv=dv;H.append(pt);last='';pinta(1)};
const pinta=f=>{const max=Math.max(1,R.scrollHeight-innerHeight),k=scrollY/max,meta=Math.min(y1,Math.max(y0,scrollY+innerHeight*(.62+.38*k*k*k*k)));cur=calm?meta:cur<y0&&!f?y0:cur+(meta-cur)*.09;if(Math.abs(meta-cur)<.6)cur=meta;
 if(pt){T.forEach(t=>{const v=Math.min(1,Math.max(0,(cur-t.a)/(t.b-t.a)));if(v!==t.v){t.v=v;t.e.style.transform=`scaleY(${v.toFixed(4)})`}});pt.style.transform=`translateY(${cur.toFixed(1)}px)`;pt.style.visibility=cur>=y1||(pt.dv&&cur>pt.dv[0]&&cur<pt.dv[1])?'hidden':'';tr.forEach(t=>{const v=cur>=t[0]-1;if(v!==t[2]){t[2]=v;t[1].classList.toggle('y',v)}})}
 const c=R.style.getPropertyValue('--lc').trim();if(c!==last){last=c;H.classList.toggle('os',fondo()&&/^#f/i.test(c))}
 raf=cur===meta?0:requestAnimationFrame(()=>pinta())};
const pide=()=>{if(!raf)raf=requestAnimationFrame(()=>pinta())};
let tm;const todo=()=>{clearTimeout(tm);tm=setTimeout(()=>{G.forEach(reja);cifras();monta()},120)};
addEventListener('scroll',pide,{passive:true});addEventListener('resize',todo);addEventListener('load',todo);D.fonts?.ready.then(todo);new ResizeObserver(todo).observe(D.querySelector('main')||B);new MutationObserver(pide).observe(R,{attributes:true,attributeFilter:['style']});
todo()})();
