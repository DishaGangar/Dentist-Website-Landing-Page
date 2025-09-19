import { useState, useEffect } from "react";
import speakerBg from "../assets/illustrations/speaker-bg.svg";

import speakerOne from "../assets/illustrations/speaker-one.svg";
import speakerTwo from "../assets/illustrations/speaker-two.svg";
import speakerThree from "../assets/illustrations/speaker-three.svg";
import speakerFour from "../assets/illustrations/speaker-four.svg";
import speakerFive from "../assets/illustrations/speaker-five.svg";
import checkmark from "../assets//icons/checkmark.svg";

export function SpeakersSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselImages = [
    { src: speakerOne, alt: "Keynote Speaker One" },
    { src: speakerTwo, alt: "Keynote Speaker Two" },
    { src: speakerThree, alt: "Keynote Speaker Three" },
    { src: speakerFour, alt: "Keynote Speaker Four" },
    { src: speakerFive, alt: "Keynote Speaker Five" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [carouselImages.length]);

  const highlights = [
    "Visionary dental practitioners & specialists",
    "Students and young professionals eager to grow",
    "Innovators, technologists & global manufacturers",
    "Trade partners and industry leaders shaping tomorrow",
  ];

  return (
    <section
      id="speakers"
      className="py-20 mx-auto px-[8%] bg-cover bg-center"
      style={{ backgroundImage: `url(${speakerBg})` }}
    >
      <div className="relative container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white border-b border-[#D6D6D6] pb-[24px] red-rose-font">
              Who Will You Meet?
            </h2>

            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <img
                      src={checkmark}
                      alt="Checkmark"
                      className="w-4 h-4 object-contain text-white"
                    />
                  </div>
                  <span className="text-white text-lg plus-jakarta-font">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-lg relative">
              <div className="flex items-center">
                <div className="w-4/5 overflow-hidden rounded-lg">
                  <div
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                  >
                    {carouselImages.map((image, index) => (
                      <div
                        key={index}
                        className="w-full flex-shrink-0 flex items-center justify-center"
                      >
                        <img
                          src={image?.src || "/placeholder.svg"}
                          alt={image?.alt}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="w-1/5 ml-4 overflow-hidden rounded-lg flex items-center justify-center bg-white">
                  <img
                    src={
                      carouselImages[(currentSlide + 1) % carouselImages.length]
                        .src || "/placeholder.svg"
                    }
                    alt={
                      carouselImages[(currentSlide + 1) % carouselImages.length]
                        .alt
                    }
                    className="w-full md:h-90  h-80 object-cover opacity-70"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
