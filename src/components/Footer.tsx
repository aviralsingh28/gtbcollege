import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ExternalLink, ArrowRight } from "lucide-react";
import Image from "next/image";

const footerLinks = {
  "Academics & Admissions": [
    { label: "Undergraduate Programs", href: "/academics" },
    { label: "Postgraduate Programs", href: "/academics" },
    { label: "Diploma Courses", href: "/academics" },
    { label: "Admissions Process", href: "/admissions" },
  ],
  "Campus & Life": [
    { label: "About GTB College", href: "/about" },
    { label: "Infrastructure & Labs", href: "/infrastructure" },
    { label: "Photo Gallery", href: "/gallery" },
    { label: "Faculty Directory", href: "/about#faculty" },
  ],
  "Related Institutions": [
    { label: "GTB College of Prof. & Tech. Ed.", href: "http://gtbpte.in/", external: true },
    { label: "GTB College of Education", href: "http://gtbcollegeofeducation.com/", external: true },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-dark border-t border-gold/20">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand & Contact */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 mb-8">
              <Link href="/" className="group">
                <Image
                  src="/logo/logo.webp"
                  alt="GTB College Logo"
                  width={120}
                  height={120}
                  className="object-contain"
                  priority
                />
              </Link>
              <div className="flex flex-col">
                <span className="text-white font-serif text-2xl tracking-wide">GTB College</span>
                <span className="text-gold font-sans text-xs uppercase tracking-[0.2em] font-bold">Bilaspur</span>
              </div>
            </div>
            
            <p className="text-cream/70 font-sans text-sm leading-relaxed mb-8 pr-4">
              Providing distinguished technical and professional education since 2007. Empowering the next generation of IT leaders in Chhattisgarh.
            </p>

            <div className="space-y-4 font-sans text-sm text-cream/80">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-gold mt-0.5 shrink-0" />
                <span className="leading-relaxed">Beside Mishra Nursing Home, Near Aarav Construction, Juni Line, Bilaspur (C.G) 495001</span>
              </div>
              <a href="tel:07752299866" className="flex items-center gap-3 hover:text-gold transition-colors group">
                <Phone size={18} className="text-gold shrink-0 group-hover:scale-110 transition-transform" />
                <span>07752 299866 / 72409 99909</span>
              </a>
              <a href="mailto:info@gtbcollege.in" className="flex items-center gap-3 hover:text-gold transition-colors group">
                <Mail size={18} className="text-gold shrink-0 group-hover:scale-110 transition-transform" />
                <span>info@gtbcollege.in</span>
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-10 lg:pl-10">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-serif text-gold text-lg mb-6 flex items-center gap-2">
                  <span className="w-4 h-px bg-gold inline-block"></span>
                  {title}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      {"external" in link && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-start gap-2 font-sans text-sm text-cream/70 hover:text-white transition-colors"
                        >
                          <ExternalLink size={14} className="text-gold/70 mt-0.5 shrink-0 group-hover:text-gold" />
                          <span className="leading-snug">{link.label}</span>
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="group flex items-center gap-2 font-sans text-sm text-cream/70 hover:text-white transition-colors"
                        >
                          <ArrowRight size={14} className="text-gold/0 -ml-4 group-hover:ml-0 group-hover:text-gold transition-all" />
                          <span>{link.label}</span>
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Affiliation bar */}
<div className="border-t border-white/5 bg-black/20">
  <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4 font-sans text-xs text-cream/50">

    {/* LEFT */}
    <p className="text-center md:text-left">
      Affiliated to{" "}
      <span className="text-cream/80 font-medium">
        Atal Bihari Vajpayee Vishwavidyalaya
      </span>
      <span className="mx-2">|</span>
      College Code:{" "}
      <span className="text-cream/80 font-medium">208</span>
    </p>

    {/* CENTER - LEGAL LINKS */}
    <div className="flex items-center gap-4 text-center">
      <Link
        href="/terms-condition"
        className="hover:text-gold transition"
      >
        Terms & Conditions
      </Link>

      <span className="opacity-40">|</span>

      <Link
        href="/privacy-policy"
        className="hover:text-gold transition"
      >
        Privacy Policy
      </Link>

      <span className="opacity-40">|</span>

      <Link
        href="/sitemap"
        className="hover:text-gold transition"
      >
        Sitemap
      </Link>
    </div>

    {/* RIGHT */}
    <p className="text-center md:text-right">
      © {new Date().getFullYear()} GTB College
      <span className="mx-2 hidden md:inline">|</span>
      <span className="block md:inline mt-1 md:mt-0">
        Developed by{" "}
        <a
          href="https://www.ezsofttech.in/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cream/80 hover:text-gold transition font-medium"
        >
          EZ Soft Tech
        </a>
      </span>
    </p>

  </div>
</div>
    </footer>
  );
}

