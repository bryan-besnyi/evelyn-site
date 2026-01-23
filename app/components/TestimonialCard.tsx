interface TestimonialCardProps {
  quote: string;
  author: string;
}

export default function TestimonialCard({
  quote,
  author,
}: TestimonialCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-stone-200 p-6">
      <svg
        className="w-8 h-8 text-sage-300 mb-4"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
      </svg>
      <blockquote className="text-stone-700 leading-relaxed mb-4 italic">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <cite className="text-sage-700 font-medium not-italic">
        &mdash; {author}
      </cite>
    </div>
  );
}
