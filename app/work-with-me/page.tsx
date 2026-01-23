import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Work With Me | Evelyn Julia Bodywork",
  description:
    "Book a consultation or session with Evelyn Julia. Structural Integration and bodywork in El Granada, near Half Moon Bay, California.",
};

export default function WorkWithMe() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-sage-50 to-stone-50 section-padding">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-stone-800 mb-6">
            Work With Me
          </h1>
          <p className="text-stone-600 text-lg leading-relaxed mb-8">
            I offer a free 15-minute consultation to discuss your needs and
            answer any questions about Structural Integration and bodywork.
          </p>
          <Image
            src="/images/illustrations/tagline-balance.png"
            alt="Find your balance. Move. Align. Be."
            width={500}
            height={100}
            className="mx-auto"
          />
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-6">
                Book a Consultation or Session
              </h2>
              <form className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-stone-700 mb-2"
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-stone-300 rounded-md focus:ring-2 focus:ring-sage-500 focus:border-sage-500 transition-colors"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-stone-700 mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-stone-300 rounded-md focus:ring-2 focus:ring-sage-500 focus:border-sage-500 transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-stone-700 mb-2"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-stone-300 rounded-md focus:ring-2 focus:ring-sage-500 focus:border-sage-500 transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      name="textPermission"
                      className="w-5 h-5 text-sage-600 border-stone-300 rounded focus:ring-sage-500"
                    />
                    <span className="text-sm text-stone-600">
                      I consent to receive text messages
                    </span>
                  </label>
                </div>

                <div>
                  <label
                    htmlFor="location"
                    className="block text-sm font-medium text-stone-700 mb-2"
                  >
                    Where are you located?
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    className="w-full px-4 py-3 border border-stone-300 rounded-md focus:ring-2 focus:ring-sage-500 focus:border-sage-500 transition-colors"
                    placeholder="City, State"
                  />
                </div>

                <div>
                  <label
                    htmlFor="referral"
                    className="block text-sm font-medium text-stone-700 mb-2"
                  >
                    How did you hear about me?
                  </label>
                  <select
                    id="referral"
                    name="referral"
                    className="w-full px-4 py-3 border border-stone-300 rounded-md focus:ring-2 focus:ring-sage-500 focus:border-sage-500 transition-colors"
                  >
                    <option value="">Please select...</option>
                    <option value="google">Google Search</option>
                    <option value="friend">Friend or Family</option>
                    <option value="healthcare">Healthcare Provider</option>
                    <option value="social">Social Media</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="comments"
                    className="block text-sm font-medium text-stone-700 mb-2"
                  >
                    What brings you here? Any questions or comments?
                  </label>
                  <textarea
                    id="comments"
                    name="comments"
                    rows={5}
                    className="w-full px-4 py-3 border border-stone-300 rounded-md focus:ring-2 focus:ring-sage-500 focus:border-sage-500 transition-colors resize-y"
                    placeholder="Tell me about your goals, concerns, or any questions you have..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-3 bg-sage-600 hover:bg-sage-700 text-white rounded-md text-lg font-medium transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Location Info */}
            <div>
              <div className="mb-8">
                <Image
                  src="/images/portraits/evelyn-1.jpg"
                  alt="Evelyn Julia - Structural Integration Practitioner"
                  width={400}
                  height={400}
                  className="rounded-lg shadow-lg mx-auto"
                />
              </div>

              <h2 className="font-serif text-2xl font-semibold text-stone-800 mb-6">
                Location & Details
              </h2>

              <div className="bg-stone-50 rounded-lg p-6 mb-8">
                <h3 className="font-semibold text-stone-800 mb-3">
                  Studio Location
                </h3>
                <p className="text-stone-600 mb-2">El Granada, California</p>
                <p className="text-stone-500 text-sm">
                  Close to Half Moon Bay, on the beautiful San Mateo Coast
                </p>
              </div>

              <div className="bg-sage-50 rounded-lg p-6 mb-8">
                <h3 className="font-semibold text-stone-800 mb-3">
                  In-Home Sessions
                </h3>
                <p className="text-stone-600">
                  Limited in-home sessions are available for clients who need
                  them. Please mention this in your message if you&apos;re
                  interested.
                </p>
              </div>

              <div className="bg-warm-50 rounded-lg p-6 mb-8">
                <h3 className="font-semibold text-stone-800 mb-3">
                  Free Consultation
                </h3>
                <p className="text-stone-600">
                  I offer a free 15-minute consultation to discuss your needs,
                  answer questions about Structural Integration, and help
                  determine if we&apos;re a good fit for working together.
                </p>
              </div>

              <div className="border-t border-stone-200 pt-8">
                <h3 className="font-serif text-xl font-semibold text-stone-800 mb-4">
                  What to Expect
                </h3>
                <ul className="space-y-3 text-stone-600">
                  <li className="flex items-start gap-3">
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
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>
                      Sessions typically last 75-90 minutes
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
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
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>
                      Wear comfortable, form-fitting clothing
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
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
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>
                      Each session begins with a postural assessment
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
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
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span>
                      Work is collaborative&mdash;your feedback guides the session
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
