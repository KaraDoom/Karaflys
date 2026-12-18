import Image from "next/image";
import type { ImageSlot } from "@/lib/images";

type Props = {
  image: ImageSlot;
  className?: string;
  priority?: boolean;
  sizes?: string;
  /** Visual tone of the fallback panel when no photo is set. */
  tone?: "teal" | "gold" | "deep";
};

const tones = {
  teal: "from-teal-800 via-teal-900 to-teal-950",
  gold: "from-gold-700 via-teal-800 to-teal-950",
  deep: "from-teal-900 via-teal-950 to-[#061a17]",
};

/** Licensed photo when configured; otherwise an on-brand illustrated panel.
 *  Pass a positioning class ("relative" or "absolute ...") in className. */
export function Photo({ image, className = "", priority, sizes = "100vw", tone = "teal" }: Props) {
  if (image.src) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <Image src={image.src} alt={image.alt} fill priority={priority} sizes={sizes} className="object-cover" />
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden bg-linear-to-br ${tones[tone]} ${className}`}
      role="img"
      aria-label={image.alt}
    >
      <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="300" cy="80" r="38" fill="none" stroke="#d9c08e" strokeWidth="1" />
        <circle cx="300" cy="80" r="22" fill="#d9c08e" opacity="0.35" />
        {Array.from({ length: 9 }).map((_, i) => (
          <path
            key={i}
            d={`M-20 ${170 + i * 16} C 60 ${155 + i * 16}, 140 ${185 + i * 16}, 220 ${170 + i * 16} S 380 ${155 + i * 16}, 440 ${170 + i * 16}`}
            fill="none"
            stroke="#fdfaf4"
            strokeWidth="0.7"
            opacity={0.25 + i * 0.05}
          />
        ))}
      </svg>
      <span className="absolute bottom-4 left-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-cream-100/80">
        {image.label}
      </span>
    </div>
  );
}
