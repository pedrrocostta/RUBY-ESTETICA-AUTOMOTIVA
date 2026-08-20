import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  linkClassName?: string;
  priority?: boolean;
}

export function BrandLogo({
  className,
  linkClassName,
  priority = false,
}: BrandLogoProps) {
  return (
    <Link
      href="#inicio"
      aria-label="Ruby Estética Automotiva — voltar ao início"
      className={cn(
        "inline-flex shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ruby-light",
        linkClassName,
      )}
    >
      <Image
        src="/brand/ruby-logo.png"
        alt="Ruby Estética Automotiva"
        width={1254}
        height={1254}
        priority={priority}
        sizes="(max-width: 640px) 58px, 64px"
        className={cn(
          "h-[3.6rem] w-[3.6rem] object-contain drop-shadow-[0_0_18px_rgba(216,0,18,0.2)] sm:h-16 sm:w-16",
          className,
        )}
      />
    </Link>
  );
}
