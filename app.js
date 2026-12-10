const dialog=document.getElementById('study-dialog');
for(const id of ['study-open','sources-open'])document.getElementById(id).addEventListener('click',()=>dialog.showModal());
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
for(const link of document.querySelectorAll('[data-interest]')){link.target='_blank';link.rel='noopener noreferrer';link.href='https://wa.me/5563992648567?text='+encodeURIComponent('Olá, DZ8! Vi uma demonstração de site e gostaria de consultar '+link.dataset.interest+', valores e horários disponíveis. Podem me ajudar?')}
