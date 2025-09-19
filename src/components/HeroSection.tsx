import HeroSVG from "../assets/Hero.svg";
import HeilerSVG from "../assets/icons/Heiler.svg";
import CADSVG from "../assets/icons/CAD.svg";
import ArrowForward from "../assets/icons/arrow_forward.svg";
import ArrowBlack from "../assets/icons/arrow_forward-black.svg";

export function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900 bg-cover"
      style={{
        backgroundImage: `url(${HeroSVG})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        height: "auto",
      }}
    >
      <div className="container mx-auto px-[10%] py-20 relative z-10">
        <div className="grid lg:grid-cols-1 gap-12 items-center break-words">
          <div className="text-left break-words">
            <p className="text-[#CBCCCD] text-3xl mb-4 red-rose-font">
              Rebooting Dentistry Digitally
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold mb-8 text-balance">
              <span className="text-white red-rose-font">
                DIGITIZE 3.0 | International
              </span>
              <br />
              <span className="text-white red-rose-font">
                Congress on Digital Dentistry
              </span>
            </h1>

            <div className="space-y-3 mb-8 text-gray-300">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-orange-500 rounded flex items-center justify-center text-white text-xs font-bold">
                  17
                </div>
                <span className="text-lg text-[#FFFFFF] red-rose-font">
                  6-8 March 2026
                </span>
              </div>
              <div className="flex items-center gap-3">
                <svg
                  className="w-5 h-5 text-orange-500"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
                <span className="text-lg text-[#FFFFFF] red-rose-font">
                  Taj Bentota Resort & Spa, Sri Lanka
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start gap-4 mb-10">
              <button className="px-8 py-3 text-base bg-[#ED4545] hover:bg-orange-600 text-white rounded-md transition-colors flex items-center gap-2">
                Register Now
                <img src={ArrowForward} alt="" />
              </button>
              <button
                className="px-8 py-3 text-base border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 bg-transparent rounded-md transition-colors flex items-center gap-2"
                style={{
                  background:
                    "linear-gradient(90deg, #A8FEF8 0%, #93D4FF 100%)",
                }}
              >
                <p className="text-black">Download Brochure</p>
                <img src={ArrowBlack} alt="" />
              </button>
            </div>

            <div className="flex items-center gap-8">
              <p className="flex items-center justify-center text-3xl text-[#FFFFFF] red-rose-font flex items-end">
                In Collaboration with
              </p>
              <div className="w-1 bg-white h-16"></div>
              <div className="flex items-center justify-center flex items-center justify-center">
                <div className="text-center">
                  <img src={HeilerSVG} alt="Heiler" />
                </div>
              </div>
              <div className="flex items-center justify-center w-20 h-12">
                <img src={CADSVG} alt="CAD" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
