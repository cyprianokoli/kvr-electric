import { MaterialIcon } from "@/components/MaterialIcon";
import { SectionHeader } from "@/components/SectionHeader";
import { SERVICES } from "@/lib/constants";

export function Services() {
  return (
    <section id="services" className="px-margin py-16 md:px-margin-md md:py-24">
      <div className="mx-auto max-w-container">
        <SectionHeader number="01" title="Services" />

        <div>
          {SERVICES.map((service, index) => (
            <div
              key={service.num}
              className={`flex items-center justify-between border-t border-carbon py-6 transition-colors hover:bg-surface-container-low ${
                index === SERVICES.length - 1 ? "border-b" : ""
              }`}
            >
              <div className="flex items-center gap-4">
                <MaterialIcon name={service.icon} className="text-copper" />
                <span className="font-mono text-sm uppercase">
                  {service.num} — {service.label}
                </span>
              </div>
              <MaterialIcon
                name="arrow_forward"
                className="text-on-surface-variant"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
