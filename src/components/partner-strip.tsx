import Image from "next/image";
import { PARTNER_LOGOS } from "@/content/logos";
import { PARTNERS } from "@/content/site";

/**
 * The official partners in equal-sized cards, scrolling slowly. Hovering, focusing or tapping a card
 * pauses the strip and drops a panel over it saying what that partner does.
 */
export function PartnerStrip() {
  // Four passes: the animation moves by half, so each half must be wider than the screen.
  const cards = Array.from({ length: 4 }, (_, pass) => PARTNERS.map((p) => ({ ...p, pass }))).flat();
  return (
    <div className="partner-strip">
      <ul className="partner-track">
        {cards.map((p) => {
          const logo = PARTNER_LOGOS.find((l) => l.name === p.name);
          const copy = p.pass > 0;
          return (
            <li key={`${p.name}-${p.pass}`} aria-hidden={copy || undefined} tabIndex={copy ? undefined : 0} className="partner-card">
              {logo && (
                <Image src={`/images/${logo.file}`} alt="" width={logo.w} height={logo.h} unoptimized loading="eager" className="h-16 w-48 object-contain" />
              )}
              <b className="text-sm text-[#6b6782]">{p.name}</b>
              <div className="partner-panel">
                <b className="text-xs uppercase tracking-wide text-brand-teal-bright">{p.role}</b>
                <b className="text-lg">{p.name}</b>
                <span className="text-sm">{p.summary}</span>
                <span className="text-xs text-brand-lilac">{p.points.join(" · ")}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
