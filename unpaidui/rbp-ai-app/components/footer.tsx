const FOOTER_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Overview", href: "#overview" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Gallery", href: "#gallery" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#about" },
      { label: "Careers", href: "#careers" },
      { label: "Press", href: "#press" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Cookie Policy", href: "#cookies" },
    ],
  },
  {
    heading: "Social",
    links: [
      { label: "Instagram", href: "#instagram" },
      { label: "X", href: "#x" },
      { label: "LinkedIn", href: "#linkedin" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-border border-t">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8 sm:pt-20 lg:px-10">
        <div className="flex flex-col gap-14 lg:flex-row lg:justify-between">
          <div className="max-w-xs">
            <a href="#top" aria-label="Cortex home" className="focus-ring group inline-flex">
              <span className="border-border bg-background flex h-13 w-13 items-center justify-center rounded-full border transition-transform duration-500 group-hover:rotate-180">
                <svg viewBox="0 0 115 116" className="h-6 w-6" fill="none" aria-hidden="true">
                  <path
                    d="M65.5223 1.01564C63.0826 -0.204227 60.212 1.56988 60.212 4.29759C60.212 5.68743 60.9972 6.95799 62.2403 7.57954L90.608 21.7634C97.2414 25.0801 97.2414 34.5463 90.608 37.8631L65.1871 50.5735C62.138 52.0981 60.212 55.2144 60.212 58.6234V106.875C60.212 113.565 67.2528 117.917 73.2369 114.925L109.937 96.5744C112.987 95.0499 114.913 91.9335 114.913 88.5246V31.2731C114.913 27.8641 112.987 24.7478 109.937 23.2232L65.5223 1.01564Z"
                    className="fill-foreground"
                  />
                  <path
                    d="M0 84.6134C0 88.0223 1.92602 91.1387 4.97508 92.6632L49.3903 114.871C51.83 116.091 54.7006 114.317 54.7006 111.589C54.7006 110.199 53.9153 108.928 52.6722 108.307L24.3046 94.1231C17.6711 90.8064 17.6711 81.3401 24.3046 78.0234L49.7255 65.3129C52.7746 63.7884 54.7006 60.672 54.7006 57.2631V9.01161C54.7006 2.32117 47.6598 -2.03029 41.6757 0.961767L4.97508 19.3121C1.92602 20.8366 0 23.953 0 27.3619V84.6134Z"
                    className="fill-foreground"
                  />
                </svg>
              </span>
            </a>
            <p className="text-muted-foreground mt-6 text-sm leading-relaxed">
              Hyperreal photos and film, generated and reviewed on your phone.
            </p>
            <a
              href="#sign-up"
              className="focus-ring bg-foreground text-background mt-8 inline-flex h-11 items-center rounded-full px-6 text-sm font-medium whitespace-nowrap transition-opacity hover:opacity-85"
            >
              Get the app
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4 lg:gap-x-16">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="text-foreground text-sm font-medium tracking-tight">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="focus-ring text-muted-foreground hover:text-foreground text-sm transition-colors"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <p className="text-muted-foreground text-xs">
            © 2026 Cortex. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs">
            Every frame on this page was generated.
          </p>
        </div>

        <div aria-hidden="true" className="pointer-events-none overflow-hidden select-none">
          <p className="text-muted translate-y-[22%] text-center text-[clamp(90px,22vw,300px)] leading-[0.85] font-medium tracking-tighter">
            Cortex
          </p>
        </div>
      </div>
    </footer>
  );
}
