import Link from "next/link";
import Image from "next/image";
import ServiceCard from "./components/ServiceCard";
import {
  FadeInView,
  StaggerContainer,
  StaggerItem,
  AnimatedLine,
  BreathingBackground,
} from "./components/animations";
import { DURATION } from "./lib/animation-config";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <BreathingBackground
        className="section-padding"
        backgroundImage="/images/backgrounds/hero.jpg"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeInView duration={DURATION.slow} delay={0}>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-stone-800 mb-6">
              Feel better in your body.
            </h1>
          </FadeInView>
          <FadeInView duration={DURATION.normal} delay={0.3} direction="none">
            <p className="font-serif text-xl sm:text-2xl text-sage-700 mb-8 tracking-wider">
              MOVE. ALIGN. BE.
            </p>
          </FadeInView>
          <FadeInView duration={DURATION.normal} delay={0.5} direction="none">
            <p className="max-w-2xl mx-auto text-stone-600 text-lg leading-relaxed mb-10">
              Move with stability and fluidity. Find alignment in your structure.
              Be more comfortable and present in your body.
            </p>
          </FadeInView>
          <FadeInView duration={DURATION.normal} delay={0.7}>
            <Link
              href="/work-with-me"
              className="inline-block px-8 py-3 bg-sage-600 hover:bg-sage-700 text-white rounded-md text-lg font-medium transition-colors"
            >
              Book a Consultation or Session
            </Link>
          </FadeInView>
        </div>
      </BreathingBackground>

      {/* Quote Section */}
      <section className="bg-stone-800 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedLine className="w-24 mx-auto mb-8 opacity-60" delay={0} />
          <FadeInView duration={DURATION.slower} delay={0.2} direction="none">
            <blockquote className="font-serif text-xl sm:text-2xl text-stone-200 italic leading-relaxed">
              &ldquo;Between the head and feet of any given person is a billion
              miles of unexplored territory.&rdquo;
            </blockquote>
          </FadeInView>
          <FadeInView duration={DURATION.normal} delay={0.4} direction="none">
            <cite className="block mt-4 text-sage-400 not-italic">
              &mdash; Gabrielle Roth
            </cite>
          </FadeInView>
          <AnimatedLine className="w-24 mx-auto mt-8 opacity-60" delay={0.5} />
        </div>
      </section>

      {/* About Evelyn Section */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <FadeInView duration={DURATION.slow}>
              <div className="relative aspect-square max-w-md mx-auto">
                <Image
                  src="/images/portraits/evelyn-1.jpg"
                  alt="Evelyn Julia - Structural Integration Practitioner"
                  fill
                  className="object-cover rounded-lg shadow-lg"
                />
              </div>
            </FadeInView>
            <FadeInView duration={DURATION.slow} delay={0.2}>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-800 mb-6">
                About Evelyn
              </h2>
              <p className="text-stone-600 text-lg leading-relaxed mb-8">
                Evelyn is a Structural Integration Practitioner, therapeutic yoga
                teacher, and systems thinker who works with bodies of all shapes,
                sizes, abilities, ages, and variations. Her holistic approach
                combines deep anatomical knowledge with compassionate care.
              </p>
              <Link
                href="/about"
                className="text-sage-600 hover:text-sage-700 font-medium link-underline"
              >
                Learn more about Evelyn
              </Link>
            </FadeInView>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInView duration={DURATION.normal}>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-800 text-center mb-12">
              Services
            </h2>
          </FadeInView>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggerItem>
              <ServiceCard
                title="Release Lines of Tension"
                description="Address deep-seated patterns of tension in the fascia that limit movement and cause discomfort. Create lasting relief through systematic bodywork."
                image="/images/illustrations/release-tension.png"
              />
            </StaggerItem>
            <StaggerItem>
              <ServiceCard
                title="Stabilize Your Pelvis"
                description="Find balance and support from your foundation. Address pelvic alignment to improve posture, reduce pain, and enhance overall body organization."
                image="/images/illustrations/stabilize-pelvis.png"
              />
            </StaggerItem>
            <StaggerItem>
              <ServiceCard
                title="Find Freedom in Movement"
                description="Move with greater ease and fluidity. Release restrictions that hold you back and discover new possibilities in how your body can move."
                image="/images/illustrations/freedom-movement.png"
              />
            </StaggerItem>
          </StaggerContainer>
          <FadeInView className="text-center mt-10" delay={0.5}>
            <Link
              href="/the-series"
              className="text-sage-600 hover:text-sage-700 font-medium link-underline"
            >
              Learn more about the Structural Integration Series
            </Link>
          </FadeInView>
        </div>
      </section>

      {/* Fascia Education Section */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInView duration={DURATION.normal}>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-stone-800 text-center mb-6">
              Understanding Fascia
            </h2>
          </FadeInView>
          <FadeInView duration={DURATION.normal} delay={0.2}>
            <div className="flex justify-center mb-12">
              <Image
                src="/images/illustrations/fascia-web.png"
                alt="Fascia - the connective tissue web in your body"
                width={400}
                height={300}
                className="rounded-lg"
              />
            </div>
          </FadeInView>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StaggerItem>
              <div className="text-center">
                <div className="w-16 h-16 bg-warm-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-warm-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"
                    />
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-stone-800 mb-3">
                  What is Fascia?
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  Fascia is a connective tissue organ that wraps every structure
                  in your body&mdash;muscles, bones, nerves, and organs&mdash;creating
                  an interconnected web throughout your entire system.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="text-center">
                <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-sage-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                    />
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-stone-800 mb-3">
                  What Does It Do?
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  Healthy fascia provides structural stability while supporting
                  movement fluidity. It allows your body to move as an integrated
                  whole, transferring force and maintaining posture.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="text-center">
                <div className="w-16 h-16 bg-warm-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-warm-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-semibold text-stone-800 mb-3">
                  Why Move Fascia?
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  Poor posture, misalignment, and repetitive movements cause
                  fascia to become restricted and tense, leading to pain and
                  limited mobility. Releasing fascia restores freedom.
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-sage-700 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeInView duration={DURATION.slow}>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-6">
              Ready to feel better in your body?
            </h2>
          </FadeInView>
          <FadeInView duration={DURATION.normal} delay={0.2} direction="none">
            <p className="text-sage-100 text-lg mb-8">
              Schedule a free 15-minute consultation to discuss your needs and
              learn how Structural Integration can help you.
            </p>
          </FadeInView>
          <FadeInView duration={DURATION.normal} delay={0.4}>
            <Link
              href="/work-with-me"
              className="inline-block px-8 py-3 bg-white hover:bg-stone-100 text-sage-700 rounded-md text-lg font-medium transition-all duration-400 hover:scale-[1.02] hover:shadow-lg hover:shadow-sage-900/20"
            >
              Book a Consultation or Session
            </Link>
          </FadeInView>
        </div>
      </section>
    </>
  );
}
