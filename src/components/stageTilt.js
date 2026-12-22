// Neigt die Bühne leicht mit Zeiger und Scroll. Wird erst nach dem Laden nachgeladen.
export function startTilt(el) {
  if (!el) return () => {};
  el.classList.add('is-3d');
  let frame = 0;
  let rx = 0, ry = 0;
  const apply = () => { frame = 0; el.style.setProperty('--rx', `${rx.toFixed(2)}deg`); el.style.setProperty('--ry', `${ry.toFixed(2)}deg`); };
  const queue = () => { if (!frame) frame = requestAnimationFrame(apply); };
  const onMove = (e) => {
    const r = el.getBoundingClientRect();
    ry = ((e.clientX - r.left) / r.width - 0.5) * 12;
    rx = -((e.clientY - r.top) / r.height - 0.5) * 8;
    queue();
  };
  const onScroll = () => {
    const r = el.getBoundingClientRect();
    rx = Math.max(-6, Math.min(6, (r.top / window.innerHeight) * -8)) ;
    queue();
  };
  el.addEventListener('pointermove', onMove);
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => {
    el.removeEventListener('pointermove', onMove);
    window.removeEventListener('scroll', onScroll);
    el.classList.remove('is-3d');
    if (frame) cancelAnimationFrame(frame);
  };
}
