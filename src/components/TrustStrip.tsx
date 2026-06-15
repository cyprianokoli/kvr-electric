import { cn } from "@/lib/utils";

const TRUST_ITEMS = [
  "45+ Years in Edmonton",
  "15,000+ Homes Wired",
  "Family-owned & Operated",
  "Satisfaction Guaranteed",
];

export function TrustStrip() {
  return (
    <section className="border-t border-carbon">
      <div className="mx-auto grid max-w-container grid-cols-2 md:grid-cols-4">
        {TRUST_ITEMS.map((item, index) => (
          <div
            key={item}
            className={cn(
              "border-b border-carbon p-4 text-center md:border-b-0",
              index % 2 === 0 && "border-r border-carbon",
              index < TRUST_ITEMS.length - 1 && "md:border-r md:border-carbon"
            )}
          >
            <div className="font-mono text-[11px] uppercase tracking-tighter">
              {item}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
