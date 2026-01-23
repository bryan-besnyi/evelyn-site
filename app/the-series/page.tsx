import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "The Structural Integration Series | Evelyn Julia Bodywork",
  description:
    "Learn about the 11-session Structural Integration series. A systematic approach to transform your body's alignment, balance, and movement.",
};

const sessions = {
  superficial: [
    {
      number: 1,
      title: "Opening the Breath",
      focus: "Respiration muscles, neck, arms, rib cage, diaphragm, hips",
      description:
        "The first session focuses on freeing the breath and creating space in the upper body. We work with the muscles of respiration, releasing restrictions in the ribcage, diaphragm, and shoulders to allow fuller, easier breathing.",
    },
    {
      number: 2,
      title: "Foundation",
      focus: "Feet, ankles, lower legs, knees",
      description:
        "Building a stable foundation from the ground up. This session addresses the feet, ankles, and lower legs to improve how you stand and walk, creating better support for the entire body.",
    },
    {
      number: 3,
      title: "Lateral Line",
      focus: "Lateral body line (shoulders, arms, rib cage, hips)",
      description:
        "Working with the sides of the body to create length and balance between front and back. This session integrates the work from the first two sessions and begins to establish a sense of front-to-back balance.",
    },
  ],
  deep: [
    {
      number: 4,
      title: "Inner Line",
      focus: "Pelvic floor and inner leg line",
      description:
        "The first of the deep sessions addresses the inner leg and pelvic floor. This work creates support from below and begins to establish the body's relationship with its core.",
    },
    {
      number: 5,
      title: "Front Body",
      focus: "Psoas and front body",
      description:
        "Working with the deep front line, including the psoas muscle. This session addresses the relationship between the pelvis and the spine, often creating significant changes in posture and movement.",
    },
    {
      number: 6,
      title: "Back Line",
      focus: "Back line (legs, hips, lower back, spine)",
      description:
        "Addressing the entire back of the body from heels to head. This session works to lengthen and organize the back line, complementing the work done on the front body.",
    },
    {
      number: 7,
      title: "Head & Neck",
      focus: "Head, neck, face",
      description:
        "The final deep session focuses on the head, neck, and face. This delicate work addresses how the head sits on the spine and can have profound effects on overall posture and well-being.",
    },
  ],
  integrative: [
    {
      number: 8,
      title: "Lower Body Integration",
      focus: "Lower body integration",
      description:
        "The integration sessions weave together all the previous work. Session 8 focuses on integrating the lower body, ensuring all the changes work together harmoniously.",
    },
    {
      number: 9,
      title: "Upper Body Integration",
      focus: "Upper body integration",
      description:
        "Continuing the integration process with focus on the upper body. This session helps establish new movement patterns and ensures lasting change.",
    },
    {
      number: 10,
      title: "Full Body Integration",
      focus: "Full body integration",
      description:
        "The culmination of the series. This session integrates all the work done throughout the series, establishing a new baseline for your body's organization and movement.",
    },
    {
      number: 11,
      title: "Closure",
      focus: "Process closure",
      description:
        "A closing session to complete the series. This session addresses any remaining areas that need attention and helps you understand how to maintain and build on the changes you've experienced.",
    },
  ],
};

