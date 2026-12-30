// Mobile publishing interactions. No member, order, cancellation or payment API calls.
(() => {
 const root = document.querySelector('#wrap.mobileExperience');
 if (!root) return;
 const page = root.dataset.mobilePage;
 const routes = {
  '나의현황':'myPage_mobile.html', '마이페이지':'myPage_mobile.html',
  '대기내역':'myPageWaiting_mobile.html', '결제내역':'myPagePayment_mobile.html',
  '자녀고객관리':'myPageChildren_mobile.html', '로그인보안설정':'myPagSecurity_mobile.html',
  '마이컬렉션':'collection_mobile.html', '수강신청하기':'collection_mobile.html'
 };
 root.querySelectorAll('a[href="#"]').forEach(link => {
  const text = link.textContent.replace(/\s/g,'').replace(/\d+(?:명|개)?$/,'');
  if (routes[text]) link.href = routes[text];
 });
 root.querySelectorAll('header .login').forEach(link => { link.href='myPage_mobile.html'; });
 root.querySelectorAll('header .cart').forEach(link => { link.href='collection_mobile.html'; });
 root.querySelectorAll('header .navigat .home').forEach(button => button.addEventListener('click', () => window.location.assign('index_mobile.html')));
 root.querySelectorAll('header .navigat .his').forEach(button => button.addEventListener('click', () => window.location.assign('myPagePayment_mobile.html')));
 root.querySelectorAll('header .navigat > a').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  if (window.history.length > 1) window.history.back(); else window.location.assign('myPage_mobile.html');
 }));
 root.querySelectorAll('footer > a').forEach(button => button.addEventListener('click', event => {
  event.preventDefault(); window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }));
 root.querySelectorAll('[data-mobile-back]').forEach(link => link.addEventListener('click', event => {
  event.preventDefault();
  if (window.history.length > 1) window.history.back(); else window.location.assign(link.getAttribute('href'));
 }));
 const summary = root.querySelector('.checkoutSummary') || (page==='myPageRefund' ? root.querySelector('.lastPrice') : null);
 if (summary) {
  const updateHeight = () => root.style.setProperty('--mobile-summary-height', Math.ceil(summary.getBoundingClientRect().height)+'px');
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(updateHeight).observe(summary);
  window.addEventListener('resize', updateHeight); updateHeight();
 }
 if (page==='myPage') {
  root.querySelector('.otherMenu')?.classList.remove('blind');
 }
 if (page==='myPageWaiting') {
  const remove = Array.from(root.querySelectorAll('.infoContent > button')).find(button => button.textContent.includes('마감 콘텐츠 삭제'));
  const closedRows = () => Array.from(root.querySelectorAll('.lectureList > ul > li')).filter(row => row.querySelector('button.end'));
  const updateClosedDeletion = () => { if (remove) remove.disabled = closedRows().length === 0; };
  remove?.addEventListener('click', () => {
   closedRows().forEach(row => row.remove());
   updateClosedDeletion();
  });
  updateClosedDeletion();
  const waitingList = root.querySelector('.lectureList');
  if (waitingList && typeof MutationObserver !== 'undefined') new MutationObserver(updateClosedDeletion).observe(waitingList, {childList:true, subtree:true});
  root.querySelectorAll('.lectureList .appli').forEach(button => button.addEventListener('click', () => { if(!button.disabled) window.location.assign('paymentCheck_mobile.html'); }));
 }
 if (page==='myPagePayment') {
  const refundLink = document.querySelector('#paymentCancelPopup [data-refund-link]');
  refundLink?.addEventListener('click', () => window.location.assign(refundLink.dataset.go));
  const selectedCancel=Array.from(root.querySelectorAll('[data-popup-open="paymentCancelPopup"]')).find(button=>button.textContent.includes('선택한 콘텐츠'));
  const update = () => { if(selectedCancel) selectedCancel.disabled=!root.querySelector('.lectureList input[type="checkbox"]:checked:not(:disabled)'); };
  root.addEventListener('change',update);update();
  let course=null;
  root.querySelectorAll('[data-popup-open="paymentChildrenPopup"]').forEach(button=>button.addEventListener('click',()=>{course=button.closest('li');}));
  document.querySelectorAll('[data-apply-history-children]').forEach(button=>button.addEventListener('click',()=>{
   if(button.disabled || !course) return;
   const selected=Array.from(button.closest('.historyPopup').querySelectorAll('tbody input:checked'));
   const names=selected.map(input=>input.closest('tr').cells[1].textContent.trim());
   let line=course.querySelector('[data-mobile-children]');
   if(!line){line=document.createElement('dd');line.dataset.mobileChildren='';course.querySelector('.subject dl').append(line);}
   line.textContent='자녀 '+names.join(', ');
  }));
  const filters=root.querySelectorAll('.paySearch .current input');
  filters.forEach((filter,index)=>filter.addEventListener('change',()=>{
   const labels=['','참여 예정','참여 중','참여 완료','취소'];
   root.querySelectorAll('.lectureList > ul > li').forEach(row=>{
    row.hidden=index!==0 && !row.querySelector('.subject')?.textContent.includes(labels[index]);
   });
  }));
  root.querySelector('.paySearch fieldset button')?.addEventListener('click',event=>event.preventDefault());
 }
 if (page==='myPageChildren') {
  const updateEmptyState = () => {
   const empty = root.querySelector('.chilList .nodata');
   if (empty) empty.closest('tr').hidden = Boolean(root.querySelector('.chilList input[type="checkbox"]'));
  };
  root.querySelector('.chilList')?.addEventListener('change', updateEmptyState);
  updateEmptyState();
  document.querySelector('[data-confirm-child-delete]')?.addEventListener('click',()=>{
   root.querySelectorAll('.chilList input:checked:not(:disabled)').forEach(input=>input.closest('tr').remove());
   root.querySelector('.chilList')?.dispatchEvent(new Event('change',{bubbles:true}));
  });
 }
 if (page==='myPagSecurity') {
  const toggle=root.querySelector('#securityCheck');
  const label=root.querySelector('label[for="securityCheck"]');
  toggle?.addEventListener('change',()=>{label.textContent=toggle.checked?'사용중':'미사용';});
 }
 if (page==='myPagQna') {
  const form=root.querySelector('.qna');
  if(!form) return;
  const textFields=Array.from(form.querySelectorAll('fieldset input[type="text"]'));
  const phone=textFields.slice(0,2), email=textFields.slice(2,4), title=textFields.at(-1);
  const body=form.querySelector('textarea');
  const consent=form.querySelector('#chkY');
  const requiredConsent=form.querySelector('input[title="전화번호 수집 동의"]');
  const all=form.querySelector('#all');
  const buttons=form.querySelectorAll('.btnWrap button');const submit=buttons[buttons.length-1];
  const method=form.querySelectorAll('input[name="reception"]');
  body.maxLength=2000;
  email.forEach(field=>{field.disabled=false;});
  function update(){
   const mailRequired=Boolean(form.querySelector('#mail:checked') || form.querySelector('#phoneMail:checked'));
   const phoneRequired=Boolean(form.querySelector('#phone:checked') || form.querySelector('#phoneMail:checked'));
   phone.forEach(field=>{field.disabled=!phoneRequired;});email.forEach(field=>{field.disabled=!mailRequired;});
   submit.disabled=!(consent.checked && requiredConsent.checked && title.value.trim() && body.value.trim() && (!phoneRequired || phone.every(field=>/^\d{3,4}$/.test(field.value))) && (!mailRequired || email.every(field=>field.value.trim())));
   const count=body.nextElementSibling?.querySelector('strong');if(count)count.textContent=body.value.length;
  }
  all.addEventListener('change',()=>{form.querySelectorAll('.table input[type="checkbox"]').forEach(input=>{input.checked=all.checked;});});
  form.addEventListener('input',update);form.addEventListener('change',update);
  method.forEach(input=>input.addEventListener('change',update));update();
  buttons[0].addEventListener('click',()=>window.location.assign('myPage_mobile.html'));
 }
})();
