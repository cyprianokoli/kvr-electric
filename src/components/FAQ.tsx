"use client";

import { MaterialIcon } from "@/components/MaterialIcon";
import { SectionHeader } from "@/components/SectionHeader";
import { FAQ_ITEMS } from "@/lib/constants";

export function FAQ() {
  return (
    <section id="faq" className="px-margin py-16 md:px-margin-md md:py-24">
      <div className="mx-auto max-w-container">
        <SectionHeader number="06" title="FAQ" />

        <div>
          {FAQ_ITEMS.map((item, index) => (
            <details
              key={item.question}
              className={`group border-t border-carbon py-6 ${
                index === FAQ_ITEMS.length - 1 ? "border-b" : ""
              }`}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
                <span className="pr-4 font-mono text-sm uppercase">
                  {item.question}
                </span>
                <MaterialIcon
                  name="expand_more"
                  className="shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-4 text-body-md text-on-surface-variant">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
