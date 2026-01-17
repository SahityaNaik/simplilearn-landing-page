export function Agenda() {
  return (
    <section className="w-full h-auto py-12 px-4 flex flex-col items-center md:block md:p-0 md:h-[616px] bg-[#00FFFF] relative overflow-hidden">
      <h2 className="relative w-full text-left mb-8 md:absolute md:top-[60px] md:left-[104px] md:w-[266px] md:mb-0 text-[32px] md:text-[40px] font-black leading-[100%] text-[#1D4DF4]">
        Event Agenda
      </h2>

      {/* Card 1 */}
      <div className="relative w-full h-auto mb-6 p-6 md:absolute md:top-[145px] md:left-[104px] md:w-[390px] md:h-[376px] md:mb-0 md:p-0 bg-[#FFFFFF] rounded-[8px] shadow-[0px_4px_34px_0px_#00000026]">
        <h3 className="relative w-full h-auto mb-4 md:absolute md:top-[39px] md:left-[23px] md:w-[296px] md:h-[95px] md:mb-0 text-[20px] md:text-[24px] font-black leading-[120%] text-[#1D4DF4]">
          Welcome & Opening
        </h3>
        <div className="relative w-full h-auto md:absolute md:top-[164px] md:left-[23px] md:w-[343px] md:h-[197px]">
          <div className="text-[16px] md:text-[20px] font-bold leading-[30px] text-black">
            Sudipto Mitra, CGO Simplilearn
          </div>
          <div className="text-[16px] md:text-[20px] font-medium leading-[30px] text-black mt-2">
            Why capability-building is nowa board-level issue and what’s
            changing in the workforce landscape.
          </div>
        </div>
      </div>

      {/* Card 2 */}
      <div className="relative w-full h-auto mb-6 p-6 md:absolute md:top-[145px] md:left-[529px] md:w-[390px] md:h-[376px] md:mb-0 md:p-0 bg-[#FFFFFF] rounded-[8px] shadow-[0px_4px_34px_0px_#00000026]">
        <h3 className="relative w-full h-auto mb-4 md:absolute md:top-[39px] md:left-[23px] md:w-[300px] md:h-[95px] md:mb-0 text-[20px] md:text-[24px] font-black leading-[120%] text-[#1D4DF4]">
          Keynote: <br />
          What Enterprise Leaders Are Seeing on the Ground
        </h3>
        <div className="relative w-full h-auto md:absolute md:top-[164px] md:left-[23px] md:w-[355px] md:h-[197px]">
          <div className="text-[16px] md:text-[20px] font-bold leading-[30px] text-black">
            Rob Lauber, Former CLO McDonald's
          </div>
          <div className="text-[16px] md:text-[20px] font-medium leading-[30px] text-black mt-2">
            A grounded view of how AI and AI agents are reshaping work,
            workflows, and leadership across industries.
          </div>
        </div>
      </div>

      {/* Card 3 */}
      <div className="relative w-full h-auto mb-6 p-6 md:absolute md:top-[145px] md:left-[954px] md:w-[390px] md:h-[376px] md:mb-0 md:p-0 bg-[#FFFFFF] rounded-[8px] shadow-[0px_4px_34px_0px_#00000026]">
        <h3 className="relative w-full h-auto mb-4 md:absolute md:top-[39px] md:left-[23px] md:w-[296px] md:h-[95px] md:mb-0 text-[20px] md:text-[24px] font-black leading-[120%] text-[#1D4DF4]">
          Lunch & Executive Conversation
        </h3>
        <div className="relative w-full h-auto md:absolute md:top-[164px] md:left-[23px] md:w-[343px] md:h-[197px]">
          <div className="text-[16px] md:text-[20px] font-bold leading-[30px] text-black">
            Industry Experts Invited
          </div>
          <div className="text-[16px] md:text-[20px] font-medium leading-[30px] text-black mt-2">
            What large enterprise talent ecosystems are learning about
            capability-building at scale.
          </div>
        </div>
      </div>
    </section>
  );
}
