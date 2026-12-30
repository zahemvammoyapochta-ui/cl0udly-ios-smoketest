let n = 0;
document.getElementById('tap').addEventListener('click', () => {
  n += 1;
  document.getElementById('count').textContent = String(n);
});
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
