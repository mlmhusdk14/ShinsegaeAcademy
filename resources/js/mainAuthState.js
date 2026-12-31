// 퍼블리싱용 로그아웃 메인 상태입니다. 실제 세션 종료 및 인증 처리는 개발 시 연동합니다.
(() => {
 if (new URLSearchParams(window.location.search).get('auth') !== 'logged-out') return;

 document.querySelectorAll('[data-main-auth-only]').forEach(item => {
  item.hidden = item.dataset.mainAuthOnly !== 'guest';
 });
 document.querySelectorAll('header .login, header .cart').forEach(link => {
  link.href = 'login.html';
 });
})();
