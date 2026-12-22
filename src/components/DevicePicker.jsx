import Link from '@/components/Link';
import { rich } from '@/lib/rich';
import { IconStick, IconTv, IconBox, IconArrow } from './Icons';
const picked = () => deviceGuides.filter((g) => g.pick);
import { deviceGuides, guidePath } from '@/data/guides';

const icons = { 'fire-tv-stick': IconStick, 'smart-tv': IconTv, 'samsung-tv': IconTv, 'lg-tv': IconTv, 'android-tv': IconTv, 'apple-tv': IconBox, 'android-box': IconBox };

// "Gerät wählen, Anleitung starten": exklusives Akkordeon ohne JavaScript (details name), die ersten drei Schritte stehen inline.
export default function DevicePicker() {
  return (
    <div className="gv-picker">
      {picked().map((g, i) => {
        const Icon = icons[g.key] || IconTv;
        return (
          <details key={g.key} name="gv-geraet" className="gv-pick" open={i === 0 || undefined}>
            <summary>
              <span className="gv-pick-icon"><Icon /></span>
              <span className="gv-pick-name">{g.device}<small>{g.pickHint}</small></span>
            </summary>
            <div className="gv-pick-body">
              <ol className="gv-list gv-list--num">
                {g.steps.slice(0, 3).map((s) => <li key={s.title}><strong>{s.title}.</strong> {rich(s.short)}</li>)}
              </ol>
              <Link className="gv-btn gv-btn--sm" href={guidePath(g)}>{g.anchor} <IconArrow width={16} height={16} /></Link>
            </div>
          </details>
        );
      })}
    </div>
  );
}
