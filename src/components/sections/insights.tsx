import Image from "next/image";
import { RSVPForm } from "@/components/forms/rsvp-form";

export function Insights() {
  return (
    <section className="bg-white overflow-hidden relative flex flex-col items-center px-4 py-12 md:block md:pt-[100px] md:pl-[67px] md:h-[980px]">
      {/* Image Content */}
      <div className="relative w-[200px] h-[214px] mb-8 md:absolute md:top-[125px] md:left-[797px] md:w-[570px] md:h-[611px] z-0">
        <Image
          src="/images/chess-pieces.png"
          alt="Strategic Insights"
          fill
          className="object-contain"
        />
      </div>

      {/* Headline */}
      <h2 className="relative w-full text-left text-[28px] mb-6 md:mb-0 md:absolute md:top-[100px] md:left-[67px] md:w-[687px] md:text-[40px] font-black leading-[100%] text-[#F5AB40] z-10">
        Go behind the curtain with real examples and high-scale insights
      </h2>

      {/* Subtitle */}
      <p className="relative w-full text-left text-[20px] mb-8 md:mb-0 md:absolute md:top-[258px] md:left-[104px] md:w-[242px] md:text-[25px] font-medium leading-[100%] text-black z-10">
        You'll walk away with:
      </p>

      {/* List */}
      <ul className="relative w-full space-y-6 mb-12 md:mb-0 md:absolute md:top-[318px] md:left-[104px] md:w-[1086px] md:space-y-[40px] z-10">
        <li className="relative min-h-[40px]">
          {/* Orange Vertical Bar Bullet */}
          <div className="absolute left-0 top-0 w-[4px] h-full bg-[#F5AB40]" />
          {/* Text */}
          <span className="block ml-6 md:ml-[285px] w-auto md:w-[801px] text-[16px] md:text-[20px] font-medium leading-[140%] md:leading-[30px] text-black">
            A clear view of the leadership & workforce capabilities that will
            determine success over the next 24-36 months.
          </span>
        </li>
        <li className="relative min-h-[40px]">
          <div className="absolute left-0 top-0 w-[4px] h-full bg-[#F5AB40]" />
          <span className="block ml-6 md:ml-[285px] w-auto md:w-[801px] text-[16px] md:text-[20px] font-medium leading-[140%] md:leading-[30px] text-black">
            Insights from high-scale upskilling environments including the
            former Global McDonald's workforce transformation and other leading
            peers.
          </span>
        </li>
        <li className="relative min-h-[40px]">
          <div className="absolute left-0 top-0 w-[4px] h-full bg-[#F5AB40]" />
          <span className="block ml-6 md:ml-[285px] w-auto md:w-[801px] text-[16px] md:text-[20px] font-medium leading-[140%] md:leading-[30px] text-black">
            Agency for addressing capability gaps via hybrid learning in your
            organization.
          </span>
        </li>
        <li className="relative min-h-[40px]">
          <div className="absolute left-0 top-0 w-[4px] h-full bg-[#F5AB40]" />
          <span className="block ml-6 md:ml-[285px] w-auto md:w-[801px] text-[16px] md:text-[20px] font-medium leading-[140%] md:leading-[30px] text-black">
            Peer-validated perspective for building workforce, talent, and
            leadership strategy at scale.
          </span>
        </li>
        <li className="relative min-h-[40px]">
          <div className="absolute left-0 top-0 w-[4px] h-full bg-[#F5AB40]" />
          <span className="block ml-6 md:ml-[285px] w-auto md:w-[801px] text-[16px] md:text-[20px] font-medium leading-[140%] md:leading-[30px] text-black">
            Actionable steps you can take straight into your next exec meeting.
          </span>
        </li>
      </ul>

      {/* RSVP Form */}
      <div className="relative w-full mt-4 md:mt-0 md:absolute md:top-[820px] md:left-[104px] z-20">
        <RSVPForm />
      </div>
    </section>
  );
}
