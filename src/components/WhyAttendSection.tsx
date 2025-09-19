import attendBg from "../assets/illustrations/attend-bg.svg";
import facultyImg from "../assets/illustrations/faculty-team.svg";
import innovationImg from "../assets/illustrations/innovation.svg";
import networkingImg from "../assets/illustrations/networking.svg";
import eventsImg from "../assets/illustrations/events.svg";

export function WhyAttendSection() {
  const reasons = [
    {
      title: "Global Faculty",
      description: "Learn from the pioneers shaping digital dentistry",
      image: facultyImg,
    },
    {
      title: "Digital Innovation",
      description: "Explore cutting-edge technologies & workflows",
      image: innovationImg,
    },
    {
      title: "High-Value Networking",
      description: "Connect with leaders, innovators, and decision-makers",
      image: networkingImg,
    },
    {
      title: "Unforgettable Evenings",
      description: "Gala nights, sports, and cultural immersion by the ocean",
      image: eventsImg,
    },
  ];

  return (
    <section
      className="py-20 bg-[#1e7a8c] bg-cover bg-center relative"
      style={{ backgroundImage: `url(${attendBg})` }}
    >
      <div className="absolute inset-0 bg-[#1e7a8c]/80"></div>

      <div className="relative container mx-auto px-[8%]">
        <div className="mb-[28px] border-b-[1px] border-[#D6D6D6]">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-[#ffff] red-rose-font">
            Why Attend?
          </h2>
          <p className="text-[#ffff] text-[20px] max-w-4xl pb-[24px]">
            Because dentistry's digital revolution demands more than lectures,
            it demands experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="space-y-4">
              <div className="bg-transparent border border-[#D6D6D6] rounded-[20px] px-4 py-6 text-white">
                <h3 className="text-md font-semibold mb-3 red-rose-font">
                  {reason.title}
                </h3>
                <p className="text-white/80 text-sm">{reason.description}</p>
              </div>

              <img
                src={reason.image}
                alt={reason.title}
                className="w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
