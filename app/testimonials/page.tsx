import { Metadata } from "next";
import Link from "next/link";
import TestimonialCard from "../components/TestimonialCard";

export const metadata: Metadata = {
  title: "Testimonials | Evelyn Julia Bodywork",
  description:
    "Read what clients say about their experience with Evelyn Julia's Structural Integration and bodywork sessions.",
};

const testimonials = [
  {
    quote:
      "After years of chronic back pain and trying everything from chiropractors to physical therapy, I finally found relief through Structural Integration with Evelyn. The systematic approach addressed patterns I didn't even know I had. I'm now pain-free and move with an ease I haven't felt in decades.",
    author: "Martha H.",
  },
  {
    quote:
      "Evelyn has a rare gift for reading the body. She noticed compensations in my posture that no one else had identified, and her work helped me understand why I'd been struggling with recurring injuries. The series was transformative.",
    author: "Andrea M.",
  },
  {
    quote:
      "I came to Evelyn with severe tension headaches and neck pain from years of desk work. By the end of the series, not only were my headaches gone, but I was standing taller and breathing more fully than I ever had.",
    author: "Elle S.",
  },
  {
    quote:
      "What sets Evelyn apart is her holistic understanding of the body. She doesn't just address symptoms—she helps you understand the underlying patterns. The education component of our sessions was just as valuable as the hands-on work.",
    author: "Anna F.",
  },
  {
    quote:
      "As a runner, I'd accepted that aches and pains were just part of the sport. Evelyn showed me that didn't have to be the case. Her work improved my gait, reduced my recovery time, and I'm now running faster and more efficiently than in my 20s.",
    author: "Cameron B.",
  },
  {
    quote:
      "I was skeptical at first—how could working on fascia really make a difference? After my first session with Evelyn, I was a believer. The changes were subtle but profound, and they've lasted.",
    author: "J.H.",
  },
  {
    quote:
      "Evelyn creates such a safe, supportive space for this deep work. She's attentive, skilled, and genuinely cares about her clients. I always leave feeling more at home in my body.",
    author: "K.S.",
  },
  {
    quote:
      "The Structural Integration series with Evelyn was one of the best investments I've ever made in my health. Ten sessions to fundamentally change how I inhabit my body? Worth every penny and every moment.",
    author: "Richard D.",
  },
  {
    quote:
      "I've been to many bodyworkers over the years, but no one has made as lasting an impact as Evelyn. Her work goes beyond just physical manipulation—she helps you understand your body in a whole new way.",
    author: "C.R.",
  },
  {
    quote:
      "After a car accident left me with chronic pain and anxiety about movement, Evelyn helped me rebuild trust in my body. Her gentle, systematic approach was exactly what I needed to heal.",
    author: "S.L.",
  },
  {
    quote:
      "Evelyn's background in yoga and Ayurveda brings a unique perspective to her Structural Integration work. She sees the whole person, not just the physical body, and that makes all the difference.",
    author: "J.G.",
  },
  {
    quote:
      "I've recommended Evelyn to everyone I know. Her skill, knowledge, and compassionate presence make her an exceptional practitioner. If you're on the fence about trying SI, just do it.",
    author: "Rachel W.",
  },
  {
    quote:
      "The changes I experienced through the series have stayed with me. Two years later, I'm still standing taller, moving more freely, and feeling more comfortable in my body than I did before.",
    author: "B.F.",
  },
  {
    quote:
      "Evelyn helped me understand that my hip pain wasn't really about my hip at all—it was about patterns throughout my entire body. That systems-level thinking is what makes SI so powerful.",
    author: "J.M.",
  },
  {
    quote:
      "As someone who carries a lot of stress in my body, Evelyn's work has been invaluable. She's helped me release tension I didn't even know I was holding and develop awareness of my patterns.",
    author: "A.S.",
  },
  {
    quote:
      "The combination of Evelyn's technical skill and her intuitive understanding of the body is remarkable. Every session feels perfectly tailored to what I need in that moment.",
    author: "B.L.",
  },
  {
    quote:
      "I completed the series with Evelyn six months ago and I'm still discovering new things about how my body moves and feels. The work keeps unfolding long after the sessions end.",
    author: "T.S.",
  },
];

export default function Testimonials() {
  return (
    <>
      {/* Hero Section */}
      <section
        className="section-padding relative"
        style={{
          backgroundImage: "url('/images/backgrounds/texture.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-sage-50/90" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-stone-800 mb-6">
            Client Testimonials
          </h1>
          <p className="text-stone-600 text-lg leading-relaxed">
            Hear from people who have experienced the transformative power of
            Structural Integration and bodywork.
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                quote={testimonial.quote}
                author={testimonial.author}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sage-700 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-semibold text-white mb-6">
            Ready to start your journey?
          </h2>
          <p className="text-sage-100 text-lg mb-8">
            Join the many clients who have transformed their relationship with
            their bodies.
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
