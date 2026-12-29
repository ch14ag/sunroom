function initCleanView(){
 const e=document.getElementById('estate'), btn=document.getElementById('motionBadge');
 let timer;
 function wake(){if(!e.classList.contains('clean'))return;
 btn.classList.add('awake');clearTimeout(timer);timer=setTimeout(()=>btn.classList.remove('awake'),1900)}
 function set(on){if(on)btn.blur();
 e.classList.toggle('clean',on);btn.setAttribute('aria-pressed',String(on));
 btn.querySelector('span').textContent=on?'Show controls':'Clean view';
 btn.title=on?'Show controls (Esc)':'Hide controls for a clear view (C)';
 if(on)wake();
 }
 btn.addEventListener('click',()=>set(!e.classList.contains('clean')));
 e.addEventListener('pointerdown',wake);
 e.addEventListener('pointermove',ev=>{if(!ev.buttons)wake()});
 document.addEventListener('keydown',ev=>{
 if(!e.getClientRects().length||e.classList.contains('expanded')||ev.repeat||ev.ctrlKey||ev.altKey||ev.metaKey||ev.target.closest('input,textarea,select,[contenteditable]'))return;
 if(ev.key==='Escape'&&e.classList.contains('clean'))set(false);
 else if(ev.key.toLowerCase()==='c'&&!document.querySelector('#overlay')?.getClientRects().length)set(!e.classList.contains('clean'));
 });
 new MutationObserver(()=>{if(e.hidden||e.classList.contains('expanded')||!e.getClientRects().length){if(e.classList.contains('clean'))set(false)}}).observe(e,{attributes:true,attributeFilter:['class','hidden']});
}
