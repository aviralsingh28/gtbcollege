"use client";

import Image from "next/image";

export default function PrivacyPolicyPage() {
  return (
    <>
      {/* ── Header ──────────────────────────────── */}
      <section className="relative py-20 px-4 md:px-8 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80"
          alt="Privacy Policy Header"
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
            Privacy Policy
          </h1>
          <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">
            Your privacy is important to us. This policy explains how we handle your personal information.
          </p>
        </div>
      </section>

      {/* ── Content ──────────────────────────────── */}
      <section className="bg-cream py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-xl shadow-sm border border-gray-200 space-y-8 text-gray-600 leading-relaxed">

          {/* Intro */}
          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">
              Introduction
            </h2>
            <p>
              At GTBcollege.in, accessible from GTBcollege.in, one of our main priorities is the privacy of our visitors. 
              This Privacy Policy document contains types of information that is collected and recorded by GTBcollege.in 
              and how we use it.
            </p>
            <p className="mt-3">
              If you have additional questions or require more information, feel free to contact us.
            </p>
          </div>

          {/* Log Files */}
          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">
              Log Files
            </h2>
            <p>
              GTBcollege.in follows a standard procedure of using log files. These files log visitors when they visit websites. 
              The information collected includes IP addresses, browser type, ISP, date and time stamp, referring/exit pages, 
              and number of clicks. This data is not linked to any personally identifiable information.
            </p>
          </div>

          {/* Cookies & Ads */}
          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">
              Cookies & Advertising
            </h2>
            <p>
              Third-party ad servers or networks may use cookies, JavaScript, or Web Beacons in their advertisements. 
              These technologies automatically receive your IP address and are used to measure advertising effectiveness 
              and personalize content.
            </p>
            <p className="mt-3">
              GTBcollege.in has no control over these cookies used by third-party advertisers.
            </p>
          </div>

          {/* Third Party Policies */}
          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">
              Third-Party Privacy Policies
            </h2>
            <p>
              Our Privacy Policy does not apply to other advertisers or websites. We recommend reviewing the respective 
              Privacy Policies of third-party services for more detailed information.
            </p>
            <p className="mt-3">
              You can disable cookies through your browser settings.
            </p>
          </div>

          {/* Children */}
          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">
              Children's Information
            </h2>
            <p>
              Protecting children online is important. GTBcollege.in does not knowingly collect any Personal Identifiable 
              Information from children under the age of 13.
            </p>
            <p className="mt-3">
              If you believe your child has provided such information, please contact us and we will remove it promptly.
            </p>
          </div>

          {/* Online Policy */}
          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">
              Online Privacy Policy Only
            </h2>
            <p>
              This Privacy Policy applies only to our online activities and is valid for visitors to our website. 
              It does not apply to information collected offline or via other channels.
            </p>
          </div>

          {/* Consent */}
          <div>
            <h2 className="text-2xl font-serif text-navy mb-3">
              Consent
            </h2>
            <p>
              By using our website, you hereby consent to our Privacy Policy and agree to its Terms and Conditions.
            </p>
          </div>

        </div>
      </section>
    </>
  );
}