import backgroundImg from "../assets/illustrations/about-bg.svg";
import aboutTeam from "../assets/illustrations/about-team.svg";
import dentistry from "../assets/icons/dentistry.svg";
import keynote from "../assets/icons/keynote.svg";
import networking from "../assets/icons/networking.svg";
import cultural from "../assets/icons/cultural.svg";

export function AboutSection() {
  const benefits = [
    {
      icon: dentistry,
      text: "Hands-on workshops showcasing the latest digital workflows",
    },
    {
      icon: keynote,
      text: "Live cases and keynotes from world-renowned experts",
    },
    {
      icon: networking,
      text: "Networking opportunities with 200-300 delegates and trade partners",
    },
    {
      icon: cultural,
      text: "Cultural evenings, gala dinner, and beachside leisure",
    },
  ];

  return (
    <section
      id="about"
      className="py-section-padding bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundImg})` }}
    >
      <div className="container mx-auto px-[8%] rounded-lg py-12">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="text-[#0071BD] text-xl red-rose-font mb-4 tracking-wide">
              About the Congress
            </div>

            <h2 className="text-4xl red-rose-font font-normal text-textTitle mb-6 font-primary">
              Welcome to the future of dentistry
            </h2>

            <p className="text-body-lg text-[#808080] text-textDescription mb-8 font-secondary">
              DIGITIZE 3.0 is not just another congress — it is a global stage
              where science, innovation, and collaboration converge.
            </p>

            <img
              src={aboutTeam}
              alt="about team"
              className="w-about-img h-about-img object-cover rounded-lg"
            />
          </div>

          <div className="w-[80%]">
            <h3 className="text-textDescription font-normal mb-[24px] text-[#808080] text-title red-rose-font">
              Here's what awaits you:
            </h3>

            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <>
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-benefit-icon h-benefit-icon flex-shrink-0 bg-white rounded-full flex items-center justify-center">
                      <img
                        src={benefit.icon}
                        alt="benefit icon"
                        className="w-[45px] h-[45px] object-contain"
                      />
                    </div>
                    <div className="pt-2">
                      <p className="text-body text-textDescription text-[#0D0D0D] text-1xl font-medium red-rose-font">
                        {benefit.text}
                      </p>
                    </div>
                  </div>
                  <div className="border-[#D6D6D6] border-[1px] h-full"></div>
                </>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