export default function TheSeries() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-sage-50 to-stone-50 section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-stone-800 mb-6">
            The Structural Integration Series
          </h1>
          <p className="text-stone-600 text-lg leading-relaxed mb-4">
            A systematic, 10-13 session approach that addresses all of your
            body&apos;s structures to help you find alignment, balance,
            stability, fluidity, and awareness.
          </p>
          <p className="text-sage-700 font-medium mb-8">
            Typically completed weekly or bi-weekly over 3-6 months
          </p>
          <div className="flex justify-center">
            <Image
              src="/images/diagrams/si-quote.png"
              alt="Structural Integration quote"
              width={500}
              height={200}
              className="rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-stone-800 mb-6 text-center">
            How the Series Works
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
            <div className="prose prose-stone max-w-none">
              <p className="text-stone-600 text-lg leading-relaxed mb-6">
                The Structural Integration series is organized into three phases:
                the superficial sessions (1-3), the deep sessions (4-7), and the
                integrative sessions (8-11). Each session builds on the previous
                ones, systematically addressing different layers and systems of
                your body.
              </p>
              <p className="text-stone-600 text-lg leading-relaxed">
                This methodical approach allows for lasting change by addressing
                not just symptoms, but the underlying structural patterns that
                contribute to pain, tension, and limited mobility.
              </p>
            </div>
            <div className="flex justify-center">
              <Image
                src="/images/diagrams/car-alignment.png"
                alt="Body alignment analogy - like a car, your body needs proper alignment"
                width={400}
                height={300}
                className="rounded-lg shadow-md"
              />
            </div>
          </div>

          {/* Body Structure Diagrams */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <Image
                src="/images/diagrams/body-structure.png"
                alt="Human body structural diagram"
                width={300}
                height={400}
                className="mx-auto rounded-lg shadow-sm"
              />
            </div>
            <div className="text-center">
              <Image
                src="/images/diagrams/fascial-planes.png"
                alt="Fascial planes visualization"
                width={300}
                height={400}
                className="mx-auto rounded-lg shadow-sm"
              />
            </div>
            <div className="text-center">
              <Image
                src="/images/diagrams/body-layers.png"
                alt="Body layers and cross-section anatomy"
                width={300}
                height={400}
                className="mx-auto rounded-lg shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Superficial Sessions */}
      <section className="section-padding bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-sage-100 text-sage-700 rounded-full text-sm font-medium mb-4">
              Sessions 1-3
            </span>
            <h2 className="font-serif text-3xl font-semibold text-stone-800">
              Superficial Sessions
            </h2>
            <p className="text-stone-600 mt-2">
              Opening and preparing the outer layers of the body
            </p>
          </div>
          <div className="grid gap-6">
            {sessions.superficial.map((session) => (
              <div
                key={session.number}
                className="bg-white rounded-lg shadow-sm border border-stone-200 p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sage-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-serif text-xl font-semibold text-sage-700">
                      {session.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-stone-800 mb-1">
                      {session.title}
                    </h3>
                    <p className="text-sage-600 text-sm font-medium mb-3">
                      Focus: {session.focus}
                    </p>
                    <p className="text-stone-600 leading-relaxed">
                      {session.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Sessions */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-warm-100 text-warm-700 rounded-full text-sm font-medium mb-4">
              Sessions 4-7
            </span>
            <h2 className="font-serif text-3xl font-semibold text-stone-800">
              Deep Sessions
            </h2>
            <p className="text-stone-600 mt-2">
              Addressing the core structures of the body
            </p>
          </div>
          <div className="grid gap-6">
            {sessions.deep.map((session) => (
              <div
                key={session.number}
                className="bg-stone-50 rounded-lg shadow-sm border border-stone-200 p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-warm-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-serif text-xl font-semibold text-warm-700">
                      {session.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-stone-800 mb-1">
                      {session.title}
                    </h3>
                    <p className="text-warm-600 text-sm font-medium mb-3">
                      Focus: {session.focus}
                    </p>
                    <p className="text-stone-600 leading-relaxed">
                      {session.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrative Sessions */}
      <section className="section-padding bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1 bg-sage-100 text-sage-700 rounded-full text-sm font-medium mb-4">
              Sessions 8-11
            </span>
            <h2 className="font-serif text-3xl font-semibold text-stone-800">
              Integrative Sessions
            </h2>
            <p className="text-stone-600 mt-2">
              Weaving together all the changes for lasting transformation
            </p>
          </div>
          <div className="grid gap-6">
            {sessions.integrative.map((session) => (
              <div
                key={session.number}
                className="bg-white rounded-lg shadow-sm border border-stone-200 p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-sage-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-serif text-xl font-semibold text-sage-700">
                      {session.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-stone-800 mb-1">
                      {session.title}
                    </h3>
                    <p className="text-sage-600 text-sm font-medium mb-3">
                      Focus: {session.focus}
                    </p>
                    <p className="text-stone-600 leading-relaxed">
                      {session.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sessions Overview and Wellbeing */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-semibold text-stone-800 mb-12 text-center">
            The Holistic Approach
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-12">
            <div className="text-center">
              <Image
                src="/images/diagrams/triangle-wellbeing.png"
                alt="Dr. Dan Siegel's Triangle of Wellbeing"
                width={400}
                height={400}
                className="mx-auto rounded-lg shadow-md"
              />
              <p className="text-stone-600 mt-4 text-sm">
                The Triangle of Wellbeing: Mind, Brain, and Relationships
              </p>
            </div>
            <div className="text-center">
              <Image
                src="/images/diagrams/sessions-overview.png"
                alt="Overview of the 11-session Structural Integration series"
                width={400}
                height={500}
                className="mx-auto rounded-lg shadow-md"
              />
              <p className="text-stone-600 mt-4 text-sm">
                The 11-session series progression
              </p>
            </div>
          </div>

          {/* Hellerwork Certification */}
          <div className="text-center pt-8 border-t border-stone-200">
            <p className="text-stone-600 mb-4">Certified Hellerwork Structural Integration Practitioner</p>
            <Image
              src="/images/diagrams/hellerwork-logo.gif"
              alt="Hellerwork Structural Integration certification"
              width={150}
              height={100}
              className="mx-auto"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sage-700 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-semibold text-white mb-6">
            Ready to begin your transformation?
          </h2>
          <p className="text-sage-100 text-lg mb-8">
            Schedule a free consultation to learn more about the series and
            whether it&apos;s right for you.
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
