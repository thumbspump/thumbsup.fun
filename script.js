const copyBtn = document.getElementById('copyBtn');
const contract = document.getElementById('contract').textContent.trim();
const toast = document.getElementById('toast');
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(contract);
    toast.classList.add('show');
    copyBtn.textContent = 'COPIED';
    setTimeout(() => { toast.classList.remove('show'); copyBtn.textContent = 'COPY'; }, 1800);
  } catch (e) {
    const range = document.createRange();
    range.selectNodeContents(document.getElementById('contract'));
    const selection = window.getSelection();
    selection.removeAllRanges(); selection.addRange(range);
    toast.textContent = 'Select and copy the address';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2200);
  }
});
