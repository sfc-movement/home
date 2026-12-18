(() => {
  const ul = document.querySelector('.min-list'); if (!ul) return;
  const lis = [...ul.children];
  const set = li => lis.forEach(x => x.classList.toggle('on', x === li));
  lis.forEach(li => { li.addEventListener('mouseenter', () => set(li)); li.addEventListener('focusin', () => set(li)); });
})();
