import VenueSVG from "../assets/Venue.svg";
import TickSVG from "../assets/icons/tick.svg";

export function VenueSection() {
  const amenities = [
    { text: "Access to workshops & scientific sessions" },
    { text: "Gala dinner & meals" },
    { text: "Cultural and leisure activities" },
  ];

  return (
    <section id="venue" className="py-[3%]">
      <div className="container mx-auto px-[8%]">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-6xl md:text-4xl font-bold mb-2 text-black red-rose-font">
              Venue & Stay
            </h2>
            <h3 className="text-4xl text-[#0071BD] font-semibold mb-6 red-rose-font">
              Taj Bentota Resort & Spa, Sri Lanka
            </h3>

            <div className="h-0.5 w-full bg-[#D6D6D6] mb-6"></div>

            <div className="mb-6">
              <p className="text-[#808080] font-medium mb-4">
                All packages include:
              </p>
              <div className="space-y-3">
                {amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <img src={TickSVG} alt="Tick" className="h-24 w-24" />
                    </div>
                    <span className="text-[#0D0D0D] text-xl">
                      {amenity.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-lg">
              <img
                src={VenueSVG}
                alt="Taj Bentota Resort & Spa"
                className="w-full h-100 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
