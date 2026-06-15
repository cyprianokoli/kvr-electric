import { Button } from "@/components/Button";
import { PHONE, PHONE_HREF, QUOTE_HREF } from "@/lib/constants";

export function FinalCta() {
  return (
    <section
      id="contact"
      className="bg-carbon px-margin py-16 text-white md:px-margin-md md:py-24"
    >
      <div className="mx-auto max-w-container text-center">
        <h2 className="mb-4 font-display text-headline-lg uppercase md:text-display-lg">
          Need an Electrician You Can Trust?
        </h2>
        <p className="mb-10 text-body-md opacity-70">
          Serving Edmonton families for three generations.
        </p>
        <div className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
          <Button href={QUOTE_HREF} className="w-full sm:w-auto">
            Get a Free Quote
          </Button>
          <Button
            variant="secondary-light"
            href={PHONE_HREF}
            className="w-full sm:w-auto"
          >
            Call {PHONE}
          </Button>
        </div>
      </div>
    </section>
  );
}
