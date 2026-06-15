import { Button } from "@/components/Button";
import { PHONE_HREF } from "@/lib/constants";

export function Guarantee() {
  return (
    <section className="relative overflow-hidden bg-teal-industrial px-margin py-16 text-white md:px-margin-md md:py-24">
      <div className="absolute left-0 top-0 h-px w-full bg-copper" />
      <div className="relative z-10 mx-auto flex max-w-container flex-col items-center text-center">
        <span className="mb-4 font-display text-headline-sm text-copper">03</span>
        <h2 className="mb-6 font-display text-headline-lg uppercase md:text-display-lg">
          Our Work Is Our Legacy
        </h2>
        <p className="mb-10 max-w-md text-body-md opacity-90">
          Every installation is backed by a 2-year warranty on labor and a
          lifetime commitment to your home&apos;s safety.
        </p>
        <Button href={PHONE_HREF} className="w-full max-w-sm">
          Book Your Service Call
        </Button>
      </div>
    </section>
  );
}
