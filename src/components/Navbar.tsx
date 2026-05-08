"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Phone, Mail, Menu, X, ArrowRight } from "lucide-react";

const navLinks = [
  { label: "Infrastructure", href: "/infrastructure" },
  { label: "Gallery", href: "/gallery" },
];

const aboutLinks = [
  { label: "Introduction", href: "/about/introduction" },
  { label: "Vision & Mission", href: "/about/vision-mission" },
  { label: "Director Message", href: "/about/director-message" },
  { label: "Principal Message", href: "/about/principal-message" },
];

const academicsLinks = [
  { label: "Courses & Fee", href: "/academics/courses-and-fee" },
  { label: "Admission", href: "/academics/admission" },
  { label: "Scholarship", href: "/academics/scholarship" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [aboutDropdownOpen, setAboutDropdownOpen] = useState(false);
  const [academicsDropdownOpen, setAcademicsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "shadow-2xl" : ""}`}>
      
      {/* Top bar */}
      <div className={`bg-navy-dark transition-all duration-300 ${scrolled ? "h-0 overflow-hidden" : "h-10"} border-b border-white/5`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-full flex justify-between items-center text-cream/70 font-sans text-xs font-medium">
          <div className="hidden md:flex items-center gap-6">
            <span>Code: 208 | Affiliated to ABVV</span>
          </div>

          <div className="flex items-center gap-6 ml-auto">
            <a href="tel:07752299866" className="flex items-center gap-1.5 hover:text-gold transition-colors">
              <Phone size={12} />
              <span>07752 299866</span>
            </a>

            <a href="mailto:info@gtbcollege.in" className="flex items-center gap-1.5 hover:text-gold transition-colors">
              <Mail size={12} />
              <span>info@gtbcollege.in</span>
            </a>

            <div className="hidden md:flex items-center gap-4 pl-6 border-l border-white/10">
              <Link href="/admissions" className="hover:text-gold transition-colors">Student Portal</Link>
              <Link href="/faculty" className="hover:text-gold transition-colors">Faculty</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className={`bg-navy border-b border-white/5 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">

          {/* Logo */}
<Link href="/" className="flex items-center gap-6 group">
  
  <div className="w-16 h-16 relative scale-130 origin-left">
    <Image
      src="/logo/logo.jpg"
      alt="GTB College Logo"
      fill
      className="object-contain"
      priority
    />
  </div>

  {/* <div className="hidden lg:flex flex-col ml-2">
    <span className="text-white font-serif text-lg leading-tight">
      GTB College
    </span>
    <span className="text-gold font-sans text-[10px] uppercase tracking-[0.2em] font-bold">
      Bilaspur
    </span>
  </div> */}

</Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">

            {/* HOME */}
            <Link
              href="/"
              className="font-sans text-sm font-semibold tracking-wide uppercase text-cream hover:text-white py-2"
            >
              Home
            </Link>

            {/* ABOUT US */}
            <div className="relative group">
              <button
                onMouseEnter={() => setAboutDropdownOpen(true)}
                onMouseLeave={() => setAboutDropdownOpen(false)}
                className="font-sans text-sm font-semibold tracking-wide uppercase text-cream hover:text-white py-2 flex items-center gap-1"
              >
                About Us

                {/* Clean Arrow */}
                <svg
                  className={`w-4 h-4 transition-transform ${aboutDropdownOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {/* Dropdown */}
              <div
                onMouseEnter={() => setAboutDropdownOpen(true)}
                onMouseLeave={() => setAboutDropdownOpen(false)}
                className={`absolute left-0 mt-2 w-52 bg-navy border border-white/10 rounded-md shadow-xl transition-all duration-200 ${
                  aboutDropdownOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-2"
                }`}
              >
                {aboutLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-3 text-sm text-cream hover:text-white hover:bg-white/5 transition-all"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* ACADEMICS */}
            <div className="relative group">
              <button
                onMouseEnter={() => setAcademicsDropdownOpen(true)}
                onMouseLeave={() => setAcademicsDropdownOpen(false)}
                className="font-sans text-sm font-semibold tracking-wide uppercase text-cream hover:text-white py-2 flex items-center gap-1"
              >
                Academics

                {/* Clean Arrow */}
                <svg
                  className={`w-4 h-4 transition-transform ${academicsDropdownOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 9l6 6 6-6" />
                </svg>
              </button>

              {/* Dropdown */}
              <div
                onMouseEnter={() => setAcademicsDropdownOpen(true)}
                onMouseLeave={() => setAcademicsDropdownOpen(false)}
                className={`absolute left-0 mt-2 w-52 bg-navy border border-white/10 rounded-md shadow-xl transition-all duration-200 ${
                  academicsDropdownOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-2"
                }`}
              >
                {academicsLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block px-4 py-3 text-sm text-cream hover:text-white hover:bg-white/5 transition-all"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* OTHER LINKS */}
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-sm font-semibold tracking-wide uppercase text-cream hover:text-white py-2"
              >
                {link.label}
              </Link>
            ))}

            {/* CTA */}
            <Link
              href="/contact"
              className="ml-4 px-6 py-2.5 bg-gold hover:bg-gold-light text-navy font-sans font-bold text-sm uppercase tracking-wider rounded-sm flex items-center gap-2"
            >
              Contact Us
            </Link>

          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-cream hover:text-gold p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-navy transition-all duration-300 overflow-hidden ${menuOpen ? "max-h-screen" : "max-h-0"}`}>
        <nav className="px-4 py-6 flex flex-col gap-4">

          <Link href="/" onClick={() => setMenuOpen(false)} className="text-white text-2xl">
            Home
          </Link>

          <button
            onClick={() => setAboutDropdownOpen(!aboutDropdownOpen)}
            className="text-white text-2xl flex justify-between"
          >
            About Us
            <span>{aboutDropdownOpen ? "−" : "+"}</span>
          </button>

          {aboutDropdownOpen && (
            <div className="ml-4 flex flex-col gap-2">
              {aboutLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-cream"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          <button
            onClick={() => setAcademicsDropdownOpen(!academicsDropdownOpen)}
            className="text-white text-2xl flex justify-between w-full"
          >
            Academics
            <span>{academicsDropdownOpen ? "−" : "+"}</span>
          </button>

          {academicsDropdownOpen && (
            <div className="ml-4 flex flex-col gap-2">
              {academicsLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-cream"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-white text-2xl"
            >
              {link.label}
            </Link>
          ))}

        </nav>
      </div>
    </header>
  );
}