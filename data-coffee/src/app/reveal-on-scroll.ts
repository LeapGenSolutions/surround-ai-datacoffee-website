/**
 * Fades `.enter` elements in as they scroll into view.
 * Watches the DOM so sections added by lazy routes are picked up too.
 */
export function startRevealOnScroll(root: HTMLElement): () => void {
  if (typeof IntersectionObserver === 'undefined') return () => undefined;

  const seen = new WeakSet<Element>();
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  const scan = () => {
    root.querySelectorAll('.enter').forEach((el) => {
      if (seen.has(el)) return;
      seen.add(el);
      io.observe(el);
    });
  };

  document.documentElement.classList.add('js-reveal');
  scan();
  const mo = new MutationObserver(scan);
  mo.observe(root, { childList: true, subtree: true });

  return () => {
    mo.disconnect();
    io.disconnect();
  };
}
