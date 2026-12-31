
// 첫 번째 Swiper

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
var flotingBtn = document.querySelector('.floting .close');
flotingBtn.addEventListener('click', function(e){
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
	});
});

var state = document.querySelectorAll('.state');
state.forEach(function(el) {
	el.addEventListener('click', function (e) {
		this.classList.toggle('on');
	});
});