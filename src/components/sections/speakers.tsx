import Image from "next/image";

const SPEAKERS = [
    {
        name: "Rob Lauber",
        image: "/images/speaker-1.png",
        bio: "Rob Lauber is a digital venture and executive building leader with over 30 years of experience helping organizations prepare leaders and frontline teams for change. Most notably, he served as SVP and Chief Learning Officer at McDonald's, leading learning and development across 37,000+ restaurants worldwide. He companies to be reputably relevant on organizational culture, leadership and capability needs in the age of AI.",
    },
    {
        name: "Krishna Kumar",
        image: "/images/speaker-2.png",
        bio: "Krishna Kumar is the Founder and CEO of Simplilearn, moving heavy with rare prowess navigating workforce transformation driven by AI and digital change. At the center of the learning and skills ecosystem, he brings a unique perspective on how roles, necessity, expectations, and capabilities are evolving across industries. Through his deeper engagement with enterprise leaders and education partners, he sees what comes, and what doesn't, in building readiness at much scale for the AI era; offering a unique panoramic view of the priorities shaping workforce strategy today.",
    },
    {
        name: "Sudiptho Mitra",
        image: "/images/speaker-3.png",
        bio: "Sudiptho Mitra is a consumer transformation and growth leader with over 20 years of experience helping companies navigate large-scale change across technology, operations, and talent. As Chief Growth Officer at Simplilearn, he works with executive teams to address world-class capability gaps via AI, values, roles, and operating models. He previously held leadership roles at Accenture, IBM Consulting, and Wipro.",
    },
];

export function Speakers() {
    return (
        <section
            className="text-white w-full h-auto pb-12 md:pb-0 md:h-[1620px] relative flex flex-col items-center md:block"
            style={{
                background: "linear-gradient(180deg, #1D4DF4 0%, #112D8E 100%)",
            }}
        >
            {/* Heading */}
            <h2 className="relative mt-12 mb-8 md:mt-0 md:mb-0 text-center w-full md:absolute md:top-[44px] md:left-[100px] md:w-[358px] h-[54px] text-[32px] md:text-[40px] font-black leading-[100%] text-[#F5AB40]">
                Featured Speakers
            </h2>

            {/* Speaker 1 */}
            <div className="flex flex-col items-center mb-12 md:contents">
                <div className="relative w-[280px] h-[267px] md:absolute md:top-[150px] md:left-[100px] md:w-[340px] md:h-[325px] rounded-[8px] overflow-hidden">
                    <Image
                        src={SPEAKERS[0].image}
                        alt={SPEAKERS[0].name}
                        fill
                        className="object-cover"
                    />
                </div>
                <h3 className="relative mt-4 md:mt-0 text-center w-full md:absolute md:top-[142px] md:left-[494px] md:w-[166px] text-[24px] md:text-[30px] font-black leading-[100%] text-[#00FFFF]">
                    {SPEAKERS[0].name}
                </h3>
                <p className="relative mt-2 px-4 md:px-0 text-center md:text-left w-full md:absolute md:top-[185px] md:left-[498px] md:w-[821px] text-[16px] md:text-[24px] font-medium leading-[140%] md:leading-[35px] text-white">
                    {SPEAKERS[0].bio}
                </p>
            </div>

            {/* Speaker 2 */}
            <div className="flex flex-col items-center mb-12 md:contents">
                <div className="relative w-[280px] h-[267px] md:absolute md:top-[515px] md:left-[100px] md:w-[340px] md:h-[325px] rounded-[8px] overflow-hidden">
                    <Image
                        src={SPEAKERS[1].image}
                        alt={SPEAKERS[1].name}
                        fill
                        className="object-cover"
                    />
                </div>
                <h3 className="relative mt-4 md:mt-0 text-center w-full md:absolute md:top-[507px] md:left-[494px] md:w-[300px] text-[24px] md:text-[30px] font-black leading-[100%] text-[#00FFFF]">
                    {SPEAKERS[1].name}
                </h3>
                <p className="relative mt-2 px-4 md:px-0 text-center md:text-left w-full md:absolute md:top-[550px] md:left-[498px] md:w-[821px] text-[16px] md:text-[24px] font-medium leading-[140%] md:leading-[35px] text-white">
                    {SPEAKERS[1].bio}
                </p>
            </div>

            {/* Speaker 3 */}
            <div className="flex flex-col items-center mb-12 md:contents">
                <div className="relative w-[280px] h-[267px] md:absolute md:top-[900px] md:left-[100px] md:w-[340px] md:h-[325px] rounded-[8px] overflow-hidden">
                    <Image
                        src={SPEAKERS[2].image}
                        alt={SPEAKERS[2].name}
                        fill
                        className="object-cover"
                    />
                </div>
                <h3 className="relative mt-4 md:mt-0 text-center w-full md:absolute md:top-[892px] md:left-[494px] md:w-[300px] text-[24px] md:text-[30px] font-black leading-[100%] text-[#00FFFF]">
                    {SPEAKERS[2].name}
                </h3>
                <p className="relative mt-2 px-4 md:px-0 text-center md:text-left w-full md:absolute md:top-[935px] md:left-[498px] md:w-[821px] text-[16px] md:text-[24px] font-medium leading-[140%] md:leading-[35px] text-white">
                    {SPEAKERS[2].bio}
                </p>
            </div>

            <div className="relative w-[90%] min-h-[300px] md:min-h-0 md:absolute md:top-[1273px] md:left-[100px] md:w-[1278px] md:h-auto rounded-[8px] overflow-hidden border border-white/20 flex flex-col items-start px-6 py-8 md:px-[89px] md:py-[40px]">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/perspectives-pattern.png"
                        alt="Background Pattern"
                        fill
                        className="object-cover"
                    />
                </div>

                {/* Box Content */}
                <h3 className="relative z-10 text-left mb-4 md:mb-4 w-full md:w-[457px] text-[24px] md:text-[30px] font-black leading-[100%] text-[#00FFFF]">
                    Additional Expert Perspectives
                </h3>
                <p className="relative z-10 text-left md:px-0 w-full md:w-[1078px] text-[16px] md:text-[24px] font-medium leading-[140%] md:leading-[35px] text-white">
                    In-live consultation leading consulting and research learning
                    organizations will contribute short perspectives, offering insights
                    into how large organizations are building skills and leadership
                    muscles for the AI era.
                </p>
            </div>
        </section>
    );
}
