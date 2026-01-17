import Link from "next/link";
import Image from "next/image";

export function Header() {
  return (
    <header className="absolute top-0 left-0 w-full z-10 py-6 md:pt-[54px]">
      <div className="w-full px-4 md:px-[93px]">
        <Link href="/" className="inline-block">
          <Image
            src="/images/logo.svg"
            alt="Simplilearn"
            width={280}
            height={86}
            className="h-8 w-auto md:w-[280px] md:h-[86px]"
            priority
          />
        </Link>
      </div>
    </header>
  );
}
