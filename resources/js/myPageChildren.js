// 자녀고객관리 화면의 팝업 미리보기. 실제 저장은 개발 연동 시 처리합니다.
(() => {
	const childList = document.querySelector('.chilList');
	const deleteSelected = document.querySelector('[data-child-delete]');
	if (childList && deleteSelected) {
		function updateDeleteSelection() {
			deleteSelected.disabled = !childList.querySelector('input[type="checkbox"]:checked:not(:disabled)');
		}
		childList.addEventListener('change', updateDeleteSelection);
		updateDeleteSelection();
	}
	const editPopup = document.getElementById('childEditPopup');
	const createPopup = document.getElementById('childCreatePopup');
	if (!editPopup || !createPopup) return;
	const currentYear = new Date().getFullYear();
	[editPopup, createPopup].forEach(popup => {
		const select = popup.querySelector('select');
		for (let year = currentYear; year >= currentYear - 14; year--) {
			const option = document.createElement('option');
			option.value = String(year);
			option.textContent = year + '년';
			select.append(option);
		}
	});
	document.querySelectorAll('.chilList .repair').forEach(button => {
		button.addEventListener('click', () => {
			const cells = button.closest('tr').cells;
			editPopup.querySelector('input[type="text"]').value = cells[1].textContent.trim();
			const select = editPopup.querySelector('select');
			const year = cells[3].textContent.replace(/\D/g, '');
			if (!Array.from(select.options).some(option => option.value === year)) {
				const option = document.createElement('option');
				option.value = year;
				option.textContent = year + '년';
				select.append(option);
			}
			select.value = year;
			// 목록에 성별 정보가 없는 현재 샘플은 남성 기본값으로 표시합니다.
			editPopup.querySelector('#editChildMale').checked = true;
		});
	});
})();
