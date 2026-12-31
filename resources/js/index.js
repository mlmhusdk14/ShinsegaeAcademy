
// Swiper
var swiper = new Swiper('.swiper', {
	slidesPerView: 1,
	spaceBetween: 0,
	effect: 'fade',
	fadeEffect: {
		crossFade: true
	},
	loop: true,
	autoplay: {
		delay: 5000,
		disableOnInteraction: false
	},
	pagination: {
		el: '.swiper-pagination',
		clickable: true,
	},
	navigation: {
		nextEl: '.swiperNext',
		prevEl: '.swiperPrev',
	},
});

var swiper2 = new Swiper('.moment', {
	slidesPerView: 1,
	spaceBetween: 0,
	effect: 'fade',
	fadeEffect: {
		crossFade: true
	},
	loop: true,
	autoplay: {
		delay: 5000,
		disableOnInteraction: false
	},
	pagination: {
		el: '.swiper-pagination',
		clickable: true,
	},
	navigation: {
		nextEl: '.swiperNext',
		prevEl: '.swiperPrev',
	},
});

// GNB 스크롤·메뉴·검색 동작은 gnb.js에서 공통 처리합니다.

//플로팅 메뉴
var flotingBtn = document.querySelector('.floting:not([data-floating-menu]) .close');
if (flotingBtn) flotingBtn.addEventListener('click', function(e){
	e.preventDefault();
	document.querySelector('.floting').classList.toggle('off');
});

//나의 수강현황 접기
var infoBtn = document.querySelectorAll('.info .infoOpen');
infoBtn.forEach(function(el) {
	el.addEventListener('click', function(e){
		e.preventDefault();
		this.classList.toggle('on');
		document.querySelector('.info .myList').classList.toggle('on');
		if (el.classList.contains('on')) {
			if(el.classList.contains('webHidden')){
				el.innerText = '접기';
			} else {
				el.innerText = '접기';
			}
		} else {
			if(el.classList.contains('webHidden')){
				el.innerText = '나의 콘텐츠현황 보기';
			} else {
				el.innerText = '회원님의 강좌 정보를 확인하세요.';
			}
		}
	});
});

var state = document.querySelectorAll('.state');
state.forEach(function(el) {
	el.addEventListener('click', function (e) {
		this.classList.toggle('on');
	});
});