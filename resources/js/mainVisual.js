// 메인 비주얼의 빨간 도형 상단을 GNB 아래에 고정합니다. PNG 원본은 그대로 사용합니다.
(() => {
 'use strict';
 const visuals = {
  desktop: {width:3840, height:2080, redTop:200, gap:1, navHeight:100},
  mobile: {width:2160, height:3840, redTop:596, gap:20, navHeight:58}
 };
 document.querySelectorAll('header[data-main-visual]').forEach(header => {
  const visual = visuals[header.dataset.mainVisual];
  if (!visual || header.dataset.mainVisualReady === 'true') return;
  header.dataset.mainVisualReady = 'true';
  const banner = header.querySelector('.line-btn');
  const nav = header.querySelector('[data-gnb]');
  let scheduled = false;
  function positionVisual() {
   scheduled = false;
   const bounds = header.getBoundingClientRect();
   const bannerHeight = banner?.getBoundingClientRect().height || 0;
   const navHeight = nav?.getBoundingClientRect().height || visual.navHeight;
   if (!bounds.width || !bounds.height) return;
   const redTop = navHeight + visual.gap;
   // 가로 폭에 맞춥니다. 화면 높이 때문에 이미지를 키워 좌우를 자르지 않습니다.
   const scale = bounds.width / visual.width;
   header.style.setProperty('--main-visual-size',`${visual.width * scale}px ${visual.height * scale}px`);
   header.style.setProperty('--main-visual-top',`${bannerHeight + redTop - visual.redTop * scale}px`);
   if (header.dataset.mainVisual === 'mobile') {
    // Figma 375×611 Hero: 원본 이미지는 375px 폭에서 위로 27.833px 크롭됩니다.
    const ratio = bounds.width / 375;
    const designRedTop = visual.redTop * 375 / visual.width - 27.8333333333;
    const origin = bannerHeight + redTop - designRedTop * ratio;
    const positions = {'--main-hero-height':611,'--main-title-y':257,'--main-search-y':401,'--main-scroll-y':562,'--main-scroll-label-y':572};
    Object.entries(positions).forEach(([name,y]) => header.style.setProperty(name,`${origin + y * ratio}px`));
   }
  }
  function schedulePosition() {
   if (scheduled) return;
   scheduled = true;
   window.requestAnimationFrame(positionVisual);
  }
  positionVisual();
  window.addEventListener('resize',schedulePosition);
  window.addEventListener('load',schedulePosition,{once:true});
  document.fonts?.ready.then(schedulePosition);
  if (typeof ResizeObserver !== 'undefined') {
   const observer = new ResizeObserver(schedulePosition);
   [header,banner,nav].filter(Boolean).forEach(element => observer.observe(element));
  }
 });
})();
