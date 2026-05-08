import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Monitor, GraduationCap, BookOpen, Clock, Users, ChevronRight, Award, FileText } from "lucide-react";

export const metadata: Metadata = { title: "Courses & Fee – GTB College, Bilaspur" };

const courses = [
  {
    code: "BCA",
    full: "Bachelor of Computer Application",
    type: "Undergraduate",
    duration: "3 Years (6 Semesters)",
    seats: 40,
    eligibility: "10+2 with Mathematics / 10+2 with any stream",
    affiliation: "Atal Bihari Vajpayee Vishwavidyalaya",
    icon: Monitor,
    color: "from-blue-600 to-blue-800",
    image: "/courses/bca.png",
    highlights: [
      "Fee(Per Year):  18500/-",
      "Web Technologies & Database Systems",
      "Software Engineering & Data Structures",
      "Project Work in final year",
    ],
    career: ["Software Developer", "Web Developer", "System Analyst", "IT Support Specialist"],
  },
  {
    code: "PGDCA",
    full: "Post Graduate Diploma in Computer Application",
    type: "Post Graduate Diploma",
    duration: "1 Year (2 Semesters)",
    seats: 40,
    eligibility: "Any Graduate (10+2+3)",
    affiliation: "Atal Bihari Vajpayee Vishwavidyalaya",
    icon: GraduationCap,
    color: "from-[#0f2557] to-[#1a3a7a]",
    image: "/courses/pgdca.png",
    highlights: [
      "Fee(Per Year):  19500/-",
      "Database Management & SQL",
      "Networking Fundamentals",
      "Office Automation & Programming",
    ],
    career: ["Computer Operator", "Data Entry Professional", "IT Administrator", "MIS Executive"],
  },
  {
    code: "DCA",
    full: "Diploma in Computer Applications",
    type: "Diploma",
    duration: "1 Year (2 Semesters)",
    seats: 25,
    eligibility: "10+2 or equivalent",
    affiliation: "Atal Bihari Vajpayee Vishwavidyalaya",
    icon: BookOpen,
    color: "from-[#c9a227] to-[#b8891e]",
    image: "/courses/dca.png",
    highlights: [
      "Fee(Per Year):  14500/-",
      "MS Office Suite (Word, Excel, PowerPoint)",
      "Internet & Email",
      "Basic Programming Concepts",
    ],
    career: ["Data Entry Operator", "Office Assistant", "Computer Instructor", "Freelancer"],
  },
];

