(()=>{
const menu=document.querySelector('.menu'),nav=document.querySelector('#navigation')
function toggle(open){
 menu.setAttribute('aria-expanded',open)
 menu.textContent=open?'×':'☰'
 nav.classList.toggle('open',open)
 if(open)nav.querySelector('a').focus()
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggle(false)})
const input=document.querySelector('#search')
if(input){
 const topic=document.querySelector('#topic'),reset=document.querySelector('#reset')
 function filter(){
  const query=input.value.trim().toLowerCase()
  let n=0
  for(const item of document.querySelectorAll('[data-guide]')){
   const text=[item.dataset.guide,item.querySelector('h2').textContent,item.dataset.search].join(' ').toLowerCase()
   item.hidden=Boolean((topic.value&&item.dataset.guide!==topic.value)||!text.includes(query))
   if(!item.hidden)n++
  }
  reset.hidden=!topic.value&&!query
  document.querySelector('#results').textContent=reset.hidden?'':n?n+(n===1?' guide':' guides'):'No matching guides.'
 }
 topic.onchange=filter
 reset.onclick=()=>{input.value='';topic.value='';input.focus();filter()}
 input.oninput=filter;filter()
}
const devices=[...document.querySelectorAll('[data-device]')]
if(devices.length){
 function choose(i){
 devices.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
 document.querySelectorAll('[data-instructions]').forEach((p,j)=>p.hidden=j!==i)
 }
 devices.forEach((b,i)=>b.onclick=()=>choose(i))
 choose(/Android/i.test(navigator.userAgent)?1:/iPhone|iPad/i.test(navigator.userAgent)?0:2)
}
})()

document.querySelector('#print')?.addEventListener('click',()=>window.print())
