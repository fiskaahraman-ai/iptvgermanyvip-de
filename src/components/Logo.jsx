import { markInner } from '@/lib/mark';

export default function Logo({ compact = false }) {
  return (
    <span className="gv-logo">
      <svg className="gv-logo-mark" viewBox="0 0 64 64" width="38" height="38" aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: markInner }} />
      {!compact && <span className="gv-logo-text">IPTV Germany <b>VIP</b></span>}
    </span>
  );
}