export default function CoursesAndFeePage() {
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
          <p className="text-[#c9a227] text-sm font-semibold uppercase tracking-widest mb-2">Programs We Offer</p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">Courses & Fee</h1>
          <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">
            Job-oriented computer programs affiliated to Atal Bihari Vajpayee Vishwavidyalaya — designed to produce industry-ready graduates.
          </p>
        </div>
      </section>

      {/* Affiliation note */}
      <section className="bg-[#c9a227] py-3 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-4 text-[#0f2557] text-xs font-semibold">
          <div className="flex items-center gap-2"><Award size={14} />Affiliated: Atal Bihari Vajpayee Vishwavidyalaya</div>
          <div className="flex items-center gap-2"><FileText size={14} />College Code: 208</div>
          <div className="flex items-center gap-2"><Award size={14} />Recognised by Govt. of Chhattisgarh</div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[#c9a227] font-semibold text-sm uppercase tracking-widest">Our Programs</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f2557] mt-2">Available Courses</h2>
          </div>
          <div className="space-y-8">
            {courses.map((c, i) => {
              const Icon = c.icon;
              return (
                <div key={c.code} className={`grid md:grid-cols-2 gap-0 rounded-2xl overflow-hidden shadow-md border border-gray-100 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                  <div className={`relative w-full h-80 md:h-full ${i % 2 === 1 ? "md:order-last" : ""}`}>
                    <div className={`relative w-full h-80 md:h-full bg-white flex items-center justify-center ${i % 2 === 1 ? "md:order-last" : ""}`}>
  <Image
    src={c.image}
    alt={c.full}
    fill
    className="object-contain p-4"
  />
</div>
                    {/* <div className="absolute inset-0 flex flex-col justify-end p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                          <Icon size={22} className="text-white" />
                        </div>
                        <div>
                          <p className="text-white/80 text-xs font-semibold uppercase tracking-widest">{c.type}</p>
                          <h3 className="text-white font-extrabold text-2xl">{c.code}</h3>
                        </div>
                      </div>
                      <p className="text-white/90 font-semibold text-sm">{c.full}</p>
                    </div> */}
                  </div>

                  <div className="p-7 bg-white">
                    <div className="grid grid-cols-2 gap-3 mb-5">
                      {[
                        { label: "Duration", value: c.duration, icon: Clock },
                        { label: "Intake", value: `${c.seats} seats`, icon: Users },
                        { label: "Eligibility", value: c.eligibility, icon: Award },
                        { label: "Affiliated To", value: "ABVV", icon: FileText },
                      ].map(({ label, value, icon: I }) => (
                        <div key={label} className="p-3 bg-gray-50 rounded-xl">
                          <div className="flex items-center gap-1.5 mb-1">
                            <I size={12} className="text-[#c9a227]" />
                            <p className="text-gray-400 text-xs">{label}</p>
                          </div>
                          <p className="text-[#0f2557] text-sm font-semibold leading-tight">{value}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mb-4">
                      <p className="text-[#0f2557] font-bold text-sm mb-2">Course Highlights</p>
                      <ul className="space-y-1.5">
                        {c.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-gray-600 text-xs">
                            <ChevronRight size={12} className="text-[#c9a227] mt-0.5 flex-shrink-0" />
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-5">
                      <p className="text-[#0f2557] font-bold text-sm mb-2">Career Opportunities</p>
                      <div className="flex flex-wrap gap-2">
                        {c.career.map((r) => (
                          <span key={r} className="px-2.5 py-1 bg-[#0f2557]/10 text-[#0f2557] text-xs rounded-full font-medium">{r}</span>
                        ))}
                      </div>
                    </div>

                    <Link
                      href="/admissions"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0f2557] text-white text-sm font-semibold rounded-lg hover:bg-[#1a3a7a] transition-colors"
                    >
                      Apply for {c.code} <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Courses table */}
      <section className="py-10 px-4 md:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-extrabold text-[#0f2557] mb-6 text-center">Quick Comparison</h2>
          <div className="overflow-x-auto rounded-2xl shadow">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#0f2557] text-white">
                  {["Course", "Full Name", "Duration", "Intake", "Eligibility"].map((h) => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-bold uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {courses.map((c) => (
                  <tr key={c.code} className="hover:bg-gray-50">
                    <td className="px-5 py-3 font-bold text-[#c9a227] text-sm">{c.code}</td>
                    <td className="px-5 py-3 text-gray-700 text-sm">{c.full}</td>
                    <td className="px-5 py-3 text-gray-700 text-sm whitespace-nowrap">{c.duration.split("(")[0].trim()}</td>
                    <td className="px-5 py-3 text-gray-700 text-sm">{c.seats}</td>
                    <td className="px-5 py-3 text-gray-700 text-xs">{c.eligibility}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-4 md:px-8 bg-[#0f2557] text-center">
        <h2 className="text-2xl font-extrabold text-white mb-3">Ready to Enroll?</h2>
        <p className="text-gray-300 text-sm mb-6 max-w-lg mx-auto">Admissions are open. Contact us or visit the college to apply for your preferred course.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/admissions" className="px-7 py-3 bg-[#c9a227] text-[#0f2557] font-bold rounded-lg hover:bg-[#e8c44a] transition-colors">
            Apply Now
          </Link>
          <Link href="/about/introduction" className="px-7 py-3 border-2 border-white/30 hover:border-white text-white font-semibold rounded-lg transition-colors">
            About the College
          </Link>
        </div>
      </section>
    </>
  );
}
