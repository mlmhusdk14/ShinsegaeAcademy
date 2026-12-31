// 공통 GNB: 메뉴/목적지는 아래 config에서, 화면별 상태는 [data-gnb] 속성에서 관리합니다.
// 실제 인증 API는 개발 연동 대상이며, 퍼블리싱 상태 확인에는 ?auth=logged-in / logged-out을 사용합니다.
(() => {
 'use strict';
 const config = {
  salonUrl: '', // 주소 확정 후 설정. PC/MO 공통으로 적용합니다.
  catalogUrls: {}, // 점포 key별 카탈로그 URL. 예: gangnam: '확정된 URL'
  routes: {
   home: ['index.html', 'index_mobile.html'],
   contents: ['classSearch.html', 'classSearch_mobile.html'],
   curation: ['classCuration.html', 'classCuration_mobile.html'],
   schedule: ['classSchedule.html', 'classSchedule_mobile.html'],
   academy: ['academyIntro.html', 'academyIntro_mobile.html'],
   enrollment: ['guideEnrollment.html', 'guideEnrollment.html'],
   benefits: ['guideBoon.html', 'guideBoon.html'],
   notice: ['notice.html', 'notice_mobile.html'],
   mypage: ['myPage.html', 'myPage_mobile.html'],
   collection: ['collection.html', 'collection_mobile.html'],
   login: ['login.html', 'login_mobile.html'],
   history: ['myPagePayment.html', 'myPagePayment_mobile.html']
  },
  branches: [
   ['gangnam', '강남점'], ['gimhae', '김해점'], ['daegu', '대구신세계'],
   ['daejeon', '대전신세계 Art & Science'], ['masan', '마산점'], ['main', '본점'],
   ['centum', '센텀시티'], ['hanam', '스타필드 하남점'], ['southcity', '신세계 사우스시티'],
   ['uijeongbu', '의정부점'], ['cheonan', '천안아산점'], ['timessquare', '타임스퀘어점']
  ],
  menus: [
   {key:'contents', label:'콘텐츠', items:[['contents','콘텐츠'],['curation','큐레이션'],['schedule','콘텐츠 스케줄']]},
   {key:'catalog', label:'카탈로그'},
   {key:'academy', label:'신세계 아카데미', items:[['academy','아카데미 소개']]},
   {key:'guide', label:'서비스', items:[['benefits','고객 혜택'],['enrollment','신청 안내'],['notice','공지사항']]}
  ]
 };
 const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
 function address(key, options, auth = options.auth) {
  const destination = key === 'salon' ? config.salonUrl : config.routes[key]?.[options.mobile ? 1 : 0];
  if (!destination) return '';
  if (/^(?:https?:)?\/\//.test(destination)) return destination;
  const url = new URL(destination, options.url);
  url.searchParams.set('auth', auth);
  return destination.split(/[?#]/,1)[0] + url.search + url.hash;
 }
 function routeAttributes(key, options) {
  const href = address(key, options);
  return href ? `href="${escape(href)}"` : `href="#" data-gnb-pending="${escape(key)}" aria-disabled="true"`;
 }
 function image(file, className) {
  return `<img src="../resources/images/${file}" class="${className}" alt="" aria-hidden="true">`;
 }
 function iconLayers(file, className) {
  return image(`${file}.svg`, `gnbGlyph gnbGlyph--default ${className}`)
   + image(`${file}_hover.svg`, `gnbGlyph gnbGlyph--hover ${className}`);
 }
 function icon(type, options) {
  if (type === 'mypage') return iconLayers('gnb_profile', 'gnbProfileGlyph');
  if (type === 'collection') {
   if (options.auth !== 'logged-in' || options.count === 0) return iconLayers('gnb_collection', 'gnbCollectionGlyph');
   return iconLayers('gnb_collection_outline','gnbCollectionOutline') + iconLayers('gnb_collection_handle','gnbCollectionHandle') + `<span class="gnbCount">${escape(options.count)}</span>`;
  }
  if (options.auth !== 'logged-in') return iconLayers('gnb_login','gnbLoginGlyph');
  return iconLayers('gnb_logout_door','gnbLogoutDoor') + iconLayers('gnb_logout_line','gnbLogoutLine') + iconLayers('gnb_logout_arrow','gnbLogoutArrow');
 }
 function tools(options, drawer = false) {
  const authHref = options.auth === 'logged-in' ? address('home',options,'logged-out') : address('login',options,'logged-out');
  return `<ul class="gnbTools${drawer ? ' gnbDrawerTools' : ''}">
   <li><a ${routeAttributes('mypage',options)} class="gnbIcon login" aria-label="마이페이지">${icon('mypage',options)}</a></li>
   <li class="gnbDivider" aria-hidden="true">${image('gnb_separator.svg','gnbSeparator')}</li>
   <li><a ${routeAttributes('collection',options)} class="gnbIcon cart" aria-label="마이컬렉션">${icon('collection',options)}</a></li>
   <li class="gnbDivider gnbAuthDivider" aria-hidden="true">${image('gnb_separator.svg','gnbSeparator')}</li>
   <li class="gnbAuthItem"><a href="${escape(authHref)}" class="gnbIcon gnbAuthLink" aria-label="${options.auth === 'logged-in' ? '로그아웃' : '로그인'}">${icon('auth',options)}</a></li>
  </ul>`;
 }
 function account(options) {
  return options.auth === 'logged-in'
   ? `<a ${routeAttributes('mypage',options)} class="gnbAccount"><strong>${escape(options.name)}</strong><span> 고객님</span></a>`
   : `<a ${routeAttributes('login',options)} class="gnbAccount">로그인</a>`;
 }
 function render(options) {
  const menus = config.menus.map(menu => {
   const items = menu.key === 'catalog'
    ? config.branches.map(([key,label]) => {
       const href = config.catalogUrls[key];
       return `<li><a ${href ? `href="${escape(href)}"` : `href="#" data-gnb-pending="catalog-${key}" aria-disabled="true"`}>${escape(label)}</a></li>`;
      }).join('')
    : menu.items.map(([key,label]) => `<li><a ${routeAttributes(key,options)}>${escape(label)}</a></li>`).join('');
   const target = menu.items?.[0]?.[0];
   return `<li class="gnbMenuItem${menu.key === options.active ? ' active' : ''}" data-gnb-menu="${menu.key}">
    <a ${target ? routeAttributes(target,options) : 'href="#"'} class="gnbTrigger" aria-expanded="false" aria-controls="gnb-submenu-${menu.key}">${escape(menu.label)}</a>
    <div class="gnbSubmenu gnbSubmenu--${menu.key}" id="gnb-submenu-${menu.key}" hidden>
     <div class="gnbSubmenuInner"><ul class="gnbSubmenuLinks">${items}</ul></div>
    </div>
   </li>`;
  }).join('');
  return `<div class="gnbBar">
   <div class="gnbLeft">
    <h1 class="gnbLogo"><a ${routeAttributes('home',options)} aria-label="신세계 아카데미 메인으로">${image('gnb_logo.svg','gnbLogoImage')}</a></h1>
    <div class="gnbBrandSwitch seachToggle" aria-label="브랜드 선택"><a ${routeAttributes('home',options)} class="on" aria-current="page">아카데미</a><a ${routeAttributes('salon',options)}>살롱</a></div>
   </div>
   <nav class="gnbNavigation" aria-label="주 메뉴">
    <div class="gnbDrawerMeta">${tools(options,true)}<p>${account(options)}${options.auth === 'logged-in' ? '<br>신세계아카데미 방문을 환영합니다.' : ' 하시고<br>신세계아카데미의 다양한 콘텐츠를 만나보세요.'}</p></div>
    <div class="navList"><ul class="activeSub">${menus}</ul></div>
   </nav>
   <div class="gnbUtility">${account(options)}${tools(options)}</div>
   <div class="navigat gnbMobileNavigation">
    <a ${routeAttributes('home',options)} data-gnb-back aria-label="이전 화면">이전</a>
    <a ${routeAttributes('home',options)} class="home" aria-label="홈">홈</a>
    <a ${routeAttributes('history',options)} class="his" aria-label="결제내역">히스토리</a>
    <button type="button" class="menu" aria-expanded="false" aria-label="전체 메뉴 열기">메뉴</button>
   </div>
  </div>`;
 }
 function optionsFor(root) {
  const url = new URL(window.location.href);
  const requestedAuth = url.searchParams.get('auth');
  const auth = ['logged-in','logged-out'].includes(requestedAuth) ? requestedAuth : root.dataset.gnbAuth === 'member' ? 'logged-in' : 'logged-out';
  const filename = url.pathname.split('/').pop();
  const active = /class(Search|Detail|Schedule|Curation)/i.test(filename) ? 'contents' : /academyIntro/i.test(filename) ? 'academy' : /guide|notice/i.test(filename) ? 'guide' : '';
  return {mobile:root.dataset.gnbDevice === 'mobile', theme:root.dataset.gnbTheme || 'sub', auth, name:root.dataset.gnbUserName || '이세계', count:Math.max(0,Number(root.dataset.gnbCollectionCount) || 0), active, url:url.href};
 }
 function mount(root) {
  if (root.dataset.gnbReady === 'true') return;
  const options = optionsFor(root);
  root.innerHTML = render(options);
  root.dataset.gnbReady = 'true';
  root.dataset.gnbAuth = options.auth === 'logged-in' ? 'member' : 'guest';
  const header = root.closest('header');
  header.classList.add('hasGnb');
  const navigation = root.querySelector('.gnbNavigation');
  const items = Array.from(root.querySelectorAll('[data-gnb-menu]'));
  const menuButton = root.querySelector('.gnbMobileNavigation .menu');
  let openItem = null;
  let drawerOpen = false;
  let previousOverflow = '';

  function closeSubmenus() {
   items.forEach(item => {
    item.querySelector('.gnbSubmenu').hidden = true;
    item.querySelector('.gnbTrigger').setAttribute('aria-expanded','false');
    item.classList.remove('gnbMenuOpen');
   });
   openItem = null;
  }
  function alignPanel(item) {
   if (options.mobile || item.dataset.gnbMenu === 'catalog') return;
   const trigger = item.querySelector('.gnbTrigger').getBoundingClientRect();
   const bounds = item.querySelector('.gnbSubmenuInner').getBoundingClientRect();
   const list = item.querySelector('.gnbSubmenuLinks');
   // 시안의 콘텐츠 메뉴는 중앙 항목인 큐레이션을 기준으로 배치합니다.
   const anchorItem = item.dataset.gnbMenu === 'contents' ? list.children[1] : null;
   const listBounds = list.getBoundingClientRect();
   const anchorBounds = anchorItem?.getBoundingClientRect();
   const offset = anchorBounds ? anchorBounds.left + anchorBounds.width / 2 - listBounds.left : listBounds.width / 2;
   const desiredLeft = trigger.left + trigger.width / 2 - bounds.left - offset;
   const left = Math.max(24, Math.min(desiredLeft, bounds.width - listBounds.width - 24));
   item.querySelector('.gnbSubmenu').style.setProperty('--gnb-list-left',left+'px');
  }
  function openSubmenu(item) {
   closeSubmenus();
   item.querySelector('.gnbSubmenu').hidden = false;
   item.querySelector('.gnbTrigger').setAttribute('aria-expanded','true');
   item.classList.add('gnbMenuOpen');
   openItem = item;
   alignPanel(item);
  }
  function setDrawer(open) {
   if (!options.mobile || drawerOpen === open) return;
   drawerOpen = open;
   navigation.hidden = !open;
   root.classList.toggle('gnbDrawerOpen',open);
   menuButton.setAttribute('aria-expanded',String(open));
   menuButton.setAttribute('aria-label',open ? '전체 메뉴 닫기' : '전체 메뉴 열기');
   if (open) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    navigation.querySelector('a[href]')?.focus();
   } else {
    document.body.style.overflow = previousOverflow;
    closeSubmenus();
   }
  }
  navigation.hidden = options.mobile;
  items.forEach(item => {
   const trigger = item.querySelector('.gnbTrigger');
   item.addEventListener('mouseenter',() => { if (!options.mobile) openSubmenu(item); });
   trigger.addEventListener('focus',() => { if (!options.mobile) openSubmenu(item); });
   trigger.addEventListener('click',event => {
    if (options.mobile || item.dataset.gnbMenu === 'catalog') {
     event.preventDefault();
     if (openItem === item) closeSubmenus(); else openSubmenu(item);
    }
   });
   trigger.addEventListener('keydown',event => {
    if (event.key === 'ArrowDown') {
     event.preventDefault();
     openSubmenu(item);
     item.querySelector('.gnbSubmenu a[href]')?.focus();
    }
   });
  });
  root.addEventListener('mouseleave',() => { if (!options.mobile) closeSubmenus(); });
  root.addEventListener('focusout',event => { if (!root.contains(event.relatedTarget)) closeSubmenus(); });
  root.addEventListener('keydown',event => {
   if (drawerOpen && event.key === 'Tab') {
    const controls = Array.from(root.querySelectorAll('.gnbNavigation a[href], .gnbNavigation button, .gnbMobileNavigation a[href], .gnbMobileNavigation button')).filter(item => item.getClientRects().length && !item.disabled);
    const first = controls[0], last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
   }
   if (event.key !== 'Escape') return;
   const trigger = openItem?.querySelector('.gnbTrigger');
   if (drawerOpen) { setDrawer(false); menuButton.focus(); }
   else if (openItem) { trigger.focus(); closeSubmenus(); }
  });
  root.querySelectorAll('[data-gnb-pending]').forEach(link => link.addEventListener('click',event => event.preventDefault()));
  menuButton.addEventListener('click',() => setDrawer(!drawerOpen));
  root.querySelector('[data-gnb-back]').addEventListener('click',event => {
   if (window.history.length > 1) { event.preventDefault(); window.history.back(); }
  });
  function updatePosition() {
   if (options.theme === 'main') {
    const sticky = window.scrollY > (options.mobile ? 55 : 100);
    root.classList.toggle('on',sticky);
    root.style.setProperty('--gnb-scroll-x',-window.scrollX+'px');
   }
   if (openItem) alignPanel(openItem);
  }
  window.addEventListener('scroll',updatePosition,{passive:true});
  window.addEventListener('resize',updatePosition);
  document.fonts?.ready.then(() => { if (openItem) alignPanel(openItem); });
  updatePosition();
  function bindSearch() {
   if (options.theme !== 'main') return;
   const search = header.querySelector('.searchBox');
   const ranking = header.querySelector('.ranking');
   if (search && ranking) {
    function setSearch(open) {
     header.classList.toggle('hide',open);
     ranking.classList.toggle('on',open);
     if (options.mobile) header.querySelectorAll('.seachToggle').forEach(item => item.classList.toggle('on',open));
    }
    search.addEventListener('focus',() => setSearch(true));
    search.addEventListener('blur',() => setSearch(false));
   }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',bindSearch,{once:true});
  else bindSearch();
 }
 window.ShinsegaeGnb = {config,render,mount,optionsFor};
 document.querySelectorAll('[data-gnb]').forEach(mount);
})();
