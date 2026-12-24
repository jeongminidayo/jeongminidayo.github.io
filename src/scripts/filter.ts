// 거르기: [data-filter] 안의 단추(data-k)와 목록(data-kind)을 맞춘다.
// data-filter="url"이면 고른 갈래를 주소(?k=)에 남겨 링크로 바로 열 수 있다.
for (const root of document.querySelectorAll<HTMLElement>('[data-filter]')) {
  const chips = [...root.querySelectorAll<HTMLButtonElement>('.chip')];
  const items = [...root.querySelectorAll<HTMLElement>('[data-kind]')];
  const inUrl = root.dataset.filter === 'url';
  const picks = items.some((el) => 'top' in el.dataset); // 첫 화면의 「전체」는 고른 것만 보여 준다
  const apply = (k: string) => {
    for (const c of chips) c.setAttribute('aria-pressed', String(c.dataset.k === k));
    for (const el of items) el.hidden = k ? el.dataset.kind !== k : picks && !('top' in el.dataset);
    root.querySelector('.cards')?.scrollTo({ left: 0 });
  };
  for (const c of chips)
    c.addEventListener('click', () => {
      apply(c.dataset.k || '');
      if (inUrl) history.replaceState(null, '', c.dataset.k ? `?k=${encodeURIComponent(c.dataset.k)}` : location.pathname);
    });
  if (inUrl) {
    const k = new URLSearchParams(location.search).get('k') || '';
    if (k && chips.some((c) => c.dataset.k === k)) apply(k);
  }
}
