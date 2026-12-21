import Image from "next/image";
import type { ImageSlot } from "@/lib/images";

type Props = {
  image: ImageSlot;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/** Responsive cover photo. Pass a positioning class ("relative" or "absolute ...") in className. */
export function Photo({ image, className = "", priority, sizes = "100vw" }: Props) {
  return (
    <div className={`overflow-hidden bg-teal-900 ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover"
        style={image.position ? { objectPosition: image.position } : undefined}
      />
    </div>
  );
}
