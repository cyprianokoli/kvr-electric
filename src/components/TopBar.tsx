import { PHONE, PHONE_HREF, QUOTE_HREF } from "@/lib/constants";

export function TopBar() {
  return (
    <div className="flex items-center justify-between bg-carbon px-margin py-2 text-white md:px-margin-md">
      <a
        href={PHONE_HREF}
        className="font-mono text-[10px] uppercase tracking-tight transition-colors hover:text-secondary-container"
      >
        Call {PHONE}
      </a>
      <a
        href={QUOTE_HREF}
        className="font-mono text-[10px] font-bold uppercase tracking-tight text-secondary-container transition-opacity hover:opacity-80"
      >
        Get a Quote
      </a>
    </div>
  );
}
