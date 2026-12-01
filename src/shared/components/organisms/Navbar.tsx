"use client"

import { useState } from 'react'
import { Menu, Plus, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav
      dir="rtl"
      className="bg-[#F8F6F0] sticky top-0 z-50 w-full px-4 md:px-12 py-3"
    >
      <div className="navbar-contain flex justify-between items-center gap-3">

        <div className="icon-holder flex justify-center items-center">
          <Image
            src="/navicon.svg"
            alt="عقار رود"
            width={183}
            height={48}
            priority
            className="w-[130px] md:w-[183px] h-auto"
          />
        </div>

        {/* Navigation Links (desktop only) */}
        <div className="link-container hidden lg:flex gap-10 items-center">
          <Link href="/" className="text-[#B9A666] font-medium">الرئيسية</Link>
          <Link href="/properties" className="text-[#B9A666] font-medium">عقارات</Link>
          <Link href="/projects" className="text-[#B9A666] font-medium">مشاريع</Link>
          <Link href="/contact" className="text-[#B9A666] font-medium">تواصل معنا</Link>
          <Link href="/about" className="text-[#B9A666] font-medium">تعرف علينا</Link>
          <Link href="/appointments" className="text-[#B9A666] font-medium">حجز موعد</Link>
        </div>

        {/* Actions (desktop only) */}
        <div className="action-container hidden lg:flex gap-5 items-center">
          <Link href="/login" className="font-medium">تسجيل الدخول</Link>

          <Link
            href="/properties/add"
            className="bg-[#B9A666] text-white px-5 py-2 rounded-md flex gap-2 items-center"
          >
            <Plus className="w-4 h-4" />
            <span>أضف عقار</span>
          </Link>
        </div>

        {/* Menu button (mobile only) */}
        <button
          className="lg:hidden text-[#B9A666]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden flex flex-col gap-4 pt-4 pb-2">
          <Link href="/" onClick={() => setIsOpen(false)} className="text-[#B9A666] font-medium">الرئيسية</Link>
          <Link href="/properties" onClick={() => setIsOpen(false)} className="text-[#B9A666] font-medium">عقارات</Link>
          <Link href="/projects" onClick={() => setIsOpen(false)} className="text-[#B9A666] font-medium">مشاريع</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className="text-[#B9A666] font-medium">تواصل معنا</Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="text-[#B9A666] font-medium">تعرف علينا</Link>
          <Link href="/appointments" onClick={() => setIsOpen(false)} className="text-[#B9A666] font-medium">حجز موعد</Link>

          <Link href="/login" onClick={() => setIsOpen(false)} className="font-medium">تسجيل الدخول</Link>

          <Link
            href="/properties/add"
            onClick={() => setIsOpen(false)}
            className="bg-[#B9A666] text-white px-5 py-2 rounded-md flex gap-2 items-center justify-center"
          >
            <Plus className="w-4 h-4" />
            <span>أضف عقار</span>
          </Link>
        </div>
      )}
    </nav>
  )
}