import HeaderLogoSVG from "../assets/HeaderLogo.svg";
import PhoneSVG from "../assets/icons/Phone.svg";
import MailSVG from "../assets/icons/Mail.svg";

export function Header() {
  return (
    <header className="bg-[#01182E] text-white py-3">
      <div className="container mx-auto px-[6%]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={PhoneSVG} alt="" />
            <div>
              <div className="hidden md:block text-sm">Call Now</div>
              <div className="hidden md:block text-sm font-medium">
                +91 99200 61434
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <img src={HeaderLogoSVG} alt="" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <img src={MailSVG} alt="" />
            <div>
              <div className="hidden md:block text-sm">Mail Now</div>
              <div className="hidden md:block text-sm font-medium">
                digitaldentalforum@gmail.com
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
