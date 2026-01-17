import Image from "next/image";
import { MapPin } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[60vh] md:h-[693px] flex flex-col justify-start pb-16 overflow-hidden bg-[#00040F] pt-32 md:pt-[207px]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Background"
          fill
          className="object-cover object-left md:object-center"
          priority
        />
      </div>

      <div className="relative z-10 w-full px-4 md:px-[100px] text-white">
        {/* Badge & Tagline */}
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-[14px] mb-6">
          {/* Badge Container */}
          <div className="bg-brand-cyan px-3 py-1 rounded-sm md:rounded-[6px] md:w-[174px] md:h-[56px] flex items-center justify-center shadow-[0px_4px_4px_0px_#00000040]">
            {/* Badge Text */}
            <span
              className="text-[#25286A] text-xs font-bold md:text-[25px] md:font-bold md:leading-[100%] md:tracking-[0px]"
              style={{
                WebkitTextStroke: "1px black",
                textShadow: "0px 4px 4px #00000040",
              }}
            >
              Invite-Only
            </span>
          </div>
          <span className="text-[#00FFFF] text-sm font-medium tracking-wide font-serif md:text-[24px] md:font-normal md:leading-[100%] md:tracking-[0px]">
            An Executive <br className="block md:hidden" /> Roundtable · Lunch
          </span>
        </div>

        {/* Headlines */}
        <div className="md:mt-[18px] md:max-w-[771px]">
          <h1
            className="text-[#F5AB40] text-4xl md:text-[46px] md:leading-[62px] md:tracking-[0px]"
            style={{ WebkitTextStroke: "1px black" }}
          >
            <span className="font-black md:font-black">
              The Skills That Matter Next:
            </span>
            <br />
            <span className="font-medium md:font-medium">
              Preparing Your Workforce
            </span>
            <br />
            <span className="font-medium md:font-medium">
              & Leaders for the AI Era
            </span>
          </h1>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4 text-[20px] md:text-base font-medium md:mt-[44px] md:pl-[2px]">
          <div className="flex items-center gap-2">
            {/* Custom Calendar SVG */}
            <svg
              viewBox="0 0 24 27"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-auto md:w-[27px] md:h-[30px]"
            >
              <path
                d="M15.3333 21.6C14.4 21.6 13.6111 21.2737 12.9667 20.6212C12.3222 19.9687 12 19.17 12 18.225C12 17.28 12.3222 16.4812 12.9667 15.8287C13.6111 15.1762 14.4 14.85 15.3333 14.85C16.2667 14.85 17.0556 15.1762 17.7 15.8287C18.3444 16.4812 18.6667 17.28 18.6667 18.225C18.6667 19.17 18.3444 19.9687 17.7 20.6212C17.0556 21.2737 16.2667 21.6 15.3333 21.6ZM2.66667 27C1.93333 27 1.30556 26.7356 0.783333 26.2069C0.261111 25.6781 0 25.0425 0 24.3V5.4C0 4.6575 0.261111 4.02187 0.783333 3.49312C1.30556 2.96438 1.93333 2.7 2.66667 2.7H4V0H6.66667V2.7H17.3333V0H20V2.7H21.3333C22.0667 2.7 22.6944 2.96438 23.2167 3.49312C23.7389 4.02187 24 4.6575 24 5.4V24.3C24 25.0425 23.7389 25.6781 23.2167 26.2069C22.6944 26.7356 22.0667 27 21.3333 27H2.66667ZM2.66667 24.3H21.3333V10.8H2.66667V24.3ZM2.66667 8.1H21.3333V5.4H2.66667V8.1Z"
                fill="white"
              />
            </svg>
            <span className="font-bold md:font-black md:text-[30px] md:leading-[100%] md:tracking-[0px]">
              February 20, 2026
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-6 h-6 md:w-[30px] md:h-[30px] text-white" />
            <span className="font-bold md:font-black md:text-[30px] md:leading-[100%] md:tracking-[0px]">
              Chamberlain's Steak & Fish House, Dallas
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
