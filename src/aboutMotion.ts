const clamp=(x:number)=>Math.max(0,Math.min(1,x))
/** Scroll effects for the About section. Without them, or with reduced motion, everything is simply visible. */
export function animateAbout(root:HTMLElement){
 const all=(s:string,from:Element=root)=>[...from.querySelectorAll<HTMLElement>(s)],one=(s:string)=>root.querySelector<HTMLElement>(s)!
 // On phones the picture sits above the cards, so a card reaches its place lower on the screen.
 const switchAt=matchMedia('(max-width:760px)').matches?.66:.55
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 const cards=all('.ab-stack article'),poses=all('.ab-stage img'),words=all('.ab-big span'),specks=all('.ab-specks b'),lines=all('.ab-line')
 const hero=one('.ab-hero'),me=one('.ab-me'),l1=one('.ab-l1'),l2=one('.ab-l2'),disc=one('.ab-disc'),hint=one('.ab-hint'),go=one('.ab-go'),big=one('.ab-big'),run=one('.ab-run'),runText=one('.ab-run div'),band=root.querySelector<HTMLElement>('.ab-band')
 let x=0,y=0,frame=0,stopped=false
 const count=(el:HTMLElement)=>{const n=Number(el.dataset.n),start=performance.now();const tick=(now:number)=>{const p=clamp((now-start)/900);el.textContent=String(stopped?n:Math.round(n*(1-(1-p)**3)));if(p<1&&!stopped)requestAnimationFrame(tick)};requestAnimationFrame(tick)}
 const decode=(el:HTMLElement,i:number)=>{const text=el.textContent||'',signs='<>/{}[]=+*#_',start=performance.now()+300+i*160;el.style.width=Math.ceil(el.getBoundingClientRect().width)+'px';const tick=(now:number)=>{const k=stopped?text.length:Math.floor(clamp((now-start)/700)*text.length);el.textContent=text.slice(0,k)+[...text.slice(k)].map(c=>c===' '?c:signs[Math.floor(Math.random()*signs.length)]).join('');if(k<text.length)requestAnimationFrame(tick);else el.style.width=''};requestAnimationFrame(tick)}
 const seen=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(!e.isIntersecting)return
  const el=e.target as HTMLElement;seen.unobserve(el);el.classList.add('in')
  const number=el.querySelector<HTMLElement>('[data-n]');if(number)count(number)
  if(el.parentElement?.classList.contains('ab-chips'))decode(el,[...el.parentElement.children].indexOf(el))
  const dates=el.querySelector<HTMLElement>('.ab-line small,.ab-sessions small');if(dates)decode(dates,0)
 }),{threshold:.15})
 if(!calm){root.classList.add('ab-moving');all('.ab-rise').forEach(el=>seen.observe(el))}
 const draw=()=>{
  frame=0
  const H=innerHeight,box=root.getBoundingClientRect()
  if(box.top>H||box.bottom<0)return
  const tops=cards.map(c=>c.getBoundingClientRect().top)
  let on=0;tops.forEach((t,i)=>{if(t<H*switchAt)on=i});poses.forEach((p,i)=>p.classList.toggle('on',i===on))
  if(calm)return
  const p=clamp(-hero.getBoundingClientRect().top/H)
  l1.style.transform=`translateX(${-p*62}vw)`;l2.style.transform=`translateX(${p*62}vw)`
  me.style.transform=`translateX(-50%) scale(${.69+p*.31})`;disc.style.transform=`scale(${1+p*2.2})`
  hint.style.opacity=go.style.opacity=String(clamp(1-p*3));go.style.visibility=p>.33?'hidden':''
  if(p<1)specks.forEach((s,i)=>{const d=(i%5+1)/5;s.style.transform=`translate(${x*d*34}px,${y*d*34-p*H*d*.5}px)`})
  const b=big.getBoundingClientRect(),read=(H*.82-b.top)/(b.height+H*.28)
  words.forEach((w,i)=>w.classList.toggle('lit',i/words.length<read))
  runText.style.transform=`translateX(${-(H-run.getBoundingClientRect().top)*.45}px)`
  cards.forEach((c,i)=>{if(i<cards.length-1)c.style.transform=`scale(${1-clamp((H-tops[i+1])/(H-150))*.06})`})
  if(band){const k=1-clamp((H-band.getBoundingClientRect().top)/(H*.75));band.style.clipPath=`inset(0 ${k*8}% 0 ${k*8}% round ${k*70}px)`}
  lines.forEach(l=>{const r=l.getBoundingClientRect(),k=clamp((H*.68-r.top)/r.height);l.querySelector<HTMLElement>('.ab-fill')!.style.transform=`scaleY(${k})`;all('article',l).forEach(a=>a.classList.toggle('hit',a.offsetTop+20<k*r.height))})
 }
 const ask=()=>{frame||=requestAnimationFrame(draw)}
 const point=(e:PointerEvent)=>{x=e.clientX/innerWidth-.5;y=e.clientY/innerHeight-.5;ask()}
 addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);if(!calm)hero.addEventListener('pointermove',point)
 draw()
 return()=>{stopped=true;cancelAnimationFrame(frame);seen.disconnect();removeEventListener('scroll',ask);removeEventListener('resize',ask);hero.removeEventListener('pointermove',point)}
}
