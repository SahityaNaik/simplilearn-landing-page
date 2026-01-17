import Image from "next/image";

const EXPLORATION_ITEMS = [
  {
    icon: "/images/skills-decay.svg",
    title: "Skills Decay",
    description: "every 2-5 years; faster for technical skills",
  },
  {
    icon: "/images/manager-role-shift.svg",
    title: "Manager Role Shift",
    description: "orchestrating people + AI agents",
  },
  {
    icon: "/images/leaders-ai.svg",
    title: "Leaders + AI Co-Pilots",
    description: "requires sensemaking and systems thinking",
  },
  {
    icon: "/images/frontline-capability.svg",
    title: "Frontline Capability",
    description: "now depends on digital fluency",
  },
  {
    icon: "/images/core-human-capabilities.svg",
    title: "Core Human Capabilities",
    description: "analytical reasoning and scenario planning",
  },
  {
    icon: "/images/winning-organizations.svg",
    title: "Winning Organizations",
    description: "predict skills ahead of demand",
  },
];

export function Exploration() {
  return (
    <section
      className="bg-[#D2E1FF80] border border-black h-auto pb-12 md:pb-0 md:h-[665px]"
      style={{ boxShadow: "0px 4px 4px 0px #00000040" }}
    >
      <div className="w-full h-full pt-[43px] px-4 md:pl-[103px] md:pr-0">
        <h2 className="w-full md:w-[367px] h-auto md:h-[54px] text-[32px] md:text-[40px] font-black leading-[100%] text-[#F5AB40] mb-4">
          What We'll Explore
        </h2>
        <p className="w-full md:w-[1240px] text-[20px] md:text-[25px] font-medium leading-[100%] text-black mt-[27px] mb-8 md:mb-12">
          The critical shifts every enterprise must plan for:
        </p>

        <div className="w-full md:w-[1236px] h-auto md:h-[429px] rounded-[8px] grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mt-[26px] md:ml-[16px]">
          {EXPLORATION_ITEMS.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-[8px] relative w-full md:w-[390px] h-[203px]"
              style={{ boxShadow: "0px 4px 34px 0px #00000026" }}
            >
              <div className="absolute top-[29px] left-[25.83px] w-[48px] h-[48px] rounded-[8px] bg-[#F4F8FF]">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={36}
                  height={36}
                  className="absolute top-[6px] left-[6px]"
                />
              </div>
              <h3 className="absolute top-[35px] left-[84px] text-[24px] font-bold leading-[30px] text-black">
                {item.title}
              </h3>
              <p className="absolute top-[94px] left-[32px] w-[339px] text-[22px] font-medium leading-[30px] text-black">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
