type NavItem = {
  label: string
  href: string
}

export default function NavbarMobile({
  isOpen,
  navItems,
  setClose,
}: {
  isOpen: boolean
  navItems: NavItem[]
  setClose: VoidFunction
}) {
  return (
    <nav
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-100 transition-opacity duration-300 ease-out lg:hidden ${
        isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <button
        aria-label="Close menu"
        className="absolute inset-0 bg-black/30"
        onClick={setClose}
        type="button"
      />

      <div
        className={`absolute top-0 right-0 flex h-full w-[84%] max-w-sm flex-col border-l border-black bg-background p-6 shadow-2xl transition-transform duration-500 ease-out sm:w-105 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-black pb-4">
          <h5 className="text-lg font-semibold lowercase tracking-[0.08em]">
            war.
          </h5>
          <button
            className="border border-black px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-foreground hover:text-background"
            onClick={setClose}
            type="button"
          >
            Close
          </button>
        </div>

        <ul className="mt-10 flex flex-col divide-y divide-black/20 text-4xl font-semibold">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                className="group block py-5"
                href={item.href}
                onClick={setClose}
              >
                <span>{item.label}</span>
                <span className="mt-2 block h-0.5 origin-right scale-x-0 bg-foreground transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-auto border-t border-black pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-600">
            Available for thoughtful web projects
          </p>
          <a
            className="mt-4 block border border-black px-4 py-3 text-center text-sm font-semibold uppercase tracking-[0.14em] transition-colors hover:bg-foreground hover:text-background"
            href="#contact"
            onClick={setClose}
          >
            Contact Me
          </a>
        </div>
      </div>
    </nav>
  )
}
