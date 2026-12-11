/** Same scroll-reveal as the other pages: adds `.in` once an element scrolls into view (browser only). */
export function observeReveal(root: HTMLElement): IntersectionObserver | undefined {
  if (typeof IntersectionObserver === 'undefined') return undefined;
  const io = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }),
    { threshold: 0.05, rootMargin: "0px 0px -24px 0px" }
  );
  root.querySelectorAll('.reveal, .reveal-up, .reveal-left, .reveal-right, .reveal-scale').forEach(el => io.observe(el));
  return io;
}
