import bottomImg from "../assets/illustrations/bottom-banner-bg.svg";
import bottomBannerBg from "../assets/illustrations/bottom-ilustrator.svg";
import ArrowBlack from "../assets/icons/arrow_forward-black.svg";
import Earth from '../assets/icons/earth.svg'
import Rocket from '../assets/icons/rocket.svg'

export function BottomBanner() {
  return (
    <section className="md:mx-[120px] pt-[5%]">
      <div
        className="container mx-auto px-4 bg-cover bg-center rounded-[30px]"
        style={{ backgroundImage: `url(${bottomBannerBg})` }}
      >
        <div className="max-w-6xl mx-auto relative">
          <div className="overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center relative z-10 bg-cover bg-center rounded-[30px] h-[400px]">
              <div className="px-[8%]">
                <h2 className="text-3xl md:text-6xl font-bold mb-[20px] text-[#FFFFFF] red-rose-font">
                  Be Part of the Movement
                </h2>

                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 flex items-center justify-center">
                      <img src={Rocket} alt="rocket" />
                    </div>
                    <span className="text-white red-rose-font">
                      The next wave of dentistry starts here.
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 flex items-center justify-center">
                      <img src={Earth} alt="earth" />
                    </div>
                    <span className="text-white red-rose-font">
                      Seats are limited — secure yours today.
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    className="bg-white text-[#404040] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2"
                    style={{
                      background:
                        "linear-gradient(90deg, #A8FEF8 0%, #93D4FF 100%)",
                    }}
                  >
                    Register Now
                    <img src={ArrowBlack} alt="" />
                  </button>
                  <button
                    className="text-[#404040] px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-teal-700 transition-colors flex items-center gap-2"
                    style={{
                      background:
                        "linear-gradient(90deg, #A8FEF8 0%, #93D4FF 100%)",
                    }}
                  >
                    Download Brochure
                    <img src={ArrowBlack} alt="" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div
            className="hidden absolute lg:flex justify-center items-center "
            style={{ top: 0, right: 80, bottom: 80 }}
          >
            <img
              src={bottomImg}
              alt="Illustration"
              className="w-[314px] h-[518px] object-contain translate-x-8 z-99"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
