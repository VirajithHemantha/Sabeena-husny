import { useId } from "react";

// Gold-and-pearl ornaments for the galaxy / under-the-sea invitation.

/** A glowing pearl. */
export function Pearl({ size = 14 }: { size?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" className="pearl">
      <defs>
        <radialGradient id={`p${id}`} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.45" stopColor="#F4ECFF" />
          <stop offset="0.8" stopColor="#CBB8E8" />
          <stop offset="1" stopColor="#9C86C9" />
        </radialGradient>
      </defs>
      <circle cx="10" cy="10" r="8.6" fill={`url(#p${id})`} stroke="#E9C979" strokeWidth="1.2" />
    </svg>
  );
}

/** Gold scrollwork with a pearl in the middle, like the band above the names. */
export function Flourish({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  const side = "M118 15C108 15 104 6 96 7C89 8 89 17 95 17C99 17 99 12 96 12M96 7C86 3 76 15 64 15H8";
  return (
    <svg className={`flourish ${className}`} viewBox="0 0 280 30" aria-hidden="true">
      <defs>
        <linearGradient id={`g${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#E9C979" stopOpacity="0" />
          <stop offset="0.35" stopColor="#E9C979" />
          <stop offset="1" stopColor="#FFF1C1" />
        </linearGradient>
        <radialGradient id={`p${id}`} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.5" stopColor="#F1E8FF" />
          <stop offset="1" stopColor="#A893D3" />
        </radialGradient>
      </defs>
      <g fill="none" stroke={`url(#g${id})`} strokeWidth="1.3" strokeLinecap="round">
        <path d={side} />
        <path d={side} transform="matrix(-1 0 0 1 280 0)" />
      </g>
      <path d="M140 4l3 5-3 2-3-2z" fill="#E9C979" />
      <circle cx="140" cy="17" r="6.5" fill={`url(#p${id})`} stroke="#E9C979" strokeWidth="1.1" />
    </svg>
  );
}

/** Two interlocking hearts. */
export function TwinHearts({ size = 40 }: { size?: number }) {
  const heart = "M12 21C5 15.5 2 12 2 8.2 2 5.3 4.3 3 7.1 3 9 3 10.9 4.1 12 5.8 13.1 4.1 15 3 16.9 3 19.7 3 22 5.3 22 8.2 22 12 19 15.5 12 21Z";
  return (
    <svg className="twin-hearts" width={size} height={size * 0.62} viewBox="0 0 40 25" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d={heart} transform="translate(1 0)" />
      <path d={heart} transform="translate(15 0)" />
    </svg>
  );
}

/** Gold line divider with twin hearts in the middle. */
export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span /><Pearl size={8} /><TwinHearts size={36} /><Pearl size={8} /><span />
    </div>
  );
}

/** Pearl medallion that sits on top of each panel. */
export function Crest() {
  return <span className="crest" aria-hidden="true"><Pearl size={26} /></span>;
}

/** Photo inside a palace dome arch with a double gold outline. */
const ARCH = "M0 133V48C0 20 22 4 44 2L50 0L56 2C78 4 100 20 100 48V133Z";

export function ArchPhoto({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`arch ${className}`}>
      <svg className="arch-line" viewBox="0 0 100 133" preserveAspectRatio="none" aria-hidden="true">
        <path d={ARCH} vectorEffect="non-scaling-stroke" />
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="arch-img" />
    </div>
  );
}
