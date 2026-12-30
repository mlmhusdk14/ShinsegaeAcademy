// 대기·결제 내역 화면의 퍼블리싱 확인용 팝업 동작
(() => {
	const popups = document.querySelectorAll('.historyPopup');
	if (!popups.length) return;
	const backdrop = document.createElement('div');
	backdrop.className = 'historyPopupBackdrop';
	backdrop.hidden = true;
	document.body.append(backdrop);
	let activePopup = null;
	let opener = null;
	let previousOverflow = '';
	const focusable = popup => Array.from(popup.querySelectorAll(
		'button:not(:disabled), input:not(:disabled), select:not(:disabled), a[href], [tabindex="0"]'
	)).filter(element => element.getClientRects().length);
	function updatePopupCtas() {
		document.querySelectorAll('[data-popup-cta]').forEach(button => {
			const scope = document.getElementById(button.dataset.popupCta);
			if (!scope) {
				button.disabled = true;
				return;
			}
			const fields = Array.from(scope.querySelectorAll('input[required], select[required]'));
			const hasValues = fields.every(field => {
				if (field.disabled) return true;
				if (field.type === 'radio') {
					return fields.some(other => other.type === 'radio' && other.name === field.name && other.checked);
				}
				return field.value.trim() !== '';
			});
			const hasConsent = Array.from(scope.querySelectorAll('[data-required-consent]')).every(field => field.checked);
			const hasSelection = Array.from(scope.querySelectorAll('[data-required-selection]')).every(group =>
				group.querySelector('input[type="checkbox"]:checked:not(:disabled)')
			);
			button.disabled = !(hasValues && hasConsent && hasSelection);
		});
	}

	function closePopup() {
		if (!activePopup) return;
		activePopup.style.display = 'none';
		activePopup.setAttribute('aria-hidden', 'true');
		activePopup = null;
		backdrop.hidden = true;
		document.body.style.overflow = previousOverflow;
		opener?.focus();
	}

	function openPopup(popup, trigger) {
		if (!activePopup) {
			opener = trigger;
			previousOverflow = document.body.style.overflow;
		} else {
			activePopup.style.display = 'none';
			activePopup.setAttribute('aria-hidden', 'true');
		}
		activePopup = popup;
		updatePopupCtas();
		popup.style.display = 'block';
		popup.setAttribute('aria-hidden', 'false');
		backdrop.hidden = false;
		document.body.style.overflow = 'hidden';
		(focusable(popup)[0] || popup).focus();
	}

	popups.forEach(popup => {
		const title = popup.querySelector('h5');
		popup.setAttribute('role', 'dialog');
		popup.setAttribute('aria-modal', 'true');
		popup.setAttribute('aria-hidden', 'true');
		popup.tabIndex = -1;
		if (title) {
			title.id = popup.id + 'Title';
			popup.setAttribute('aria-labelledby', title.id);
		}
		popup.querySelectorAll('[data-popup-close], :scope > div > button, :scope > div > .btnWrap button').forEach(button => {
			if (button.textContent.trim() !== '인쇄') {
				button.addEventListener('click', () => {
					updatePopupCtas();
					if (!button.disabled) closePopup();
				});
			}
		});
	});
	const childRegistration = document.getElementById('paymentChildRegisterPopup');
	if (childRegistration) {
		const birthYear = childRegistration.querySelector('[data-child-birth-year]');
		const currentYear = new Date().getFullYear();
		for (let year = currentYear; year > currentYear - 14; year--) {
			const option = document.createElement('option');
			option.value = String(year);
			option.textContent = year + '년';
			birthYear.append(option);
		}
	}
	document.addEventListener('input', updatePopupCtas);
	document.addEventListener('change', updatePopupCtas);
	updatePopupCtas();
	document.querySelectorAll('[data-popup-open]').forEach(button => {
		button.setAttribute('aria-haspopup', 'dialog');
		button.setAttribute('aria-controls', button.dataset.popupOpen);
		button.addEventListener('click', () => {
			updatePopupCtas();
			if (button.disabled) return;
			const popup = document.getElementById(button.dataset.popupOpen);
			if (popup) openPopup(popup, button);
		});
	});
	backdrop.addEventListener('click', closePopup);
	document.addEventListener('keydown', event => {
		if (!activePopup) return;
		if (event.key === 'Escape') closePopup();
		if (event.key !== 'Tab') return;
		const controls = focusable(activePopup);
		const first = controls[0];
		const last = controls[controls.length - 1];
		if (!first) {
			event.preventDefault();
		} else if (event.shiftKey && document.activeElement === first) {
			event.preventDefault();
			last.focus();
		} else if (!event.shiftKey && document.activeElement === last) {
			event.preventDefault();
			first.focus();
		}
	});
})();
