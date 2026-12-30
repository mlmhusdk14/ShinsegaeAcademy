// PC 플로팅 메뉴
// 이동 주소 확정 시 아래 두 값만 입력
const floatingMenuUrls = {
	onlyShinsegae: '',
	longBlack: ''
};

document.querySelectorAll('.floting[data-floating-menu]').forEach(function(menu) {
	const toggle = menu.querySelector('.close');
	const topButton = menu.querySelector('.top');

	function setOpen(open) {
		menu.classList.toggle('off', !open);
		toggle.setAttribute('aria-expanded', String(open));
		toggle.textContent = open ? '플로팅 메뉴 닫기' : '플로팅 메뉴 열기';
	}

	toggle.addEventListener('click', function(event) {
		const open = menu.classList.contains('off');
		setOpen(open);
		if (open && event.detail === 0) menu.querySelector('a[href]')?.focus();
	});

	document.addEventListener('click', function(event) {
		if (!menu.classList.contains('off') && !menu.contains(event.target)) setOpen(false);
	});

	document.addEventListener('keydown', function(event) {
		if (event.key === 'Escape' && !menu.classList.contains('off')) {
			setOpen(false);
			toggle.focus();
		}
	});

	topButton.addEventListener('click', function() {
		setOpen(false);
		window.scrollTo({
			top: 0,
			behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
		});
	});

	menu.querySelectorAll('a[data-brand]').forEach(function(link) {
		const url = floatingMenuUrls[link.dataset.brand];
		if (url) {
			link.href = url;
			link.removeAttribute('aria-disabled');
		}
	});
});
