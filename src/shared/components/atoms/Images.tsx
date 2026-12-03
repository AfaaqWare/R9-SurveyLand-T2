import { cn } from "@/lib/utils";
import Image, { StaticImageData } from "next/image";

interface ImageFooterProps {
  src: string | StaticImageData;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}
export default function Images({
  src,
  alt,
  className,
  width,
  height,
}: ImageFooterProps) {
  const baseClasses = "ds-rounded-xl object-cover w-full h-auto";

  return (
    <div className={cn(baseClasses, className)}>
      <Image src={src} alt={alt} quality={100} width={width} height={height} className="w-full h-auto object-cover" />
    </div>
  );
}
