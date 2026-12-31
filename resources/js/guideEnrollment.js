// 신청 안내: 목차 앵커, 현재 섹션 표시. 스티키 배치는 페이지 CSS에서 처리합니다.
(() => {
 'use strict';
 const enrollmentUrls = {
  signup: '' // 회원가입 URL 확정 후 여기에 입력하면 카드 링크에 반영됩니다.
 };
 document.querySelectorAll('[data-enrollment-signup]').forEach(link => {
  if (enrollmentUrls.signup) {
   link.href = enrollmentUrls.signup;
   link.removeAttribute('aria-disabled');
  } else {
   link.addEventListener('click',event => event.preventDefault());
  }
 });
 const guide = document.querySelector('[data-enrollment-guide]');
 if (!guide) return;
 const sections = Array.from(guide.querySelectorAll('.enrollmentGuideSection[id]'));
 const links = Array.from(guide.querySelectorAll('.enrollmentToc a[href^="#"]'));
 if (!sections.length || !links.length) return;
 const header = document.querySelector('.enrollmentPage #wrap > header');
 let anchorOffset = 141;
 let scheduled = false;

 function measureHeader() {
  const height = header ? Math.ceil(header.getBoundingClientRect().height) : 101;
  document.body.style.setProperty('--enrollment-gnb-height',height+'px');
  anchorOffset = height + 40;
 }

 function setCurrent(id) {
  links.forEach(link => {
   if (link.getAttribute('href') === '#' + id) link.setAttribute('aria-current','location');
   else link.removeAttribute('aria-current');
  });
 }
 function updateCurrent() {
  scheduled = false;
  let current = sections[0];
  sections.forEach(section => {
   if (section.getBoundingClientRect().top <= anchorOffset + 1) current = section;
  });
  // 마지막 섹션이 짧아도 안내 본문 끝에 도달하면 마지막 목차를 표시합니다.
  const last = sections[sections.length - 1];
  const viewportHeight = window.innerHeight;
  if (last.getBoundingClientRect().bottom <= viewportHeight && last.getBoundingClientRect().top < viewportHeight) current = last;
  setCurrent(current.id);
 }
 function scheduleUpdate() {
  if (scheduled) return;
  scheduled = true;
  window.requestAnimationFrame(updateCurrent);
 }
 function sectionForHash(hash) {
  try {
   const id = decodeURIComponent(hash.slice(1));
   return sections.find(section => section.id === id);
  } catch (_) { return null; }
 }
 function moveTo(section, behavior) {
  window.scrollTo({top:Math.max(0,window.scrollY + section.getBoundingClientRect().top - anchorOffset),left:window.scrollX,behavior});
  section.focus({preventScroll:true});
  setCurrent(section.id);
 }
 document.querySelectorAll('[data-enrollment-anchor]').forEach(link => {
  link.addEventListener('click', event => {
   if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
   const hash = link.getAttribute('href');
   const section = sectionForHash(hash);
   if (!section) return;
   event.preventDefault();
   if (window.location.hash !== hash) window.history.pushState(null,'',hash);
   moveTo(section, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');
  });
 });
 window.addEventListener('scroll',scheduleUpdate,{passive:true});
 window.addEventListener('resize',() => { measureHeader(); scheduleUpdate(); });
 window.addEventListener('hashchange',() => {
  const section = sectionForHash(window.location.hash);
  if (section) moveTo(section,'instant');
  else scheduleUpdate();
 });
 window.addEventListener('load',() => {
  measureHeader();
  const section = sectionForHash(window.location.hash);
  if (section) moveTo(section,'instant');
  else scheduleUpdate();
 },{once:true});
 if (header && typeof ResizeObserver !== 'undefined') new ResizeObserver(() => { measureHeader(); scheduleUpdate(); }).observe(header);
 document.fonts?.ready.then(() => { measureHeader(); scheduleUpdate(); });
 measureHeader();
 updateCurrent();
})();
