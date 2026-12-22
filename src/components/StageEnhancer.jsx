'use client';
import { useEffect, useState } from 'react';
import { stage } from '@/data/images';

// 3D-Bühne: erst nach dem Laden (requestIdleCallback), nur auf kräftigen Geräten und ohne reduzierte Bewegung.
export default function StageEnhancer() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const weak = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    const saver = navigator.connection && navigator.connection.saveData;
    if (reduce || weak || saver || window.innerWidth < 760) return undefined;
    const idle = window.requestIdleCallback || ((f) => setTimeout(f, 1500));
    const id = idle(() => setOn(true));
    return () => (window.cancelIdleCallback ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, []);

  useEffect(() => {
    if (!on) return undefined;
    let stop = () => {};
    import('./stageTilt').then((m) => { stop = m.startTilt(document.getElementById('gv-stage')); });
    return () => stop();
  }, [on]);

  if (!on) return null;
  return (
    <div className="gv-rig" aria-hidden="true">
      <div className="gv-dev gv-dev--tv"><img src={`/img/${stage.tv}.webp`} width="560" height="287" alt="" loading="lazy" /></div>
      <div className="gv-dev gv-dev--tablet"><img src={`/img/${stage.tablet}.webp`} width="420" height="243" alt="" loading="lazy" /></div>
      <div className="gv-dev gv-dev--phone"><img src={`/img/${stage.phone}.webp`} width="168" height="240" alt="" loading="lazy" /></div>
    </div>
  );
}
