"use client";

import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <>
      {/* ── Header ──────────────────────────────── */}
      <section className="relative py-20 px-4 md:px-8 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80"
          alt="Contact Header"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#091840]/85" />

        <div className="relative max-w-7xl mx-auto">
          <p className="text-[#c9a227] text-sm font-semibold uppercase tracking-widest mb-2">
            Get In Touch
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">
            We'd love to hear from you. Reach out to us for admissions, queries, or campus visits.
          </p>
        </div>
      </section>

      {/* ── Contact Section ──────────────────────────────── */}
      <section className="bg-cream py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          
          {/* LEFT: Contact Info */}
          <div>
            <h2 className="text-3xl font-serif text-navy mb-6">
              Get in Touch
            </h2>

            <div className="w-16 h-[2px] bg-gold mb-8"></div>

            <p className="text-gray-600 mb-10 leading-relaxed max-w-lg">
              Have questions about admissions, courses, or campus life? Our team is here to help you.
            </p>

            <div className="space-y-6">
              
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow border border-gray-100">
                  <MapPin className="text-gold" size={22} />
                </div>
                <div>
                  <h4 className="font-semibold text-navy">Address</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    GTB College <br/>  
                    Nehru Nagar Behind Balram talkies, Archana Vihar Road,
                    <br />
                    Nehru Nagar, Bilaspur (C.G) 495001
                  </p>
                </div>
              </div>

           {/* Phone */}
<div className="flex items-start gap-4">
  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow border border-gray-100">
    <Phone className="text-gold" size={22} />
  </div>
  <div>
    <h4 className="font-semibold text-navy">Phone</h4>
    <p className="text-gray-500 text-sm space-y-1">
      
      <a
        href="tel:7415246253"
        className="block hover:text-gold transition-colors"
      >
        74152 46253

      </a>

      <a
        href="tel:7240999909"
        className="block hover:text-gold transition-colors"
      >
        72409 99909
      </a>

    </p>
  </div>
</div>

{/* Email */}
<div className="flex items-start gap-4">
  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white shadow border border-gray-100">
    <Mail className="text-gold" size={22} />
  </div>
  <div>
    <h4 className="font-semibold text-navy">Email</h4>
    <p className="text-gray-500 text-sm">
      
      <a
        href="mailto:info@gtbcollege.in"
        className="hover:text-gold transition-colors"
      >
        info@gtbcollege.in
      </a>

    </p>
  </div>
</div>
            </div>
          </div>

          {/* RIGHT: Map */}
          <div className="w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-lg border border-gray-200">
            <iframe
             src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59153.42326210775!2d82.08541197398583!3d22.084419566802218!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a280bc9d7863473%3A0x44703d75302d2755!2sGTB%20COLLEGE%20NEHRU%20NAGAR!5e0!3m2!1sen!2sin!4v1782991099523!5m2!1sen!2sin"
              width="100%"
              height="100%"
              loading="lazy"
              className="border-0"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>
      </section>
    </>
  );
}