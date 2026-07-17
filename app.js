const dialog=document.querySelector('#orderDialog');
const plan=document.querySelector('#plan');
const toast=document.querySelector('#toast');
document.querySelectorAll('[data-order]').forEach(button=>button.addEventListener('click',()=>{plan.value=button.dataset.order;dialog.showModal()}));
document.querySelector('.close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.querySelector('#orderForm').addEventListener('submit',async e=>{
  e.preventDefault();
  const brief=`## Hatchsmith commission request\n\n**Plan:** ${plan.value}\n**Name / handle:** ${document.querySelector('#name').value}\n**Subject:** ${document.querySelector('#type').value}\n\n### Creative brief\n${document.querySelector('#brief').value}\n\n> I understand that I should not post private reference images here. Please reply with the private upload and checkout steps.`;
  try{await navigator.clipboard.writeText(brief)}catch{window.prompt('Copy your order request:',brief)}
  toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600);
  dialog.close();
  const subject=encodeURIComponent(`[Commission] ${plan.value} — ${document.querySelector('#name').value}`);
  const body=encodeURIComponent(brief);
  window.location.href=`https://github.com/youngkermit8-coder/hatchsmith/issues/new?title=${subject}&body=${body}&labels=commission`;
});
