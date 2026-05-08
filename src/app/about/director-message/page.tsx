import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Director Message – GTB College, Bilaspur",
};

export default function DirectorMessagePage() {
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
                      Director Message
                    </h1>
                    <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">
                     Message from our Director
                    </p>
                  </div>
                </section>

{/* Content Section */}
<section className="py-16 md:py-24 px-4 md:px-8">
  <div className="max-w-4xl mx-auto">
    <div className="bg-cream/5 border border-gold/20 rounded-xl p-8 md:p-12">

      <div className="space-y-6 text-cream/80 font-sans text-lg leading-relaxed">

        <p className="text-black font-medium">Dear Students,</p>

        <p className="italic text-gold/80">
          "What is it that knowledge cannot accomplish? Like a wish-fulfilling tree, education has the power to fulfill all aspirations."
        </p>

        <p className="text-black">
          Human beings are the finest creation of God, blessed with the unique ability to think and act with consciousness. This is what makes us superior to other living beings. How we utilize this power, however, depends entirely on us.
        </p>

        <p className="text-black">
          Greatness is not achieved by birth, but through continuous good actions, dedication, and persistent efforts. Those who make the best use of their time can achieve their goals with ease, while those who fail to do so fall far behind.
        </p>

        <p className="text-black">
          Time is invaluable, and we must always remember its importance. Punctuality builds discipline, and discipline cultivates patience. A disciplined individual avoids disorder and unnecessary haste in life.
        </p>

        <p className="text-black">
          Failure is the key to success. Some people consider failure a mistake, but in reality, failure is not a crime — lowering your goals is. One must always aim high and continue striving forward.
        </p>

        <p className="text-black">
          You should take pride in your family, your teachers, your institution, and your nation.
        </p>

        <p className="text-black">
          I assure you that GTB College is fully committed to maintaining high standards of education and continuous development. I sincerely express my gratitude to the parents, students, and the entire college family whose support helps us overcome challenges and move steadily toward our goals.
        </p>

        <p className="mt-6">With best wishes,</p>

        <div className="pt-4 border-t border-white/10">
          <p className="text-black font-semibold text-xl">
            Dr. G. S. Arora
          </p>
          <p className="text-black">Chairman, Governing Body</p>
         <p className="text-black">GTB College</p>
          <p className="text-black">Bilaspur (C.G.)</p>
        </div>

      </div>
    </div>
  </div>
</section>
    </>
  );
}
