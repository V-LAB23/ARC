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
// Eye positions and cup origin are specific to each illustration.
function dressDesk(phone){
 document.querySelectorAll('.lid').forEach(el=>el.remove())
 const [W,H]=phone?[470,835]:[835,470]
 $('.ambience').setAttribute('viewBox',phone?'60 -40 940 1670':'0 0 1670 940')
 const pairs=phone?[
 [99,171,112,163,7,14,-30,'#092044'],[297,95,311,91,7,14,-14,'#143b22'],
 [381,294,396,293,7,13,0,'#321e17'],[108,389,131,394,12,21,18,'#f8dfc5'],[310,415,329,419,10,18,15,'#ed8116']
 ]:[
 [118,148,132,140,7,14,-30,'#092044'],[335,70,349,66,7,13,-15,'#143b22'],
 [406,275,421,274,7,13,0,'#321e17'],[120,381,143,386,12,22,18,'#f8dfc5'],[337,399,355,404,9,18,18,'#ed8116']
 ]
 for(const [x,y,x2,y2,w,h,tilt,tone] of pairs){
  const period=4.5+Math.random()*5,lag=-Math.random()*period
  for(const [px,py] of [[x,y],[x2,y2]]){
   const lid=document.createElement('span')
   lid.className='lid'
   lid.style.cssText='left:'+px*100/W+'%;top:'+py*100/H+'%;width:'+w*100/W+'%;height:'+h*100/H+'%;--tilt:'+tilt+'deg;--tone:'+tone+';--period:'+period+'s;--lag:'+lag+'s'
   $('.table').append(lid)
  }
 }
}
function position(){const phone=portrait.matches;dressDesk(phone)
 wheel.setAttribute('viewBox',phone?'-235 10 900 640':'0 0 900 650')
 if(tiles.length)render()
}
position();portrait.addEventListener('change',position)
const iconPath=id=>'icons/'+id+'.webp?v=2600'
const tasks={LIVA:'Agenda Pimpinan',LIFI:'Anggaran',FUTO:'Hitung BBM',NORI:'Nomor Surat',SORA:'Surat Masuk',LISA:'Buat SPT',VAYO:'Buat SPPD',NARA:'Laporan Perjalanan',MOVA:'Perjalanan Dinas',LAHAR:'Laporan Magang',Q:'QR Materi Rapat',ARMA:'Arsip Materi Rapat',NOMA:'Daftar Hadir'}
function urlFor(id){return 'https://v-lab23.github.io/'+apps[id][4]}
for(const [id,label] of Object.entries(tasks)){
 const el=document.createElement('a');el.className='card';el.href=urlFor(id);el.target='_blank';el.rel='noopener';el.style.setProperty('--c',apps[id][3])
 el.dataset.find=[id,label,...apps[id].slice(0,3)].join(' ').toLowerCase()
 el.innerHTML='<img src="'+iconPath(id)+'" alt=""><b>'+label+'</b><small>'+id+'</small>'
 el.onpointermove=e=>{
  if(paused||e.pointerType==='touch')return
  const b=el.getBoundingClientRect()
  el.style.setProperty('--dx',((e.clientX-b.left)/b.width-.5)*18+'px')
  el.style.setProperty('--dy',((e.clientY-b.top)/b.height-.5)*13+'px')
 }
 const wrap=document.createElement('div'),info=document.createElement('button')
 wrap.className='entry';wrap.dataset.find=el.dataset.find
 info.className='about';info.setAttribute('aria-label','Profil '+id);info.setAttribute('aria-haspopup','dialog')
 info.innerHTML='<svg class="ui" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v6m0-10v.4"/></svg>'
 info.onclick=()=>showProfile(id)
 wrap.append(el,info);$('#grid').append(wrap)
}
$('input').oninput=()=>{
 const q=$('input').value.toLowerCase().trim().split(/\s+/)
 for(const a of $('#grid').children)a.hidden=!q.every(word=>a.dataset.find.includes(word))
 const total=document.querySelectorAll('.entry:not([hidden])').length
 $('#count').textContent=total+' aplikasi'
 $('#empty').hidden=total>0
}
$('#empty button').onclick=()=>{$('input').value='';$('input').oninput();$('input').focus()}
const stage=$('.stage')
$('#portal').onpointermove=e=>{
 if(page!=="menu"||paused||e.pointerType==="touch")return
 Array.from(stage.children).forEach((el,i)=>{
  const z=23
  el.style.transform='translate3d('+((e.clientX/innerWidth-.5)*z)+'px,'+((e.clientY/innerHeight-.5)*z)+'px,0)'
 })
}
$('#portal').onpointerleave=()=>{for(const el of stage.children)el.style.transform=''}
$('#menu').onpointerleave=$('#portal').onpointerleave
$('.toggle').onclick=()=>$('#motion').click()
var page,frame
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
 if($('#profile').open)return
 if(e.key==='Escape'&&document.activeElement?.tagName!=='INPUT'&&!document.fullscreenElement)location.hash=page==='menu'||page==='intro'?'intro':'menu'
 if(e.key==='Enter'&&page==='intro')location.hash='menu'
})
