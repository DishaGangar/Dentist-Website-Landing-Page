import HighlightSVG from "../assets/Highlights.svg";
import backgroundImg from "../assets/illustrations/about-bg.svg";

export function ScheduleSection() {
  const schedule = [
    {
      date: "5 March",
      events: "Arrival & optional cultural experiences",
    },
    {
      date: "6 March",
      events: "Hands-on workshops • Waterfront sports • Cocktail reception",
    },
    {
      date: "7 March",
      events:
        "Grand inauguration • Scientific sessions • Gala dinner with music, traditions, laser show & fireworks",
    },
    {
      date: "8 March",
      events: "Scientific sessions • Networking • Curated tour",
    },
  ];

  return (
    <section
      id="schedule"
      className="py-20 bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImg})` }}
    >
      <div className="container mx-auto px-[8%]">
        <div className="grid lg:grid-cols-[50%_50%] gap-30 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-10 text-[#0D0D0D] red-rose-font">
              Congress Highlights
            </h2>
            <div className="h-0.5 w-full bg-[#D6D6D6] mb-12"></div>

            <div className="relative">
              <div className="absolute left-[153px] top-7 bottom-9 w-0.5 bg-blue-500 mx-0"></div>

              <div className="space-y-8">
                {schedule.map((day, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-6 border-3 border-[#D9DBE9] rounded-[20px] shadow-sm p-2 px-5"
                  >
                    <div className="bg-white rounded-lg px-4 py-2 min-w-[100px] text-center">
                      <span className="text-[#0071BD] font-semibold text-lg">
                        {day.date}
                      </span>
                    </div>

                    <div className="relative flex items-center justify-center">
                      <div className="w-7 h-7 rounded-full bg-[#93D4FF] absolute"></div>

                      <div className="w-4 h-4 bg-[#0071BD] rounded-full z-10"></div>
                    </div>

                    <div className="flex-1">
                      <p className="text-black text-base leading-relaxed">
                        {day.events}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <img
                src={HighlightSVG}
                alt="Congress venue with attendees at round tables"
                className="md:w-[80%] sm:w-full rounded-lg h-130 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
