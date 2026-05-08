"use client";

import Image from "next/image";

export default function TermsConditionPage() {
  return (
    <>
      {/* ── Header ──────────────────────────────── */}
      <section className="relative py-20 px-4 md:px-8 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80"
          alt="Terms and Conditions Header"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#091840]/85" />

        <div className="relative max-w-7xl mx-auto">
          <p className="text-[#c9a227] text-sm font-semibold uppercase tracking-widest mb-2">
            Legal Information
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Terms & Conditions
          </h1>
          <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">
            Please read these terms and conditions carefully before using our website.
          </p>
        </div>
      </section>

      {/* ── Content ──────────────────────────────── */}
      <section className="bg-cream py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-xl shadow-sm border border-gray-200 space-y-8 text-gray-600 leading-relaxed">

          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">Introduction</h2>
            <p>
              Welcome to GTBcollege.in! By accessing this website, you agree to comply with and be bound by these terms and conditions.
              If you do not agree, please do not continue to use the website.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">Terminology</h2>
            <p>
              “You”, “Client”, and “User” refers to the person accessing this website.
              “We”, “Our”, and “Company” refers to GTB College. These terms apply to all agreements and usage of this website.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">Cookies</h2>
            <p>
              We use cookies to enhance user experience. By using our website, you consent to the use of cookies in accordance with our Privacy Policy.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">License</h2>
            <p>
              All intellectual property rights for material on GTBcollege.in are owned by GTB College.
              You may access content for personal use only, subject to restrictions outlined below.
            </p>
            <ul className="list-disc pl-6 mt-3 space-y-1">
              <li>Do not republish material</li>
              <li>Do not sell or rent content</li>
              <li>Do not reproduce or copy material</li>
              <li>Do not redistribute content</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">User Comments</h2>
            <p>
              Users may post comments on certain sections. GTB College does not review comments before publication and is not responsible for them.
            </p>
            <ul className="list-disc pl-6 mt-3 space-y-1">
              <li>Comments must not violate intellectual property rights</li>
              <li>No offensive or unlawful content allowed</li>
              <li>No spam or commercial promotions</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">Hyperlinking</h2>
            <p>
              Certain organizations may link to our website without prior approval, including government agencies and search engines.
              Other organizations may request permission via email.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">iFrames</h2>
            <p>
              You may not create frames around our website without written permission.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">Content Liability</h2>
            <p>
              We are not responsible for content appearing on external websites linking to us.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">Your Privacy</h2>
            <p>
              Please refer to our Privacy Policy for details on how we handle your data.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">Reservation of Rights</h2>
            <p>
              We reserve the right to request removal of links or update these terms at any time.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">Disclaimer</h2>
            <p>
              We do not guarantee accuracy or completeness of information on this website.
              We are not liable for any loss or damage arising from its use.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}