"use client";

import Image from "next/image";
import Link from "next/link";

export default function SitemapPage() {
  return (
    <>
      {/* ── Header ──────────────────────────────── */}
      <section className="relative py-20 px-4 md:px-8 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80"
          alt="Sitemap Header"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#091840]/85" />

        <div className="relative max-w-7xl mx-auto">
          <p className="text-[#c9a227] text-sm font-semibold uppercase tracking-widest mb-2">
            Website Structure
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Sitemap
          </h1>
        </div>
      </section>

      {/* ── Sitemap Content ──────────────────────────────── */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto">

          <div className="grid md:grid-cols-2 gap-10">

            {/* Main Pages */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-bold text-navy mb-4">Main Pages</h2>
              <ul className="space-y-3 text-gray-700">
                <li><Link href="/" className="hover:text-gold">Home</Link></li>
                <li><Link href="/contact" className="hover:text-gold">Contact Us</Link></li>
                <li><Link href="/infrastructure" className="hover:text-gold">Infrastructure</Link></li>
                <li><Link href="/gallery" className="hover:text-gold">Gallery</Link></li>
              </ul>
            </div>

            {/* About Us */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-bold text-navy mb-4">About Us</h2>
              <ul className="space-y-3 text-gray-700">
                <li><Link href="/about/introduction" className="hover:text-gold">Introduction</Link></li>
                <li><Link href="/about/vision-mission" className="hover:text-gold">Vision & Mission</Link></li>
                <li><Link href="/about/director-message" className="hover:text-gold">Director Message</Link></li>
                <li><Link href="/about/principal-message" className="hover:text-gold">Principal Message</Link></li>
              </ul>
            </div>

            {/* Academics */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-bold text-navy mb-4">Academics</h2>
              <ul className="space-y-3 text-gray-700">
                <li><Link href="/academics/courses-and-fee" className="hover:text-gold">Courses & Fee</Link></li>
                <li><Link href="/academics/admission" className="hover:text-gold">Admission</Link></li>
                <li><Link href="/academics/scholarship" className="hover:text-gold">Scholarship</Link></li>
              </ul>
            </div>

            {/* Other Links */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <h2 className="text-xl font-bold text-navy mb-4">Other Links</h2>
              <ul className="space-y-3 text-gray-700">
                <li><Link href="/admissions" className="hover:text-gold">Student Portal</Link></li>
                <li><Link href="/faculty" className="hover:text-gold">Faculty</Link></li>
              </ul>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}