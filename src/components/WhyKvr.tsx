import { SectionHeader } from "@/components/SectionHeader";
import { WHY_KVR } from "@/lib/constants";

export function WhyKvr() {
  return (
    <section id="why-kvr" className="bg-carbon px-margin py-16 text-white md:px-margin-md md:py-24">
      <div className="mx-auto max-w-container">
        <SectionHeader
          number="02"
          title="Why KVR"
          titleClassName="text-white"
        />

        <div className="space-y-12 md:grid md:grid-cols-3 md:gap-gutter md:space-y-0">
          {WHY_KVR.map((item, index) => (
            <div
              key={item.title}
              className={index > 0 ? "border-t border-white/20 pt-12 md:border-t-0 md:pt-0 md:border-l md:border-white/20 md:pl-gutter" : ""}
            >
              <h3 className="mb-2 font-display text-headline-sm uppercase text-copper">
                {item.title}
              </h3>
              <p className="font-mono text-xs uppercase leading-relaxed opacity-70">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
