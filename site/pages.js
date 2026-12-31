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
 const buttons=[...document.querySelectorAll('[data-topic]')],reset=document.querySelector('#reset')
 let active=0
 function filter(){
  let n=0
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',active===i))
  for(const item of document.querySelectorAll('[data-guide]')){
   item.hidden=!!((active&&item.dataset.guide!==buttons[active].textContent)||!item.textContent.toLowerCase().includes(input.value.trim().toLowerCase()))
   if(!item.hidden)n++
  }
  document.querySelector('#results').textContent=n?n+(n===1?' guide':' guides'):'No matching guides. Try another topic or clear your search.'
  reset.hidden=!active&&!input.value
 }
 buttons.forEach((b,i)=>b.onclick=()=>{active=i;filter()})
 reset.onclick=()=>{input.value='';active=0;filter();input.focus()}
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
