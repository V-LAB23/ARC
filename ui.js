const icons={forward:'M4 12h16M13 5l7 7-7 7',
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M8 16l2-6 6-2-2 6z',
 next:'M9 5l7 7-7 7',back:'M21 12H3m7-7-7 7 7 7',
 time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l5 2',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6'
}
for(const i of document.querySelectorAll('[data-icon]'))i.innerHTML='<svg viewBox="0 0 24 24"><path d="'+icons[i.dataset.icon]+'"/></svg>'
function clock(){
 const d=new Date(),timeZone='Asia/Jakarta'
 $('time').innerHTML=d.toLocaleDateString('id-ID',{dateStyle:'full',timeZone})+'<b>'+d.toLocaleTimeString('id-ID',{timeStyle:'short',timeZone})+' WIB</b>'
}
clock();setInterval(clock,10000)
// Coordinates of each pair of eyes in the 1672 x 941 painting.
for(const [x,y,x2,y2,w,h,tilt,tone] of [
 [237,297,264,281,15,29,-30,'#092044'],[653,135,680,127,15,26,-16,'#351b13'],
 [813,550,843,549,13,26,-3,'#321e17'],[242,762,288,772,23,44,18,'#f8dfc5'],
 [674,798,710,808,18,36,18,'#ed8116']
]){
 const period=4.5+Math.random()*5,lag=-Math.random()*period
 for(const [px,py] of [[x,y],[x2,y2]]){
  const lid=document.createElement('span')
  lid.className='lid'
  lid.style.cssText='left:'+px/16.72+'%;top:'+py/9.41+'%;width:'+w/16.72+'%;height:'+h/9.41+'%;--tilt:'+tilt+'deg;--tone:'+tone+';--period:'+period+'s;--lag:'+lag+'s'
  $('.table').append(lid)
 }
}
function position(){const phone=portrait.matches
 wheel.setAttribute('viewBox',phone?'212 8 642 642':'0 0 900 650')
}
position();portrait.addEventListener('change',position)
const tasks={LIVA:'Agenda Pimpinan',LIFI:'Anggaran',FUTO:'Hitung BBM',NORI:'Nomor Surat',SORA:'Surat Masuk',LISA:'Buat SPT',VAYO:'Buat SPPD',NARA:'Laporan Perjalanan',MOVA:'Perjalanan Dinas',LAHAR:'Laporan Magang',Q:'QR Materi Rapat',ARMA:'Arsip Materi Rapat',NOMA:'Daftar Hadir'}
function urlFor(id){return 'https://v-lab23.github.io/'+apps[id][4]}
for(const [id,label] of Object.entries(tasks)){
 const el=document.createElement('a');el.className='card';el.href=urlFor(id);el.style.setProperty('--c',apps[id][3])
 el.dataset.find=[id,label,...apps[id].slice(0,3)].join(' ').toLowerCase()
 el.innerHTML='<img src="icons/'+id+'.webp" alt=""><b>'+label+'</b><small>'+id+'</small>'
 el.onpointermove=e=>{
  if(paused||e.pointerType==='touch')return
  const b=el.getBoundingClientRect()
  el.style.setProperty('--dx',((e.clientX-b.left)/b.width-.5)*18+'px')
  el.style.setProperty('--dy',((e.clientY-b.top)/b.height-.5)*13+'px')
 }
 $('#grid').append(el)
}
$('input').oninput=()=>{
 const q=$('input').value.toLowerCase().trim().split(/\s+/)
 for(const a of $('#grid').children)a.hidden=!q.every(word=>a.dataset.find.includes(word))
 $('#empty').hidden=!!$('.card:not([hidden])')
}
$('#empty button').onclick=()=>{$('input').value='';$('input').oninput();$('input').focus()}
const stage=$('.stage')
$('#menu').onpointermove=e=>{
 if(paused||e.pointerType==='touch')return
 Array.from(stage.children).forEach((el,i)=>{
  const z=[-14,-4,15,24,34][i]
  el.style.transform='translate3d('+((e.clientX/innerWidth-.5)*z)+'px,'+((e.clientY/innerHeight-.5)*z)+'px,0)'
 })
}
$('#menu').onpointerleave=()=>{for(const el of stage.children)el.style.transform=''}
$('.toggle').onclick=()=>$('#motion').click()
let page,frame
function route(){
 const hash=location.hash.slice(1),id=names.includes(hash)?hash:null
 page=id?'jelajah':['menu','galeri','updates','jelajah'].includes(hash)?hash:'intro'
 for(const key of ['menu','galeri','updates','intro'])$('#'+key).hidden=key!==page
 $('#portal').hidden=['intro','jelajah'].includes(page)
 $('main').hidden=page!=='jelajah'
 $('#portal').scrollTop=0
 $('#back').href=page==='menu'?'#intro':'#menu'
 $('#back span').textContent=page==='menu'?'Kembali':'Menu utama'
 $('#direct').hidden=page!=='updates'
 $('#news').hidden=page==='updates'
 $('#explore').hidden=page!=='galeri'
 document.title='ARC · '+({menu:'Menu utama',updates:'Pembaruan',galeri:'Semua Aplikasi',intro:'Masuk'}[page]||selected)
 clearHot();drag=null;keys=over=false;inertia=0
 if(page==="jelajah"){cancelAnimationFrame(frame);frame=requestAnimationFrame(loop);choose(id||selected,true);wait=performance.now()+650}
 if(page==='galeri'){$('input').value='';$('input').oninput()}
}
window.addEventListener('hashchange',route)
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&document.activeElement?.tagName!=='INPUT'&&!document.fullscreenElement)location.hash=page==='menu'||page==='intro'?'intro':'menu'
 if(e.key==='Enter'&&page==='intro')location.hash='menu'
})
