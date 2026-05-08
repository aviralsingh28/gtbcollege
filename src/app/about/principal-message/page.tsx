import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Principal Message – GTB College, Bilaspur",
};

export default function PrincipalMessagePage() {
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
                      Principal Message
                    </h1>
                    <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">
                     Message from our Principal
                    </p>
                  </div>
                </section>

{/* Content Section */}
<section className="py-16 md:py-24 px-4 md:px-8">
  <div className="max-w-4xl mx-auto">
    <div className="bg-cream/5 border border-gold/20 rounded-xl p-8 md:p-12">

      <div className="space-y-6 text-black/80 font-sans text-lg leading-relaxed">

        <p>
          In the historic and culturally rich land of Chhattisgarh, which stands as a witness to India’s glorious past, 
          GTB College was established in 2007 by the Bilaspur Model Education Society, Bilaspur, with a vision to 
          contribute meaningfully to the field of education.
        </p>

        <p>
          The core objective of the institution is not only to impart education but also to nurture true knowledge and wisdom. 
          We strive to elevate the thinking and perspective of our students, enabling them to grow intellectually and 
          professionally.
        </p>

        <p>
          With this vision, it was resolved to include only job-oriented and professional courses in the college curriculum, 
          ensuring that students are well-prepared to face real-life challenges and perform effectively in their careers.
        </p>

        <p>
          We firmly believe that with the continued support of the enlightened citizens of Chhattisgarh, we will achieve our 
          goals and contribute significantly to the expansion of quality education in the region.
        </p>

        <div className="pt-4 border-t border-black/10">
          <p className="text-black font-semibold text-xl">
            Dr. G. P. Dubey
          </p>
          <p>Principal</p>
          <p>GTB College</p>
          <p>Bilaspur (C.G.)</p>
        </div>

      </div>
    </div>
  </div>
</section>
    </>
  );
}
