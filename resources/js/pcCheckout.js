// PC publishing preview: navigation and local selection only; no order/member API calls.
(() => {
 const root = document.querySelector('#wrap.pcCheckout, #wrap.mobileCheckout');
 if (!root) return;
 root.querySelectorAll('[data-go]').forEach(button => {
  button.addEventListener('click', () => {
   if (!button.disabled) window.location.assign(button.dataset.go);
  });
 });
 document.querySelectorAll('a[data-popup-open]').forEach(link => {
  link.addEventListener('click', event => event.preventDefault());
 });
 const collection = root.querySelector('.collection');
 if (!collection) return;
 const groups = Array.from(collection.querySelectorAll('.collectionGroup'));
 const next = collection.querySelector('[data-collection-checkout]');
 const message = collection.querySelector('[data-selection-message]');
 const selectionPopup = document.getElementById('collectionChildrenPopup');
 const registrationPopup = document.getElementById('collectionChildRegisterPopup');
 let childCourse = null;
 const currency = amount => amount.toLocaleString('ko-KR') + '원';
 const rows = group => Array.from(group.querySelectorAll('.bagList > li'));
 const checkbox = row => row.querySelector(':scope > input[type="checkbox"]');
 const eligible = row => checkbox(row) && !checkbox(row).disabled && !row.classList.contains('disabled') && !row.classList.contains('impos');
 const isSelected = row => eligible(row) && checkbox(row).checked;
 function missingParticipants(row) {
  const companions = row.querySelector('.subject select');
  const children = row.querySelector('[data-select-children]');
  return Boolean((companions && !companions.value) || (children && !row.querySelector('.subject em[data-child-choice]')));
 }
 function refresh() {
  const chosen = [];
  const selectedGroups = [];
  groups.forEach(group => {
   const available = rows(group).filter(eligible);
   const checked = available.filter(isSelected);
   const all = group.querySelector('[data-select-all]');
   if (all) {
    all.checked = available.length > 0 && available.length === checked.length;
    all.indeterminate = checked.length > 0 && checked.length < available.length;
    all.disabled = available.length === 0;
   }
   const remove = group.querySelector('[data-delete-selected]');
   if (remove) remove.disabled = checked.length === 0;
   const count = group.querySelector('.bagCheck h4 em');
   if (count) count.textContent = String(rows(group).length);
   const unavailableCount = group.querySelector('[data-unavailable-count]');
   if (unavailableCount) unavailableCount.textContent = String(rows(group).length);
   checked.forEach(row => chosen.push(row));
   if (checked.length) selectedGroups.push(group);
   rows(group).forEach(row => {
    const hint = row.querySelector('[data-participant-hint], .subject > div > p');
    if (hint) {
     hint.classList.remove('blind');
     hint.hidden = !missingParticipants(row) || (!('participantHint' in hint.dataset) && !isSelected(row));
    }
   });
  });
  const missingParticipantSelection = chosen.some(missingParticipants);
  const valid = chosen.length > 0 && selectedGroups.length === 1 && !missingParticipantSelection;
  next.disabled = !valid;
  message.textContent = selectedGroups.length > 1
   ? '한 번에 하나의 점포 또는 시즌만 결제할 수 있습니다.'
   : missingParticipantSelection ? '참여인원 및 자녀고객 선택을 확인해 주세요.' : '';
  message.hidden = message.textContent === '';
  const spot = collection.querySelector('[data-summary-spot]');
  const heading = selectedGroups.length === 1 ? selectedGroups[0].querySelector('.bagCheck h4') : null;
  spot.replaceChildren(document.createTextNode(heading ? heading.childNodes[0].textContent.trim() + ' ' + (heading.querySelector('span')?.childNodes[0]?.textContent.trim() || '') : '선택 콘텐츠'));
  const count = document.createElement('span'); count.textContent = chosen.length + '개'; spot.append(count);
  const fee = chosen.reduce((total, row) => total + Number(row.dataset.fee || 0), 0);
  const materials = chosen.reduce((total, row) => total + Number(row.dataset.materials || 0), 0);
  collection.querySelector('[data-summary-fee]').textContent = currency(fee);
  collection.querySelector('[data-summary-materials]').textContent = currency(materials);
  collection.querySelector('[data-summary-total]').textContent = currency(fee + materials);
 }
 groups.forEach(group => {
  rows(group).forEach(row => {
   const price = row.querySelector('.price strong');
   row.dataset.fee = String(Number(price?.textContent.replace(/\D/g, '') || 0));
   row.dataset.materials = '0';
   const companion = row.querySelector('.subject select');
   if (companion && row.querySelector('.subject p.blind')) companion.selectedIndex = 2;
   const existing = row.querySelector('.subject > div > div > em');
   if (existing) existing.dataset.childChoice = '';
  });
  group.querySelector('[data-select-all]')?.addEventListener('change', event => {
   rows(group).filter(eligible).forEach(row => { checkbox(row).checked = event.target.checked; });
   refresh();
  });
  group.querySelector('[data-delete-selected]')?.addEventListener('click', () => {
   rows(group).filter(isSelected).forEach(row => row.remove()); refresh();
  });
  group.querySelector('.bagCheck .clear')?.addEventListener('click', () => {
   rows(group).forEach(row => row.remove()); refresh();
  });
  group.querySelectorAll('.bagList > li > .delete').forEach(button => {
   button.addEventListener('click', () => {
    if (!button.disabled) { button.closest('li').remove(); refresh(); }
   });
  });
 });
 collection.addEventListener('change', refresh);
 collection.querySelectorAll('[data-select-children], a[data-popup-open="collectionChildRegisterPopup"]').forEach(button => {
  button.addEventListener('click', () => {
   childCourse = button.closest('li');
   [selectionPopup, registrationPopup].forEach(popup => {
    popup.querySelectorAll('tbody input[type="checkbox"]').forEach(input => { input.checked = false; });
   });
  });
 });
 document.querySelectorAll('[data-apply-children]').forEach(button => {
  button.addEventListener('click', () => {
   if (button.disabled || !childCourse) return;
   const popup = button.closest('.historyPopup');
   const selected = Array.from(popup.querySelectorAll('tbody input[type="checkbox"]:checked'));
   if (!selected.length) return;
   const names = selected.map(input => {
    const cells = input.closest('tr').querySelectorAll('td');
    return cells[1].textContent.trim() + '(' + cells[3].textContent.trim() + '생)';
   });
   const target = childCourse.querySelector('[data-select-children]');
   let choice = childCourse.querySelector('[data-child-choice]');
   if (!choice) { choice = document.createElement('em'); choice.dataset.childChoice = ''; target.before(choice); }
   choice.textContent = names.join(', ');
   refresh();
  });
 });
 const yearSelect = registrationPopup.querySelector('[data-child-birth-year]');
 const currentYear = new Date().getFullYear();
 for (let year = currentYear; year > currentYear - 14; year--) {
  const option = document.createElement('option'); option.value = String(year); option.textContent = year + '년'; yearSelect.append(option);
 }
 refresh();
})();
