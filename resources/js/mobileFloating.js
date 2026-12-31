// Shared mobile TOP behavior. Menu/brand buttons are hidden by mobileFloating.css.
(() => {
 const menus = Array.from(document.querySelectorAll('.floting'));
 const updateVisibility = () => {
  const scrolled = (window.scrollY || window.pageYOffset || 0) > 0;
  menus.forEach(menu => {
   menu.hidden = !scrolled;
   menu.setAttribute('data-scrolled', String(scrolled));
  });
 };
 updateVisibility();
 window.addEventListener('scroll', updateVisibility, {passive:true});
 window.addEventListener('pageshow', updateVisibility);
 document.querySelectorAll('.floting .top').forEach(button => {
  button.setAttribute('aria-label', '맨 위로');
  button.addEventListener('click', event => {
   event.preventDefault();
   window.scrollTo({top:0, behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
 });
})();
