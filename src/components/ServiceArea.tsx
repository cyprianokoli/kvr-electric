import Image from "next/image";
import { SectionHeader } from "@/components/SectionHeader";
import { MAP_IMAGE, SERVICE_AREAS } from "@/lib/constants";

export function ServiceArea() {
  return (
    <section className="border-b border-carbon px-margin py-16 md:px-margin-md md:py-24">
      <div className="mx-auto max-w-container">
        <SectionHeader number="04" title="Service Area" />
        <p className="mb-8 max-w-2xl text-body-md">
          Based in the heart of Edmonton, we provide full residential service to
          the entire capital region.
        </p>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {SERVICE_AREAS.map((area) => (
            <div key={area} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 bg-copper" aria-hidden />
              <span className="font-mono text-xs uppercase">{area}</span>
            </div>
          ))}
        </div>

        <div className="mt-12 border border-carbon grayscale">
          <div className="relative h-48 w-full bg-surface-container md:h-64">
            <Image
              src={MAP_IMAGE}
              alt="Map of Edmonton and surrounding service areas including St. Albert and Sherwood Park"
              fill
              className="object-cover opacity-50"
              sizes="(max-width: 768px) 100vw, 1280px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
