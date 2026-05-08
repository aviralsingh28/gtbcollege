import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Scholarship – GTB College, Bilaspur" };

export default function ScholarshipPage() {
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
          <p className="text-[#c9a227] text-sm font-semibold uppercase tracking-widest mb-2">Scholarship We Offer</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Scholarship Information</h1>

        </div>
      </section>

{/* Content Section */}
<section className="py-16 px-4 md:px-8 bg-white">
  <div className="max-w-4xl mx-auto">
    <div className="bg-gray-50 rounded-lg p-8 md:p-12">
      


      <p className="text-gray-700 text-lg leading-relaxed mb-6">
        Scholarship is provided as per the norms of the Chhattisgarh Government.
        Eligible students can apply through the official scholarship portal.
      </p>

      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <p className="text-gray-800 font-semibold mb-3">
          Scholarship: <span className="font-normal">As Per C.G Govt. norms</span>
        </p>

        <p className="text-gray-800 font-semibold mb-3">
          Apply Here:
        </p>

        <a
          href="http://mpsc.mp.nic.in/cgpms/default.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold font-semibold underline hover:text-gold-light transition-colors"
        >
          Scholarship Portal (Click Here)
        </a>
      </div>

      <div className="flex flex-wrap gap-4">
        <Link
          href="/contact"
          className="px-6 py-3 bg-gold text-navy font-bold rounded-lg hover:bg-gold-light transition-colors"
        >
          Contact Us
        </Link>

        <Link
          href="/academics/courses-and-fee"
          className="px-6 py-3 border-2 border-navy text-navy font-semibold rounded-lg hover:bg-navy/5 transition-colors"
        >
          View Courses & Fee
        </Link>
      </div>

    </div>
  </div>
</section>
    </>
  );
}
