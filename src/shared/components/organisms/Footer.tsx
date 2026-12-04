import { useLocale } from "next-intl";
import FooterBrand from "../molucules/FooterBrand";
import FooterQuickLinks from "../molucules/FooterQuickLinks";
import FooterProjects from "../molucules/FooterProjects";
import FooterNewsletter from "../molucules/FooterNewsletter";
import FooterBottomBar from "../molucules/FooterBottomBar";

export default function Footer() {
  const locale = useLocale();

  return (
    <footer dir={locale === "ar" ? "rtl" : "ltr"} className="py-5 px-3 bg-[#1C2638]">
      <div className="footer-container container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:flex lg:justify-between lg:items-start gap-8 lg:gap-10 px-4 md:px-10 pt-6 pb-10 lg:pb-12">
        <FooterBrand />
        <FooterQuickLinks />
        <FooterProjects />
        <FooterNewsletter />
      </div>

      <FooterBottomBar />
    </footer>
  );
}