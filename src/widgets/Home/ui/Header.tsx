const MENU_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  {
    label: "Services",
    href: "#services",
    children: [
      { label: "Matchday", href: "#services-matchday" },
      { label: "Membership", href: "#services-membership" },
      { label: "Hospitality", href: "#services-hospitality" },
    ],
  },
  { label: "Schedule", href: "#schedule" },
  {
    label: "Tickets",
    href: "#tickets",
    children: [
      { label: "Buy Tickets", href: "#tickets-buy" },
      { label: "Promos", href: "#tickets-promos" },
      { label: "Refund Policy", href: "#tickets-refund" },
    ],
  },
  { label: "Gallery", href: "#gallery" },
  { label: "News", href: "#news" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  return (
    <header className="w-full border-b border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-900 sm:px-6">
      <div className="flex w-full flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between md:flex-1 md:justify-start">
          <a
            className="inline-flex items-center gap-2 text-base font-semibold tracking-wide"
            href="/"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900/5 text-xs uppercase tracking-tight text-zinc-900">
              LOGO
            </span>
          </a>
        </div>

        <nav className="flex flex-row justify-center gap-3 text-xs uppercase tracking-wide text-zinc-600 md:flex-1 md:justify-center lg:gap-4">
          {MENU_ITEMS.map((item) => (
            <div key={item.label} className="group relative">
              <a
                href={item.href}
                className="relative rounded-md px-3 py-2 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
              >
                <span className="relative inline-block after:absolute after:left-1/2 after:-bottom-2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-orange-500 after:transition-all after:duration-300 group-hover:after:w-full">
                  {item.label}
                </span>
              </a>
              {item.children && item.children.length > 0 ? (
                <div className="invisible absolute left-0 top-full z-20 min-w-[180px] translate-y-2 rounded-md border border-zinc-200 bg-white p-2 text-left text-[13px] font-semibold normal-case text-zinc-800 shadow-md opacity-0 transition-all duration-150 group-hover:visible group-hover:translate-y-1 group-hover:opacity-100">
                  {item.children.map((child) => (
                    <a
                      key={child.label}
                      href={child.href}
                      className="block rounded-md px-3 py-2 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="flex items-center justify-center gap-2 md:flex-1 md:justify-end">
          <a
            href="#tickets"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100"
            aria-label="Tickets"
          >
            Tix
          </a>
          <a
            href="#cart"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-xs font-semibold text-zinc-800 transition-colors hover:bg-zinc-100"
            aria-label="Cart"
          >
            Cart
          </a>
          <a
            href="#login"
            className="inline-flex items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-zinc-800"
          >
            Login
          </a>
        </div>
      </div>
    </header>
  );
}
