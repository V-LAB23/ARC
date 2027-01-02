var page,frame
const $=q=>document.querySelector(q),art=$('#art'),ring=$('#ring'),wheel=$('#wheel'),hint=$('#hint')
const portrait=matchMedia('(orientation:portrait)'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
const names=Object.keys(apps)
let selected=names.includes(location.hash.slice(1))?location.hash.slice(1):'LIVA'
let paused=reduce.matches,seq=0,scene,noticeTimer,hot,drag,over=false,keys=false
function notice(str){
 const n=$('#notice');n.textContent=str;n.hidden=false
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.hidden=true,2200)
}
const ARCassets={},pending={}
function obtain(key){
 if(ARCassets[key])return Promise.resolve(ARCassets[key])
 if(!pending[key])pending[key]=new Promise((ok,fail)=>{
  const s=document.createElement('script')
  s.src=key+'.js?v=2600'
  s.onload=()=>{s.remove();delete pending[key];ok(ARCassets[key])}
  s.onerror=()=>{s.remove();delete pending[key];fail()}
  document.head.append(s)
 })
 return pending[key]
}
async function choose(id,forced=false){
 inertia=idle=0;wait=performance.now()+1350; if(!forced&&id===selected&&scene?.dataset.app===id)return
 selected=id
 const token=++seq,key=id+(portrait.matches?'-hp':'-desk')
 const [title,tag,copy,color,url]=apps[id]
 document.title='ARC · '+id+' — '+title
 document.body.style.setProperty('--theme',color)
 $('h1').textContent=id;$('h2').textContent=title;$('#tag').textContent=tag.toUpperCase();$('p').textContent=copy
 $('#launch span').textContent='BUKA '+id
 $('#launch').href='https://v-lab23.github.io/'+url
 try{history.replaceState($('#profile').open?history.state:null,'','#'+id)}catch{}
 for(const t of tiles){t.el.classList.toggle('active',t.id===id);t.el.setAttribute('aria-pressed',String(t.id===id))}
 if(!paused)$('#info').animate([{opacity:.12,translate:'-14px 0'},{opacity:1,translate:'0 0'}],{duration:330,easing:'ease-out'})
 try{
 const data=await obtain(key)
 if(token!==seq)return
 const node=document.createElement('div');node.className='scene';node.dataset.app=id
 const [cx,cy]={LIVA:[.07,.36],LIFI:[-.03,.395],FUTO:[.08,.43],NORI:[.03,.34],SORA:[.04,.35],NOMA:[.11,.355],LISA:[.125,.445],VAYO:[.05,.427],NARA:[0,.478],MOVA:[.135,.375],Q:[.18,.51],ARMA:[.08,.41],LAHAR:[-.05,.494]}[id];node.style.setProperty('--cx',cx);node.style.setProperty('--cy',cy)
 node.style.setProperty('--foot',({LIVA:847,LIFI:908,FUTO:918,NORI:764,SORA:819,NOMA:826,LISA:959,VAYO:945,NARA:1028,MOVA:890,Q:1053,ARMA:888,LAHAR:1101})[id]/1672)
 const images=Object.entries(data).map(([name,src])=>{
  const img=new Image();img.alt='';img.src='data:image/webp;base64,'+src
  img.className=name==='latar'?'bg':name
  if(['kilau','indikator','sinyal','debu','kawah'].includes(name))img.classList.add('fx')
  node.append(img);return img
 })
 await Promise.all(images.map(im=>im.decode()))
 if(token!==seq)return
 const old=scene;scene=node;art.append(node);paint()
 if(old){
  if(paused)old.remove()
  else{
   
   node.animate([{opacity:0},{opacity:1}],{duration:320,easing:'ease-out'}).onfinish=()=>old.remove()
  }
 }
 }catch{if(token===seq)notice('Aset '+id+' tidak terbaca. Periksa hasil ekstraksi ZIP.')}
}
portrait.addEventListener('change',()=>page==="jelajah"&&choose(selected,true))
// Ikon ARC: bentuk garis 32 × 32 dan koordinat kedua mata.
const marks={
 LIVA:['M9 6H6Q3 6 3 10V25Q3 29 7 29H25Q29 29 29 25V10Q29 6 25 6H23M10 3V9M22 3V9M13 6H19M3 21H29M10 25h.7M15.7 25h.7M21 25h.7',12.5,14],
 LIFI:['M8 12L6 8 22 2 25 11M18 7Q15 6 14 9M26 14Q26 11 23 11H7Q3 11 3 15V25Q3 29 7 29H23Q26 29 26 26M30 16H24A3.5 3.5 0 0 0 24 23H30Z',8.5,18],
 FUTO:['M2 29H24M5 29V7Q5 4 8 4H18Q21 4 21 7V29M9 22H17M21 17Q25 17 25 21V24A2.5 2.5 0 0 0 30 24V11L25 6M26 8V12L30 14',10,11],
 NORI:['M20 3H9Q5 3 5 7L4 13 5 17 4 21 5 27Q6 30 9 29L12 28 16 30 20 28 24 29Q28 29 28 25V11L20 3V9Q20 11 22 11H28',12.5,16],
 SORA:['M3 14L16 3 29 14V25Q29 28 26 28H6Q3 28 3 25ZM8 13V9H24V13M3 14L8 17M24 17L29 14',12.5,18],
 NOMA:['M10 6H7Q4 6 4 9V26Q4 30 8 30H24Q28 30 28 26V9Q28 6 25 6H22M10 4H14Q16 0 18 4H22V8H10ZM8 21L10 23 13 19M17 22H23M8 26H13M17 26H23',12.5,13],
 LISA:['M13 4H22L30 12V25Q30 28 26 28H6Q3 28 3 25V14ZM3 14H10Q13 14 13 11V4',13,17],
 VAYO:['M26 11Q26 7 22 7H7Q3 7 3 11V24Q3 27 7 27H22Q26 27 26 24M10 7V4Q10 2 13 2H17Q20 2 20 4V7M21 12L26 13 31 19 25 24 20 17ZM25 16L26 18',9,15],
 NARA:['M12 29H6Q3 29 3 26V5Q3 2 6 2H18L24 8V11M18 2V9H24M14 29L16 23 27 12 31 16 20 27ZM24 15L28 19',8,13],
 MOVA:['M30 16A14 14 0 1 1 2 16A14 14 0 1 1 30 16M16 16L21 4M8 10Q10 6 14 6M16 26Q21 26 24 22',10.5,15,11],
 Q:['M28 22L31 25 26 30 22 27A14 14 0 1 1 28 22Z',11,14],
 ARMA:['M2 14H31L29 26Q29 29 26 29H7Q4 29 4 26ZM5 14V8Q5 7 7 7H13L16 10H27Q29 10 29 12V14M9 7V4H25V10',13,20],
 LAHAR:['M5 17L11 4Q16 2 22 4L27 17Q16 22 5 17ZM8 9Q13 7 14 10Q16 11 18 7Q19 5 21 8L24 10M5 17V21Q16 26 27 21V17L31 16 28 14 26 15M7 22Q5 28 3 25Q1 22 5 20M25 22Q28 28 29 24Q30 22 27 21M10 24V29H15M17 29H22V24',13,12]
}
const ns='http://www.w3.org/2000/svg'
function svg(tag,attrs,parent){
 const el=document.createElementNS(ns,tag)
 for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v)
 parent.append(el);return el
}
const rad=Math.PI/180,tiles=[]
const rows=[
 {ids:['LIFI','FUTO','NORI','SORA','NOMA'],r:560,speed:2.5},
 {ids:['LISA','LIVA','VAYO','NARA'],r:418,speed:-3.9},
 {ids:['MOVA','Q','ARMA','LAHAR'],r:276,speed:5.7}
]
function point(r,a){return [Math.cos(a*rad)*r,Math.sin(a*rad)*r].join(' ')}
function sector(r,a,half=68){
 const u=r-half,v=r+half
 return 'M'+point(u,-a)+' L'+point(v,-a)+' A'+v+' '+v+' 0 0 1 '+point(v,a)+' L'+point(u,a)+' A'+u+' '+u+' 0 0 0 '+point(u,-a)+'Z'
}
function highlight(t,e){
 if(drag?.used)return; if(hot!==t){clearHot();hot=t;t.el.classList.add('hot')}
 if(e.pointerType==='touch')return
 hint.textContent=t.id;hint.hidden=false;hint.style.color=apps[t.id][3]
 hint.style.transform='translate('+Math.min(innerWidth-86,e.clientX+16)+'px,'+(e.clientY+17)+'px)'
}
function clearHot(){hot?.el.classList.remove('hot');hot=null;hint.hidden=true}
svg('path',{transform:'translate(215 645) rotate(-50)',fill:'transparent','pointer-events':'auto',d:sector(418,49,213)},wheel)
for(const row of rows){
 row.step=80/row.ids.length;row.phase=0
 const group=svg('g',{transform:'translate(215 645)'},wheel)
 // Two additional tiles wrap outside the faded edges.
 for(let j=0;j<2*row.ids.length;j++){
  const el=svg('g',{class:'tile',role:'button',tabindex:'-1'},group)
  const path=sector(row.r,row.step/2-135/row.r)
  svg('path',{class:'plate',d:path},el)
  const icon=svg('g',{},el),center=svg('g',{transform:'translate(16 16)'},icon),mark=svg('g',{class:'mark'},center)
  const shape=svg('path',{fill:'none',stroke:'currentColor','stroke-width':2,'stroke-linecap':'round','stroke-linejoin':'round'},mark)
  const eyes=svg('path',{fill:'none',stroke:'currentColor','stroke-width':2.95,'stroke-linecap':'round'},mark)
  shape.setAttribute('transform','translate(-16 -16)');eyes.setAttribute('transform','translate(-16 -16)');const tile={el,icon,shape,eyes,row,j};tiles.push(tile)
  el.onpointerenter=e=>highlight(tile,e)
  el.onpointermove=e=>{if(!drag)highlight(tile,e)}
  el.onpointerleave=()=>{if(hot===tile)clearHot()}
  el.onclick=()=>{if(performance.now()>ignoreUntil)choose(tile.id)}
  el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();choose(tile.id)}}
 }
}
const mod=(x,n)=>(x%n+n)%n
function render(){
 for(const t of tiles){
  const {row:r,j,el,icon}=t
  const index=j%r.ids.length
  const angle=mod((j+.5)*r.step+r.phase+35,160)-120
  if(angle < -101 || angle>11){if(!t.off){el.style.display='none';el.setAttribute('tabindex','-1');el.setAttribute('aria-hidden','true');t.off=true}continue}
  if(t.off){el.style.display='';t.off=false;t.ready=false}
  const id=r.ids[index]
  if(t.id!==id){
   if(t===hot)clearHot()
   t.id=id;const [shape,x,y,gap=7]=marks[id]
   t.shape.setAttribute('d',shape)
   t.eyes.setAttribute('d','M'+x+' '+y+'v3m'+gap+' -3v3')
   el.style.setProperty('--tone',apps[id][3])
   el.classList.toggle('active',selected===id)
   el.setAttribute('aria-label',id);el.setAttribute('aria-pressed',String(selected===id))
  }
  const middle=angle>=-85&&angle< -5;if(t.middle!==middle){t.ready=false;t.middle=middle}
  if(!t.ready)el.setAttribute('tabindex',middle?'0':'-1')
  if(!t.ready){el.setAttribute('aria-hidden',String(!middle));t.ready=true}
  el.setAttribute('transform','rotate('+(angle-(portrait.matches?45:0))+')')
  icon.setAttribute('transform','translate('+r.r+' 0) rotate('+(-angle+(portrait.matches?45:0))+') scale('+(r.r===276?2.22:2.68)+') translate(-16 -16)')
 }
}
let last=0,idle=paused?0:1,inertia=0,ignoreUntil=0,wait=0
let mx=0,my=0,x=0,y=0
function paint(){
 if(!scene)return
 for(const img of scene.children){
  if(img.classList.contains('bg')){
   img.style.transform='perspective(1700px) translate3d('+(-x*1.5)+'%,'+(-y*1.25)+'%,0) rotateY('+(-x*1.45)+'deg) rotateX('+(y*1.2)+'deg) scale(1.08)'
  }else if(['kertas','burung','buku','peta','pita','debu','kilau'].includes(img.className.split(' ')[0])){
   img.style.transform='translate3d('+(x*1.55)+'%,'+(y*1.05)+'%,0) rotate('+(x*.85)+'deg)'
  }
 }
}
function loop(now){
 if(page!=="jelajah"){return}
 const dt=Math.max(0,Math.min(50,now-last));last=now
 const target=paused||over||keys||drag||now<wait?0:1
 idle+=(target-idle)*(1-Math.exp(-dt/(target?360:45)))
 if(idle<.002)idle=0
 const dx=inertia*(1-Math.exp(-dt/115));inertia-=dx
 if(Math.abs(inertia)<.006)inertia=0
 if(idle||dx){
  for(const r of rows)r.phase=mod(r.phase+idle*r.speed*dt/1000+dx,160)
  render()
 }
 if(Math.abs(mx-x)+Math.abs(my-y)>.0002){
  const k=1-Math.exp(-dt/105);x+=(mx-x)*k;y+=(my-y)*k;paint()
 }
 frame=requestAnimationFrame(loop)
}
function turn(degrees){
 clearHot();wait=performance.now()+1100
 if(paused){rows.forEach(r=>r.phase+=degrees);render()}
 else inertia=Math.max(-54,Math.min(54,inertia+degrees))
}
window.addEventListener('wheel',e=>{
 if($("#profile").open||page!=="jelajah"||e.ctrlKey||e.metaKey)return
 e.preventDefault()
 const delta=Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX
 turn(Math.max(-18,Math.min(18,delta*(e.deltaMode===1?4:e.deltaMode===2?18:.143))))
},{passive:false})
ring.onpointerenter=e=>{if(e.pointerType!=='touch')over=true,idle=0}
ring.onpointerleave=()=>{over=false;clearHot()}
ring.onfocusin=e=>{keys=e.target.matches(':focus-visible')}
ring.onfocusout=()=>keys=false
ring.onpointerdown=e=>{
 if(e.button!==0)return
 const bounds=ring.getBoundingClientRect()
 ignoreUntil=0;drag={start:e.clientY,sx:e.clientX,pos:e.clientY,prevX:e.clientX,unit:650/bounds.height,used:false}
 inertia=0;idle=0
}
window.addEventListener('pointermove',e=>{
 if($("#profile").open||page!=="jelajah")return; if(drag){
  if(Math.hypot(e.clientY-drag.start,e.clientX-drag.sx)>6)drag.used=true
  if(drag.used){
   clearHot();ignoreUntil=performance.now()+300
   const shift=portrait.matches?(e.clientX-drag.prevX)*drag.unit*.16:((e.clientY-drag.pos)+(e.clientX-drag.prevX)*.6)*drag.unit*.12
   rows.forEach(r=>r.phase+=shift);render()
  }
  drag.pos=e.clientY;drag.prevX=e.clientX
 }else if(!paused){
  mx=2*e.clientX/innerWidth-1;my=2*e.clientY/innerHeight-1
 }
})
function end(e){
 if(drag?.used)ignoreUntil=performance.now()+100
 drag=null
 if(e.pointerType==='touch'){over=false;clearHot();mx=my=0;wait=performance.now()+1000}
}
window.addEventListener('pointerup',end);window.addEventListener('pointercancel',end)
window.addEventListener('blur',()=>{drag=null;over=false;mx=my=0;clearHot()})
document.documentElement.onpointerleave=()=>{mx=my=0}
window.onkeydown=e=>{
 if($('#profile').open)return
 if(page!=="jelajah"||e.altKey||e.metaKey||e.ctrlKey)return
 const key=e.key
 if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(key)){
  e.preventDefault();const step=key==='ArrowRight'||key==='ArrowDown'?1:-1
  const id=names[mod(names.indexOf(selected)+step,13)]
  const row=rows.find(r=>r.ids.includes(id))
  row.phase=0;inertia=idle=0;wait=performance.now()+1750;render()
  if(ring.contains(document.activeElement))document.activeElement.blur()
  choose(id)
 }else if(key==='Enter'&&document.activeElement===document.body)$('#launch').click()
}
function syncMotion(){
 const b=$('#motion')
 b.title=paused?'Aktifkan gerakan':'Jeda gerakan'
 b.setAttribute('aria-label',b.title)
 b.innerHTML='<svg class="ui" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="'+(paused?'M10 8L16 12L10 16Z':'M10 9V15M14 9V15')+'"/></svg>'
 if(paused){idle=inertia=0;mx=my=x=y=0;paint();$('#menu').onpointerleave()}
 document.body.classList.toggle('still',paused)
 $('.toggle').innerHTML=b.innerHTML;$('.toggle').title=b.title;$('.toggle').setAttribute('aria-label',b.title)
}
$('#motion').onclick=()=>{paused=!paused;syncMotion()}
reduce.onchange=()=>{paused=reduce.matches;syncMotion()}
$('#full').hidden=!document.fullscreenEnabled
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{notice('Layar penuh tidak tersedia')}}
