import Image from "next/image";
import Link from "next/link";
import clarosLogo from "../../public/claros-logo.png";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  href?: string;
  className?: string;
}

export function BrandLogo({ href = "/", className }: BrandLogoProps) {
  return (
    <Link
      href={href}
      aria-label="Claros home"
      className={cn(
        "group/brand inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className
      )}
    >
      <Image
        src={clarosLogo}
        alt="Claros"
        priority
        unoptimized
        className="h-7 w-auto shrink-0 object-contain transition-transform duration-200 ease-out group-hover/brand:scale-[1.03] dark:invert"
      />
    </Link>
  );
}
