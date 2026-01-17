import Image from "next/image";
import Link from "next/link";
import { RSVPForm } from "@/components/forms/rsvp-form";

export function Footer() {
  return (
    <footer className="w-full h-auto min-h-0 flex flex-col px-4 py-8 md:block md:p-0 md:h-[476px] bg-transparent relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Image
          src="/images/footer-bg.png"
          alt="Venue Background"
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <h2 className="relative w-full text-left mb-4 md:absolute md:top-[46px] md:left-[102px] md:w-[236px] md:mb-0 text-[30px] font-black leading-[100%] text-white z-10">
        Space is limited.
      </h2>

      {/* RSVP Form */}
      <div className="relative w-full mb-8 md:absolute md:top-[120px] md:left-[102px] md:w-auto md:mb-0 z-20">
        <RSVPForm customBg="#E7E7E7E5" />
      </div>

      {/* Logo */}
      <div className="relative w-[200px] h-[60px] mb-8 md:w-[280px] md:h-[86px] md:mb-0 md:absolute md:top-[334px] md:left-[93px] z-10">
        <Image
          src="/images/logo.svg"
          alt="Simplilearn"
          fill
          className="object-contain brightness-0 invert"
        />
      </div>

      {/* Copyright */}
      <div className="relative w-full text-center text-[12px] md:absolute md:top-[375px] md:left-[742px] md:w-[549px] md:text-[20px] md:text-left font-medium leading-[100%] tracking-[0.02em] text-white z-10">
        © 2009-2025 - Simplilearn Solutions. All Rights Reserved.
      </div>
    </footer>
  );
}
