// 콘텐츠취소 퍼블리싱 미리보기: 결제·문자 전송·포인트 조회 API는 호출하지 않습니다.
(() => {
	const payment = document.getElementById('refundPayment');
	if (!payment) return;
	const get = id => document.getElementById(id);
	const pointBalance = 5000;
	const summaryBase = Number(get('refundSummaryTotal').dataset.baseAmount);
	const points = get('refundPointsInput');
	const allPoints = get('refundAllPoints');
	const receipt = get('refundCashReceipt');
	const receiptType = get('refundReceiptType');
	const creditCard = get('refundCreditCard');
	const installment = get('refundInstallment');
	const submit = get('refundSubmit');
	const phoneFields = ['refundPhonePrefix', 'refundPhoneMiddle', 'refundPhoneLast'].map(get);
	const currency = amount => amount.toLocaleString('ko-KR') + '원';

	function pointAmount(value) {
		return Math.min(Math.max(Number(String(value).replace(/\D/g, '')) || 0, 0), pointBalance, summaryBase);
	}
	function setSection(section, visible) {
		section.hidden = !visible;
		section.querySelectorAll('input, select, button').forEach(control => {
			control.disabled = !visible;
		});
	}
	function phoneIsComplete() {
		return phoneFields[0].value !== '' && /^\d{3,4}$/.test(phoneFields[1].value) && /^\d{4}$/.test(phoneFields[2].value);
	}
	function updatePayment(event) {
		if (event?.target === allPoints) {
			points.value = allPoints.checked ? String(Math.min(pointBalance, summaryBase)) : '';
		}
		const method = payment.querySelector('input[name="refundMethod"]:checked')?.value;
		payment.querySelectorAll('[data-payment-panel]').forEach(panel => {
			setSection(panel, panel.dataset.paymentPanel === method);
		});
		const showReceipt = method === 'ssg' && receipt.checked;
		setSection(get('refundReceiptFields'), showReceipt);
		payment.querySelectorAll('[data-receipt-type]').forEach(group => {
			setSection(group, showReceipt && group.dataset.receiptType === receiptType.value);
		});
		installment.disabled = method !== 'card' || !creditCard.value;
		const amount = pointAmount(points.value);
		if (points.value.trim()) points.value = String(amount);
		allPoints.checked = amount === Math.min(pointBalance, summaryBase);
		const total = summaryBase - amount;
		Array.from(installment.options).forEach(option => {
			option.disabled = Number(option.value) > 1 && total < 50000;
		});
		if (total < 50000 && Number(installment.value) > 1) installment.value = '1';
		const summaryPoints = get('refundSummaryPoints');
		if (summaryPoints) summaryPoints.textContent = '-' + currency(amount);
		get('refundSummaryTotal').textContent = currency(total);
		const complete = Array.from(payment.querySelectorAll('[required]')).every(field => field.disabled || field.value.trim() !== '');
		const validPoints = amount === 0 || amount >= 10;
		points.setCustomValidity(validPoints ? '' : '신세계포인트는 10점부터 사용이 가능합니다.');
		get('refundSendRequest').disabled = method !== 'ssg' || !phoneIsComplete();
		submit.disabled = !(complete && validPoints && get('refundAgree').checked && (method !== 'ssg' || phoneIsComplete()));
	}
	get('refundEarnCard').addEventListener('change', event => {
		const digits = event.target.value ? [event.target.value, '****', '****', event.target.value] : ['', '', '', ''];
		payment.querySelectorAll('[data-point-card-digit]').forEach((field, index) => {
			field.value = digits[index];
		});
	});
	get('refundSendRequest').addEventListener('click', () => {
		if (phoneIsComplete()) get('refundPhoneHint').textContent = '입력하신 휴대전화번호를 확인했습니다.';
	});
	get('refundLookupPoints').addEventListener('click', () => {
		if (get('refundLookupCard').value && get('refundPointPassword').value.trim()) {
			get('refundLookupBalance').textContent = pointBalance.toLocaleString('ko-KR');
		}
	});
	get('refundPointPopup').addEventListener('click', event => {
		if (event.target.matches('[data-popup-cta]') && event.target.textContent.trim() === '확인' && !event.target.disabled) {
			get('refundPointPassword').value = '';
		}
	});
	payment.addEventListener('input', updatePayment);
	payment.addEventListener('change', updatePayment);
	get('refundAgree').addEventListener('change', updatePayment);
	updatePayment();
})();
