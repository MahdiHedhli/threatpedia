(() => {
  const root = document.querySelector('[data-homepage-map]');
  const dataEl = document.getElementById('homepage-map-data');
  if (!root || !dataEl) return;

  const attacks = JSON.parse(dataEl.textContent || '[]');
  const pins = [...root.querySelectorAll('.map-pin')];
  const rows = [...root.querySelectorAll('[data-attack-row]')];
  const list = root.querySelector('.attack-list');
  const spoke = root.querySelector('[data-active-spoke]');
  const title = root.querySelector('[data-active-title]');
  const type = root.querySelector('[data-active-type]');
  const date = root.querySelector('[data-active-date]');
  const geo = root.querySelector('[data-active-geo]');
  const detail = root.querySelector('[data-active-detail]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIndex = 0;
  let timer = null;

  function syncAttackList(index) {
    if (!list || !list.clientHeight) return;
    const activeRow = rows.find((node) => Number(node.dataset.attackIndex) === index);
    if (!activeRow || !activeRow.offsetHeight) return;

    const rowsPerPanel = Math.max(1, Math.floor(list.clientHeight / activeRow.offsetHeight));
    const pageStart = Math.floor(index / rowsPerPanel) * rowsPerPanel;
    const pageRow = rows.find((node) => Number(node.dataset.attackIndex) === pageStart);
    if (!pageRow) return;

    const maxScrollTop = Math.max(0, list.scrollHeight - list.clientHeight);
    const targetTop = Math.min(pageRow.offsetTop, maxScrollTop);
    if (Math.abs(list.scrollTop - targetTop) < 4) return;

    list.scrollTo({
      top: targetTop,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }

  function setActive(index) {
    const attack = attacks[index];
    if (!attack) return;
    activeIndex = index;

    pins.forEach((node) => node.classList.toggle('is-active', Number(node.dataset.attackIndex) === index));
    rows.forEach((node) => node.classList.toggle('is-active', Number(node.dataset.attackIndex) === index));
    syncAttackList(index);

    if (spoke) {
      spoke.setAttribute('x2', attack.x);
      spoke.setAttribute('y2', attack.y);
    }
    if (title) {
      title.textContent = attack.title;
      title.setAttribute('href', attack.href);
    }
    if (type) type.textContent = attack.typeLabel;
    if (date) date.textContent = attack.dateLabel;
    if (geo) geo.textContent = attack.geoLabel;
    if (detail) detail.textContent = `${attack.descriptor} / ${attack.severity}`;
  }

  function startCycle() {
    if (reduceMotion || timer || attacks.length < 2) return;
    timer = window.setInterval(() => setActive((activeIndex + 1) % attacks.length), 2600);
  }

  function stopCycle() {
    if (!timer) return;
    window.clearInterval(timer);
    timer = null;
  }

  pins.concat(rows).forEach((node) => {
    node.addEventListener('mouseenter', () => {
      stopCycle();
      setActive(Number(node.dataset.attackIndex));
    });
    node.addEventListener('focus', () => {
      stopCycle();
      setActive(Number(node.dataset.attackIndex));
    });
  });

  root.addEventListener('mouseleave', startCycle);
  startCycle();
})();
