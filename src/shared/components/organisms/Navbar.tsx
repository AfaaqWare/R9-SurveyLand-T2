"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocale } from "next-intl";
import NavLogo from "../atoms/NavLogo";
import NavLinks from "../molucules/NavLinks";
import NavActions from "../molucules/NavActions";
import MobileMenu from "../molucules/MobileMenu";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const locale = useLocale();

  return (
    <nav
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="bg-[#F8F6F0] sticky top-0 z-50 w-full px-4 md:px-12 py-3"
    >
      <div className="navbar-contain flex justify-between items-center gap-3">
        <NavLogo />

        {/* desktop only */}
        <NavLinks className="link-container hidden lg:flex gap-10 items-center" />
        <NavActions className="action-container hidden lg:flex gap-5 items-center" />

        {/* menu button (mobile only) */}
        <button
          className="lg:hidden text-[#B9A666]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* mobile menu */}
      {isOpen && <MobileMenu onClose={() => setIsOpen(false)} />}
    </nav>
  );
}