const dialog=document.querySelector('.photo-dialog');
const largePhoto=dialog.querySelector('img');
document.querySelectorAll('[data-photo]').forEach(button=>button.addEventListener('click',()=>{largePhoto.src=button.dataset.photo;largePhoto.alt=button.querySelector('img').alt;dialog.showModal();}));
dialog.querySelector('.close-photo').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
const tabs=Array.from(document.querySelectorAll('[role=tab]'));
const panel=document.querySelector('.professional-panel');
function selectProfessional(tab){tabs.forEach(button=>{const selected=button===tab;button.setAttribute('aria-selected',String(selected));button.tabIndex=selected?0:-1;});panel.setAttribute('aria-labelledby',tab.id);panel.querySelector('img').src=tab.dataset.photoSrc;panel.querySelector('img').alt=tab.dataset.name+', profissional do Clube do Corte';panel.querySelector('.professional-name').textContent=tab.dataset.name;}
tabs.forEach((tab,index)=>{tab.addEventListener('click',()=>selectProfessional(tab));tab.addEventListener('keydown',event=>{let next;if(event.key==='ArrowDown'||event.key==='ArrowRight')next=(index+1)%tabs.length;if(event.key==='ArrowUp'||event.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;if(event.key==='Home')next=0;if(event.key==='End')next=tabs.length-1;if(next!==undefined){event.preventDefault();selectProfessional(tabs[next]);tabs[next].focus();}});});
