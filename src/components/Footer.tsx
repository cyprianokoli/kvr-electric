export function Footer() {
  return (
    <footer className="border-t-2 border-secondary bg-tertiary px-margin py-12 text-on-tertiary md:px-margin-md">
      <div className="mx-auto max-w-container space-y-8 md:grid md:grid-cols-3 md:gap-gutter md:space-y-0">
        <div>
          <div className="mb-4 font-display text-headline-sm font-bold uppercase tracking-wider">
            KVR Electric
          </div>
          <p className="text-body-md opacity-60">
            High-precision electrical craftsmanship for Edmonton&apos;s finest
            homes.
          </p>
        </div>

        <div className="flex flex-col gap-2 font-mono text-xs uppercase opacity-60">
          <a className="transition-colors hover:text-secondary-container" href="#">
            Privacy Policy
          </a>
          <a className="transition-colors hover:text-secondary-container" href="#">
            Terms of Service
          </a>
          <span>License #321045</span>
        </div>

        <div className="border-t border-white/10 pt-8 text-body-md text-on-tertiary/40 md:border-t-0 md:pt-0 md:text-right">
          © {new Date().getFullYear()} KVR Electric Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
