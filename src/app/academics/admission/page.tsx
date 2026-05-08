import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Admission – GTB College, Bilaspur" };

const courses = [
  {
    title: "PGDCA",
    documents: [
      "10th Marksheet",
      "12th Marksheet",
      "TC/CC",
      "Migration (If required)",
      "Eligibility (If required)",
      "Enrollment (If required)",
      "1st Year Marksheet",
      "2nd Year Marksheet",
      "Final Year Marksheet",
      "Domicile",
      "Aadhaar",
      "Caste Certificate (If required)",
      "Income Proof (If required)",
      "Passport Size Photo (2)",
    ],
  },
  {
    title: "BCA",
    documents: [
      "10th Marksheet",
      "12th Marksheet",
      "TC/CC",
      "Migration (If required)",
      "Eligibility (If required)",
      "Enrollment (If required)",
      "Domicile",
      "Aadhaar",
      "Caste Certificate (If required)",
      "Income Proof (If required)",
      "Passport Size Photo (2)",
    ],
  },
  {
    title: "DCA",
    documents: [
      "10th Marksheet",
      "12th Marksheet",
      "TC/CC",
      "Migration (If required)",
      "Eligibility (If required)",
      "Enrollment (If required)",
      "Domicile",
      "Aadhaar",
      "Caste Certificate (If required)",
      "Income Proof (If required)",
      "Passport Size Photo (2)",
    ],
  },
];

export default function AdmissionPage() {
  return (
    <>
            {/* Header */}
            <section className="relative py-20 px-4 md:px-8 overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1920&q=80"
                alt="Library"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-[#091840]/87" />
              <div className="relative max-w-7xl mx-auto">
                <p className="text-[#c9a227] text-sm font-semibold uppercase tracking-widest mb-2">   Admissions</p>
                <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">   Admission Process</h1>
                <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">
            Begin your journey at GTB College. Check the required documents for each course and apply easily.
                </p>
              </div>
            </section>

      {/* Courses Section */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition"
            >
              <h2 className="text-2xl font-bold text-navy mb-6 text-center">
                {course.title}
              </h2>

              <ul className="space-y-3 mb-6">
                {course.documents.map((doc, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-gold font-bold">•</span>
                    <span className="text-gray-700 text-sm">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 px-4 md:px-8 bg-navy text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Need Help With Admission?
        </h2>
        <p className="text-cream/80 mb-6">
          Contact our admission team for guidance and support.
        </p>
        <Link
          href="/contact"
          className="px-8 py-3 bg-gold text-navy font-bold rounded-lg hover:bg-gold-light transition"
        >
          Contact Us
        </Link>
      </section>
    </>
  );
}