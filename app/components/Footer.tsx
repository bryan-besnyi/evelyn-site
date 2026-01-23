import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone-800 text-stone-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/branding/symbol.jpg"
                alt=""
                width={40}
                height={40}
                className="rounded-full opacity-80"
              />
              <h3 className="font-serif text-2xl font-semibold text-white">
                Evelyn Julia
              </h3>
            </div>
            <p className="text-stone-400 leading-relaxed">
              Structural Integration Practitioner helping you feel better in
              your body.
            </p>
            <p className="mt-4 text-sage-400 font-serif text-lg italic">
              Move. Align. Be.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-medium mb-4">Navigation</h4>
            <nav className="flex flex-col space-y-2">
              <Link
                href="/"
                className="text-stone-400 hover:text-white transition-colors"
              >
                Home
              </Link>
              <Link
                href="/work-with-me"
                className="text-stone-400 hover:text-white transition-colors"
              >
                Work With Me
              </Link>
              <Link
                href="/the-series"
                className="text-stone-400 hover:text-white transition-colors"
              >
                The Series
              </Link>
              <Link
                href="/about"
                className="text-stone-400 hover:text-white transition-colors"
              >
                About
              </Link>
              <Link
                href="/testimonials"
                className="text-stone-400 hover:text-white transition-colors"
              >
                Testimonials
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-medium mb-4">Location</h4>
            <p className="text-stone-400">El Granada, California</p>
            <p className="text-stone-400">Near Half Moon Bay</p>
            <Link
              href="/work-with-me"
              className="inline-block mt-4 px-6 py-2 bg-sage-600 hover:bg-sage-700 text-white rounded-md transition-colors"
            >
              Book a Session
            </Link>
          </div>
        </div>

        <div className="border-t border-stone-700 mt-8 pt-8 text-center text-stone-500 text-sm">
          <p>&copy; {currentYear} Evelyn Julia Bodywork. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
