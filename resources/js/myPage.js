// PC/MO 마이페이지 공통 화면 이동. 실제 회원 인증/로그아웃 API는 개발 시 연동합니다.
(() => {
 const mobile = Boolean(document.querySelector('#wrap.mobileExperience, link[href="../resources/css/common_mobile.css"]'));
 const countRoutes = {
  '신청내역': 'myPage',
  '마이컬렉션': 'collection',
  '대기내역': 'myPageWaiting'
 };
 document.querySelectorAll('.myLearning .learning .state dl').forEach(item => {
  const label = item.querySelector('dt')?.textContent.replace(/\s/g, '');
  const page = countRoutes[label];
  if (!page) return;
  const target = page + (mobile ? '_mobile' : '') + '.html';
  item.tabIndex = 0;
  item.setAttribute('role', 'link');
  item.setAttribute('aria-label', label + ' ' + item.querySelector('dd').textContent.trim() + ' 보기');
  item.style.cursor = 'pointer';
  item.addEventListener('click', event => {
   event.stopPropagation();
   window.location.assign(target);
  });
  item.addEventListener('keydown', event => {
   if (event.key === 'Enter') {
    event.preventDefault();
    event.stopPropagation();
    window.location.assign(target);
   }
  });
 });

 // 고객정보 수정 외부 URL 미전달: 주소를 전달받으면 아래 한 곳에 설정하세요.
 // 주소 설정 시 모든 PC 마이페이지의 해당 링크가 외부 페이지를 새 창으로 엽니다.
 const memberEditUrl = '';
 document.querySelectorAll('[data-member-edit-link]').forEach(link => {
  if (memberEditUrl) {
   link.href = memberEditUrl;
   link.target = '_blank';
   link.rel = 'noopener noreferrer';
  } else {
   link.setAttribute('aria-disabled', 'true');
   link.addEventListener('click', event => event.preventDefault());
  }
 });

 // 개발 연동 시 각 버튼의 data-content-detail에 콘텐츠별 상세 URL을 설정합니다.
 document.querySelectorAll('[data-content-detail]').forEach(button => {
  button.addEventListener('click', () => {
   if (!button.disabled) window.location.assign(button.dataset.contentDetail);
  });
 });
})();
