import Image from "next/image";
import { Button } from "@/components/Button";
import { HERO_IMAGE, PHONE, PHONE_HREF, QUOTE_HREF } from "@/lib/constants";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-container md:grid md:grid-cols-12 md:items-center md:gap-gutter">
        <div className="relative z-10 px-margin pb-12 pt-12 md:col-span-5 md:px-margin-md md:py-20">
          <span className="mb-4 block font-mono text-xs uppercase tracking-widest text-copper">
            Family-owned in Edmonton since 1979
          </span>
          <h1 className="mb-6 max-w-[90%] font-display text-headline-lg uppercase md:max-w-none md:text-display-lg">
            Edmonton&apos;s Trusted Residential Electricians
          </h1>
          <p className="mb-8 max-w-[90%] text-body-md text-on-surface-variant md:max-w-none">
            From a single flickering light to a full panel upgrade, KVR Electric
            has safely wired more than 15,000 Edmonton homes. No job is too
            small. No home is too big.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href={QUOTE_HREF} className="w-full sm:w-auto">
              Request a Free Quote
            </Button>
            <Button
              variant="secondary"
              href={PHONE_HREF}
              className="w-full sm:w-auto"
            >
              Call {PHONE}
            </Button>
          </div>
        </div>

        <div className="relative mt-12 md:col-span-7 md:mt-0 md:-mr-margin-md">
          <div className="absolute left-0 top-0 h-px w-full bg-copper" />
          <div className="relative aspect-[4/3] w-full border-l border-carbon">
            <Image
              src={HERO_IMAGE}
              alt="Professional electrician working on a residential electrical panel in an Edmonton home"
              fill
              priority
              className="object-cover grayscale brightness-90"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
