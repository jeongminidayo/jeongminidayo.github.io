// 큰 배너: 저절로 넘어가고(4초), 화살표·멈춤·밀기·좌우 방향키로도 넘긴다. 움직임을 줄인 기기에서는 처음부터 멈춰 있다.
const car = document.querySelector<HTMLElement>('.car');
if (car) {
  const trk = car.querySelector<HTMLElement>('.trk')!;
  const all = [...trk.querySelectorAll<HTMLAnchorElement>('.sl')];
  const n = all.length - 4; // 앞뒤에 두 장씩 더 붙어 있다
  const num = car.querySelector('.cnt b')!;
  // 멈춤 단추는 둘이다: 화살표 사이 것과 숫자 알약(폰에서는 이것뿐이다)
  const toggles = [...car.querySelectorAll<HTMLButtonElement>('[data-toggle]')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  let i = 0; // 지금 배너. 넘어가는 동안만 -1이나 n이 된다
  let timer = 0;
  let paused = calm.matches;
  let busy = false; // 넘어가는 0.7초 동안은 또 눌러도 넘기지 않는다
  let busyT = 0;
  let numT = 0;

  const place = (at: number, move: boolean) => {
    trk.classList.toggle('mv', move);
    trk.style.setProperty('--at', String(-(at + 2)));
  };
  const showNum = () => {
    num.textContent = String(((i + n) % n) + 1).padStart(2, '0');
  };
  const mark = () => {
    all.forEach((el, k) => {
      const on = k === i + 2;
      el.style.setProperty('--dim', on ? '0' : '.45');
      el.tabIndex = on ? 0 : -1;
      if (on) el.removeAttribute('aria-hidden');
      else el.setAttribute('aria-hidden', 'true');
    });
  };
  // 다 넘어갔다. 덧붙인 장에 닿았으면 같은 그림의 진짜 장으로 소리 없이 옮긴다
  const settle = () => {
    clearTimeout(busyT);
    busy = false;
    if (i >= 0 && i < n) return;
    i = (i + n) % n;
    place(i, false);
    mark();
    void trk.offsetWidth;
  };
  const go = (step: number) => {
    if (busy) return;
    settle();
    i += step;
    const move = !calm.matches;
    place(i, move);
    mark();
    clearTimeout(numT);
    if (move) {
      busy = true;
      busyT = window.setTimeout(settle, 800); // 넘김이 끊겨 끝났다는 신호가 안 와도 풀리게
      numT = window.setTimeout(showNum, 350); // 숫자는 넘어가는 중간에 바뀐다
    } else {
      showNum();
      settle();
    }
    again();
  };
  const again = () => {
    clearInterval(timer);
    timer = 0;
    if (!paused && !document.hidden) timer = window.setInterval(() => go(1), 4000);
  };
  const setPaused = (on: boolean) => {
    paused = on;
    car.toggleAttribute('data-paused', on);
    for (const t of toggles) t.setAttribute('aria-label', on ? '배너 저절로 넘기기' : '배너 넘김 멈추기');
    again();
  };
  trk.addEventListener('transitionend', (e) => {
    if (e.target === trk) settle();
  });
  car.querySelectorAll<HTMLButtonElement>('[data-go]').forEach((b) => b.addEventListener('click', () => go(Number(b.dataset.go))));
  for (const t of toggles) t.addEventListener('click', () => setPaused(!paused));
  document.addEventListener('visibilitychange', again);
  // 키보드로 배너에 들어오면 넘김을 멈춰 두고, 좌우 방향키로 넘긴다
  car.addEventListener('focusin', (e) => {
    const el = e.target as HTMLElement;
    if (el.matches('.sl') && el.matches(':focus-visible')) setPaused(true);
  });
  car.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    go(e.key === 'ArrowRight' ? 1 : -1);
  });

  // 밀어서 넘기기. 옆에 살짝 보이는 배너를 누르면 그쪽으로 넘어간다
  let from: { x: number; id: number } | null = null;
  let moved = false;
  trk.addEventListener('pointerdown', (e) => {
    if (e.button || busy) return;
    settle();
    from = { x: e.clientX, id: e.pointerId };
    moved = false;
  });
  const width = () => all[1].offsetLeft - all[0].offsetLeft;
  window.addEventListener('pointermove', (e) => {
    if (!from || e.pointerId !== from.id) return;
    const dx = e.clientX - from.x;
    if (!moved && Math.abs(dx) < 8) return;
    if (!moved) { moved = true; clearInterval(timer); }
    place(i - dx / width(), false);
  });
  const end = (e: PointerEvent) => {
    if (!from || e.pointerId !== from.id) return;
    const dx = e.clientX - from.x;
    from = null;
    if (!moved) return;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    else { place(i, true); again(); }
  };
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
  trk.addEventListener('click', (e) => {
    const k = all.indexOf((e.target as HTMLElement).closest('.sl') as HTMLAnchorElement);
    if (moved || k !== i + 2) e.preventDefault();
    if (!moved && k >= 0 && k !== i + 2) go(k < i + 2 ? -1 : 1);
    moved = false;
  });
  setPaused(paused);
  car.dataset.ready = '';
}
