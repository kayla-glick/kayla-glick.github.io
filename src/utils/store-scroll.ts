// Coalesces calls so the wrapped function runs at most once per animation frame
function debounce(fn: Function) {
  let frame: number;

  return (...params: any) => {
    if (frame) {
      cancelAnimationFrame(frame);
    }

    frame = requestAnimationFrame(() => {
      fn(...params);
    });
  }
};

// Exposes scroll position to the stylesheets:
// - data-scroll: raw scrollY (header background toggles on data-scroll='0')
// - --scroll-progress: 0-1 across the whole page (header progress bar)
// - --hero-progress: 0-1 across the first viewport (cover zoom/dim)
function storeScroll() {
  const root = document.documentElement;
  const { scrollY, innerHeight } = window;
  const maxScroll = Math.max(root.scrollHeight - innerHeight, 1);

  root.dataset.scroll = `${scrollY}`;
  root.style.setProperty('--scroll-progress', `${Math.min(scrollY / maxScroll, 1)}`);
  root.style.setProperty('--hero-progress', `${Math.min(scrollY / innerHeight, 1)}`);
}

document.addEventListener('scroll', debounce(storeScroll), { passive: true });
window.addEventListener('resize', debounce(storeScroll), { passive: true });

storeScroll();

export default storeScroll
