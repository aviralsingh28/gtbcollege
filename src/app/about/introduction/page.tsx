import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Introduction – GTB College, Bilaspur",
};

export default function IntroductionPage() {
  return (
    <>
      {/* Header */}
      <section className="relative py-20 px-4 md:px-8 overflow-hidden">
        <Image
          src="/college-photos/gtbcollege.png"
          alt="Library"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#091840]/87" />
        <div className="relative max-w-7xl mx-auto">
          <p className="text-[#c9a227] text-sm font-semibold uppercase tracking-widest mb-2">
            About Us
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Introduction
          </h1>
          <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">
            Learn about GTB College and our commitment to excellence
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 bg-[#091840]">
        <div className="max-w-7xl mx-auto">
          <div className="border border-white/10 rounded-xl p-8 md:p-12">

            <h2 className="text-3xl md:text-4xl font-serif text-white mb-10">
              About Our GTB College
            </h2>

            {/* SIDE BY SIDE LAYOUT */}
            <div className="grid md:grid-cols-2 gap-10 items-center">

              {/* TEXT */}
              <div className="space-y-6 text-gray-300 text-lg leading-relaxed">

                <p>
                  Chhattisgarh is a rapidly developing state of India, rich in natural resources such as iron ore, bauxite, coal, and energy production. It is also a major hub for industries like steel, cement, and rice production.
                </p>

                <p>
                  Since its formation in 2001, the state has seen steady growth, especially in technical and professional education. However, the number of institutions is still limited compared to the increasing number of students.
                </p>

                <p>
                  This gap has led to migration of students to other states for better opportunities. To address this challenge, <span className="text-white font-semibold">Bilaspur Model Education Society</span> established GTB College.
                </p>

                <p>
                  The college focuses on providing job-oriented technical and professional education while creating employment opportunities within the state.
                </p>

              </div>

              {/* IMAGE */}
              <div className="w-full">
                <div className="relative w-full h-[420px] md:h-[520px] rounded-lg overflow-hidden border border-white/10 shadow-lg">
                  <Image
                    src="/college-photos/collegephoto.png"
                    alt="GTB College"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

            </div>

            {/* PROMOTERS */}
            <div className="mt-16">
              <h3 className="text-2xl md:text-3xl font-serif text-white mb-6">
                Promoters & Leadership
              </h3>

              <div className="space-y-5 text-gray-300 text-lg leading-relaxed">

                <p><span className="text-white font-semibold">Dr. G.S. Arora</span> – President with 20+ years of experience in education.</p>

                <p><span className="text-white font-semibold">Shri A. S. Rajpal</span> – Vice-President with expertise in construction and rural education development.</p>

                <p><span className="text-white font-semibold">Shri Satvinder Singh Arora</span> – Secretary with experience in MNC marketing and education management.</p>

                <p><span className="text-white font-semibold">Smt. Rupinder Kaur Arora</span> – Treasurer and academic contributor.</p>

                <p><span className="text-white font-semibold">Shri G.S. Khanuja</span> – Entrepreneur and social worker.</p>

                <p><span className="text-white font-semibold">Shri Mandeep Singh Khanuja</span> – Banking professional and social contributor.</p>

                <p><span className="text-white font-semibold">Smt. D.K. Arora</span> – Social worker supporting education initiatives.</p>

              </div>
            </div>

          </div>
        </div>
      </section>
            {/* ── FAQs Section ─────────────────────────────────── */}
<section className="py-20 px-4 md:px-8 bg-white">
  <div className="max-w-4xl mx-auto text-center mb-12">
    <h2 className="text-4xl md:text-5xl font-serif text-navy mb-4">
      Frequently Asked Questions
    </h2>
    <p className="text-gray-600 text-lg">
      Find answers to common queries about our courses, admissions, and scholarships.
    </p>
  </div>

  <div className="max-w-4xl mx-auto space-y-6">

    {/* FAQ Item */}
    {[
      {
        q: "What courses are offered at GTB College?",
        a: "We offer BCA (Bachelor of Computer Applications), PGDCA (Post Graduate Diploma in Computer Applications), and DCA (Diploma in Computer Applications).",
      },
      {
        q: "What is the eligibility for BCA?",
        a: "Students who have completed 10+2 (any stream) from a recognized board are eligible to apply for BCA.",
      },
      {
        q: "Who can apply for PGDCA?",
        a: "Graduates from any recognized university can apply for PGDCA.",
      },
      {
        q: "Is there any scholarship available?",
        a: "Yes, scholarships are provided as per Chhattisgarh Government norms. Students can apply through the official scholarship portal.",
      },
      {
        q: "What is the admission process?",
        a: "Students can apply online through the admission portal or visit the college campus for offline admission assistance.",
      },
      {
        q: "What documents are required for admission?",
        a: "Basic documents include 10th & 12th marksheets, transfer certificate, Aadhaar card, passport-size photos, and other documents as applicable.",
      },
      {
        q: "Is placement assistance available?",
        a: "Yes, the college provides guidance and support for placements and career opportunities.",
      },
    ].map((faq, index) => (
      <details
        key={index}
        className="group border border-gray-200 rounded-lg p-6 bg-gray-50 transition-all duration-300"
      >
        <summary className="flex justify-between items-center cursor-pointer list-none">
          <span className="text-lg font-semibold text-navy text-left">
            {faq.q}
          </span>
          <span className="text-gold text-2xl transition-transform duration-300 group-open:rotate-45">
            +
          </span>
        </summary>
        <p className="mt-4 text-gray-600 text-left leading-relaxed">
          {faq.a}
        </p>
      </details>
    ))}

  </div>
</section>
    </>
  );
}