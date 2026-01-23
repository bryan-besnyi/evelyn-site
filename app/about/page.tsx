import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Evelyn | Evelyn Julia Bodywork",
  description:
    "Learn about Evelyn Julia, a certified Hellerwork Structural Integration Practitioner, therapeutic yoga teacher, and systems thinker with over 2000 hours of training.",
};

const credentials = [
  {
    title: "Certified Hellerwork Structural Integration Practitioner",
    details: "1025-hour training program, Omaha, NE",
  },
  {
    title: "Licensed Massage Therapist",
    details: "Colorado",
  },
  {
    title: "Certified Massage Practitioner",
    details: "California",
  },
  {
    title: "500-hour Yoga Teacher Certification",
    details: "Mount Madonna Center",
  },
  {
    title: "300+ hour Viniyoga Certification",
    details: null,
  },
  {
    title: "500-hour Ayurvedic Health Counselor Certification",
    details: null,
  },
  {
    title: "200-hour Yoga Certification",
    details: "Heart of Yoga, Fiji",
  },
  {
    title: "100-hour Thai Massage Training",
    details: "Loi Kroh School, Thailand",
  },
];

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-sage-50 to-stone-50 section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="relative w-64 h-64 md:w-80 md:h-80 flex-shrink-0">
              <Image
                src="/images/portraits/evelyn-3.jpg"
                alt="Evelyn Julia - Structural Integration Practitioner"
                fill
                className="object-cover rounded-full shadow-lg"
                priority
              />
            </div>
            <div className="text-center md:text-left">
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-stone-800 mb-6">
                About Evelyn
              </h1>
              <p className="text-stone-600 text-lg leading-relaxed">
                Structural Integration Practitioner, therapeutic yoga teacher, and
                systems thinker dedicated to helping you feel better in your body.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 prose prose-stone prose-lg max-w-none">
              <h2 className="font-serif text-3xl font-semibold text-stone-800 mb-6">
                My Journey
              </h2>
              <p className="text-stone-600 leading-relaxed mb-6">
                I was first drawn to yoga as a teenager, sensing even then that
                there was a profound connection between the body and mind that
                Western culture often overlooks. This early curiosity led me to
                pursue a B.S. in Cognitive Science from UC Santa Cruz, where I
                studied the intricate relationships between perception, movement,
                and consciousness.
              </p>
              <p className="text-stone-600 leading-relaxed mb-6">
                It was during this time that I discovered Hellerwork Structural
                Integration, and everything clicked into place. Here was a modality
                that combined my interests in anatomy, movement, psychology, and
                systems thinking into a coherent approach to working with the human
                body.
              </p>
              <p className="text-stone-600 leading-relaxed mb-6">
                Since then, I&apos;ve dedicated myself to studying the body in all
                its complexity. I&apos;ve trained extensively in Structural
                Integration, yoga, Ayurveda, and Thai massage, accumulating over
                2,000 hours of education across multiple disciplines.
              </p>
              <p className="text-stone-600 leading-relaxed">
                Today, I work with bodies of all shapes, sizes, abilities, ages,
                and variations. My approach is grounded in the understanding that
                each body is unique, and that lasting change comes from working
                with the whole person&mdash;not just addressing symptoms, but
                understanding the patterns and stories held in the tissues.
              </p>
            </div>
            <div className="relative">
              <div className="sticky top-8">
                <Image
                  src="/images/portraits/evelyn-2.png"
                  alt="Evelyn Julia working with a client"
                  width={350}
                  height={450}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section-padding bg-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-stone-800 mb-8 text-center">
            My Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-serif text-2xl font-semibold text-sage-700">
                  Move
                </span>
              </div>
              <p className="text-stone-600 leading-relaxed">
                Movement is medicine. I help you discover new ways to move with
                stability and fluidity, unlocking patterns held in the body.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-warm-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-serif text-2xl font-semibold text-warm-700">
                  Align
                </span>
              </div>
              <p className="text-stone-600 leading-relaxed">
                Alignment isn&apos;t about perfection&mdash;it&apos;s about
                finding ease. We work together to discover your body&apos;s
                natural balance and organization.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="font-serif text-2xl font-semibold text-sage-700">
                  Be
                </span>
              </div>
              <p className="text-stone-600 leading-relaxed">
                The ultimate goal is presence&mdash;being more comfortable and
                aware in your body as you move through life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-stone-800 mb-8 text-center">
            Training & Credentials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {credentials.map((credential, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-stone-50 rounded-lg"
              >
                <svg
                  className="w-5 h-5 text-sage-600 mt-0.5 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div>
                  <p className="font-medium text-stone-800">
                    {credential.title}
                  </p>
                  {credential.details && (
                    <p className="text-stone-500 text-sm">{credential.details}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sage-700 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-semibold text-white mb-6">
            Let&apos;s work together
          </h2>
          <p className="text-sage-100 text-lg mb-8">
            I&apos;d love to hear about your goals and discuss how Structural
            Integration might help you.
          </p>
          <Link
            href="/work-with-me"
            className="inline-block px-8 py-3 bg-white hover:bg-stone-100 text-sage-700 rounded-md text-lg font-medium transition-colors"
          >
            Book a Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
