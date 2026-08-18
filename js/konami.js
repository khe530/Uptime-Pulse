// Konami code easter egg — flips every tile/status-pill to "operational" + toast.
window.initKonami = function initKonami() {
  const seq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let pos = 0;

  window.addEventListener('keydown', (e) => {
    pos = (e.key === seq[pos]) ? pos + 1 : 0;
    if (pos === seq.length) {
      pos = 0;
      document.querySelectorAll('.status-pill').forEach(p => {
        p.classList.remove('warn'); p.classList.add('ok');
        p.querySelector(':not(.dot)') && (p.lastChild.textContent = ' partying');
      });
      document.querySelectorAll('.tile').forEach(t => t.classList.remove('warn'));
      const toast = document.getElementById('egg-toast');
      if (toast) {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3200);
      }
    }
  });
};
