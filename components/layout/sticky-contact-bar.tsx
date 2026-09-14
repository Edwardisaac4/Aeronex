import { COMPANY, CONTACT } from "@/lib/constants";
import { Phone, WhatsApp } from "@/components/system/icons";

/**
 * A7 and section 10: mobile only, navy, split in two halves by a 1px accent rule, call and
 * WhatsApp. In this market that path converts better than the form and it must work with one
 * thumb, so each half is a full-height 56px target.
 *
 * This is a server component. It holds no state and needs no event handler — two anchors with
 * `tel:` and `wa.me` hrefs do the whole job, and they work with JavaScript disabled.
 */
export function StickyContactBar() {
  return (
    <div className="on-navy fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-accent/40 bg-navy md:hidden">
      <a
        href={CONTACT.telHref}
        className="flex h-14 items-center justify-center gap-3 border-r border-white/15 font-display text-label-caps uppercase text-white transition-colors active:bg-navy-80"
      >
        <Phone />
        Call
        <span className="sr-only">{COMPANY.phone}</span>
      </a>
      <a
        href={CONTACT.whatsappHref}
        className="flex h-14 items-center justify-center gap-3 font-display text-label-caps uppercase text-accent transition-colors active:bg-navy-80"
      >
        <WhatsApp />
        WhatsApp
      </a>
    </div>
  );
}
