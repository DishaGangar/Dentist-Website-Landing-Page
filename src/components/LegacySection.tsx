import mainImg from "../assets/illustrations/Main Image Container.svg";
import secondaryImgOne from "../assets/illustrations/Secondary Image Container (1).svg";
import secondaryImgTwo from "../assets/illustrations/Secondary Image Container.svg";
import iconMumbai from "../assets/icons/iconMumbai.svg";
import iconNewDelhi from "../assets/icons/iconNewDelhi.svg";
import iconSriLanka from "../assets/icons/iconSriLanka.svg";

const eventIcons = [iconMumbai, iconNewDelhi, iconSriLanka];

export function LegacySection() {
  const events = [
    {
      version: "DIGITIZE 1.0",
      location: "(Mumbai, 2023)",
      description: "Breakthrough debut",
    },
    {
      version: "DIGITIZE 2.0",
      location: "(New Delhi, 2024)",
      description: "Record-breaking participation",
    },
    {
      version: "DIGITIZE 3.0",
      location: "(Sri Lanka, 2026)",
      description:
        "Elevating collaboration with CAD Sri Lanka & Heller Pharmaceuticals",
    },
  ];

  return (
    <section id="legacy" className="py-20">
      <div className="container mx-auto px-[8%]">
        <div className="grid lg:grid-cols-[50%_50%] gap-6">
          <div className="space-y-4">
            <img
              src={mainImg}
              alt="Main DIGITIZE illustration"
              className="w-full object-contain rounded-lg mb-[32px]"
            />

            <div className="grid grid-cols-2 h-60">
              <div className="flex items-center mx-10 w-full">
                <img
                  src={secondaryImgTwo}
                  alt="Secondary DIGITIZE illustration two"
                  className="h-full object-contain rounded-lg"
                />
              </div>
              <div className="flex items-center justify-center">
                <img
                  src={secondaryImgOne}
                  alt="Secondary DIGITIZE illustration one"
                  className="h-full object-contain rounded-lg"
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-[48px] md:text-4xl font-bold mb-[20px] text-[#0D0D0D] red-rose-font">
              Our Legacy
            </h2>
            <p className="text-[#808080] mb-[20px] text-[20px]">
              Since 2018, DIGITIZE has defined the digital dentistry movement.
            </p>

            <div className="space-y-6">
              {events.map((event, index) => (
                <div
                  key={index}
                  className="flex items-start p-[20px] gap-4 bg-[#F9F9FB] rounded-[20px]"
                >
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <img
                      src={eventIcons[index]}
                      alt={event.version}
                      className="w-[60px] h-[60px] object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="font-normal text-[30px] text-[#0D0D0D] red-rose-font">
                      {event.version}{" "}
                      <span className="font-normal text-[#0D0D0D] text-[22px] red-rose-font">
                        {event.location}
                      </span>
                    </h3>
                    <p className="text-[#808080] mt-[10px] text-[18px] font-medium plus-jakarta-font">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
