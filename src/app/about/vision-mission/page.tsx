import type { Metadata } from "next";
import { Target, Compass } from "lucide-react";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Vision & Mission – GTB College, Bilaspur",
};

export default function VisionMissionPage() {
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
                Vision & Mission
              </h1>
              <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">
                Our vision and mission for excellence in education
              </p>
            </div>
          </section>

    <section className="py-16 md:py-24 px-4 md:px-8 bg-[#091840]">
      <div className="max-w-7xl mx-auto space-y-20">

        {/* ================= VISION ================= */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

    <div className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center bg-[#0c1c44] rounded-xl border border-white/10 shadow-lg">
  <Image
    src="/vision&mission/vision.webp"
    alt="Vision"
    fill
    className="object-contain p-4"
  />
</div>

          {/* TEXT */}
          <div>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
              Our Vision
            </h2>

            <div className="space-y-5 text-gray-300 text-lg leading-relaxed">

              <p>
                To produce the best educators and teachers capable of meeting
                the technical, managerial, and educational challenges of modern
                society, contributing not just nationally but globally.
              </p>

              <p>
                To create a strong research and development environment and
                establish ourselves as a center of excellence in higher and
                teacher education.
              </p>

              <p>
                To become a world-class guidance and counseling hub for the
                education sector.
              </p>

            </div>
          </div>
        </div>

        {/* ================= MISSION ================= */}
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* TEXT */}
          <div className="order-2 md:order-1">
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-6">
              Our Mission
            </h2>

            <ul className="space-y-4 text-gray-300 text-lg leading-relaxed list-disc pl-5">

              <li>
                To achieve excellence in academic activities and develop
                high-quality, technology-driven students.
              </li>

              <li>
                To specialize and work in interdisciplinary front-line areas.
              </li>

              <li>
                To build a value system aligned with high scientific and societal needs using indigenous resources.
              </li>

              <li>
                To integrate emerging technologies with a futuristic outlook.
              </li>

              <li>
                To embrace extension and public service alongside education and research.
              </li>

              <li>
                To attain leadership stature with credibility and impact.
              </li>

              <li>
                To nurture creative software developers, educationists,
                innovative thinkers, and entrepreneurs.
              </li>

              <li>
                To provide balanced liberal and professional education fostering moral values, responsibility, and leadership qualities.
              </li>

            </ul>
          </div>

          {/* IMAGE */}
<div className="order-1 md:order-2 relative w-full h-[400px] md:h-[500px] flex items-center justify-center bg-[#0c1c44] rounded-xl border border-white/10 shadow-lg">
            <Image
              src="/vision&mission/mission.webp"
              alt="Mission"
              fill
              className="object-cover"
            />
          </div>

        </div>

      </div>
    </section>
    </>
  );
}
