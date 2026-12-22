import manifest from '@/data/image-manifest.json';
import { stage } from '@/data/images';
import StageEnhancer from './StageEnhancer';

// Flaches Bühnenbild (LCP-Element, funktioniert ohne JavaScript). Die 3D-Ansicht kommt erst nach dem Laden dazu.
export default function HeroStage({ alt }) {
  const m = manifest[stage.flat];
  const set = m.widths.map((w) => `/img/${stage.flat}-${w}.webp ${w}w`).join(', ');
  return (
    <div className="gv-stage" id="gv-stage">
      <img
        className="gv-stage-flat"
        src={`/img/${stage.flat}-960.webp`}
        srcSet={set}
        sizes="(max-width: 1100px) 96vw, 1040px"
        width={m.width}
        height={m.height}
        alt={alt}
        loading="eager"
        fetchPriority="high"
        decoding="sync"
      />
      <StageEnhancer />
    </div>
  );
}
