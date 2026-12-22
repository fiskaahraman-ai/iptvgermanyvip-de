'use client';
import { IconChat } from './Icons';
import { waLink, wa } from '@/config/site';

export default function WhatsAppFloat() {
  return (
    <a className="gv-float" href={waLink(wa.general)} target="_blank" rel="noopener noreferrer" aria-label="IPTV Germany VIP auf WhatsApp schreiben">
      <IconChat width={28} height={28} />
    </a>
  );
}
