import { MaterialIcon } from "@/components/MaterialIcon";
import { SectionHeader } from "@/components/SectionHeader";
import { GOOGLE_REVIEWS_URL, REVIEWS } from "@/lib/constants";

export function Reviews() {
  return (
    <section
      id="reviews"
      className="bg-surface-container-low px-margin py-16 md:px-margin-md md:py-24"
    >
      <div className="mx-auto max-w-container">
        <SectionHeader number="05" title="Reviews" />

        <div className="mb-12 space-y-12 md:grid md:grid-cols-3 md:gap-gutter md:space-y-0">
          {REVIEWS.map((review) => (
            <div
              key={review.author}
              className="relative border-l-2 border-copper pl-6"
            >
              <MaterialIcon
                name="format_quote"
                className="absolute -left-3 -top-2 bg-surface-container-low px-1 text-copper"
              />
              <p className="mb-4 text-body-md italic">&ldquo;{review.quote}&rdquo;</p>
              <div className="font-mono text-xs font-bold uppercase">
                — {review.author}
              </div>
            </div>
          ))}
        </div>

        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full border border-carbon py-4 text-center font-mono text-sm font-bold uppercase transition-colors hover:bg-surface-container-high"
        >
          Read Our Google Reviews
        </a>
      </div>
    </section>
  );
}
