"use client";

import Image from "next/image";

const facultyData = [
  {
    sno: 1,
    name: "Dr. G.P Dubey",
    designation: "Principal",
    qualification: "M.A (English), M.Phil, Ph.D, B.Ed",
    phd: "Ph.D",
    phone: "9425557629",
  },
  {
    sno: 2,
    name: "Mrs. Lipika Das Saluja",
    designation: "Asst. Professor",
    qualification: "MCA, M.Phil",
    phd: "-",
    phone: "9522843258",
  },
  {
    sno: 3,
    name: "Ms. J. R. Mudliar",
    designation: "Asst. Professor",
    qualification: "MCA",
    phd: "-",
    phone: "9303121347",
  },
  {
    sno: 4,
    name: "Ms. Vibha Tiwari",
    designation: "Asst. Professor",
    qualification: "MCA",
    phd: "-",
    phone: "7222958166",
  },
  {
    sno: 5,
    name: "S. Soni",
    designation: "Librarian",
    qualification: "B.Lib, M.Lib",
    phd: "-",
    phone: "9993332216",
  },
];

export default function FacultyPage() {
  return (
    <>
      {/* ── Header ──────────────────────────────── */}
      <section className="relative py-20 px-4 md:px-8 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1920&q=80"
          alt="Faculty Header"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[#091840]/85" />

        <div className="relative max-w-7xl mx-auto">
          <p className="text-[#c9a227] text-sm font-semibold uppercase tracking-widest mb-2">
            Meet Our Team
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Our Esteemed Faculty
          </h1>
          <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">
            Our faculty members are dedicated educators and industry experts committed to providing an exceptional learning experience.
          </p>
        </div>
      </section>

      {/* ── Faculty Table Section ──────────────────────────────── */}
      <section className="bg-cream py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="mb-10">
            <h2 className="text-3xl font-serif text-navy mb-3">
              Faculty Directory
            </h2>
            <div className="w-16 h-[2px] bg-gold"></div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm bg-white">
            <table className="w-full text-left border-collapse">
              
              {/* Head */}
              <thead className="bg-navy text-white text-sm uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">S.No</th>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Designation</th>
                  <th className="px-6 py-4">Qualification</th>
                  <th className="px-6 py-4">Ph.D / NET</th>
                  <th className="px-6 py-4">Contact</th>
                </tr>
              </thead>

              {/* Body */}
              <tbody className="text-gray-600 text-sm">
                {facultyData.map((faculty, index) => (
                  <tr
                    key={faculty.sno}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-4 font-medium text-navy">
                      {faculty.sno}
                    </td>

                    <td className="px-6 py-4 font-semibold text-navy">
                      {faculty.name}
                    </td>

                    <td className="px-6 py-4">
                      {faculty.designation}
                    </td>

                    <td className="px-6 py-4 leading-relaxed">
                      {faculty.qualification}
                    </td>

                    <td className="px-6 py-4">
                      {faculty.phd}
                    </td>

                    <td className="px-6 py-4">
                      <a
                        href={`tel:${faculty.phone}`}
                        className="text-gold font-medium hover:underline"
                      >
                        {faculty.phone}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </div>
      </section>
    </>
  );
}