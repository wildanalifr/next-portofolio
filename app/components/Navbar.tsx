'use client'

import { useState } from 'react'
import NavbarMobile from './NavbarMobile'

const navItems = [
  { label: 'Works', href: '#works' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isOpenMenuNavbarMobile, setIsOpenMenuNavbarMobile] = useState(false)

  return (
    <>
      <nav className="sticky top-0 z-50 border-y border-black/80 bg-background/85 backdrop-blur-md">
        <div className="mx-5 flex max-w-7xl items-center justify-between py-3 lg:mx-auto">
          <a
            className="text-base font-semibold lowercase tracking-[0.08em] transition-opacity hover:opacity-70 lg:text-xl"
            href="#top"
          >
            war.
          </a>

          <ul className="hidden items-center justify-between gap-10 text-sm font-semibold uppercase tracking-[0.14em] lg:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a className="group block py-1" href={item.href}>
                  <span>{item.label}</span>
                  <span className="mt-1 block h-0.5 origin-right scale-x-0 bg-foreground transition-transform duration-300 ease-out group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              className="hidden border border-black px-4 py-2 text-sm font-semibold uppercase tracking-[0.12em] transition-colors hover:bg-foreground hover:text-background md:block"
              href="#contact"
            >
              Contact
            </a>

            <div className="lg:hidden">
              <button
                aria-expanded={isOpenMenuNavbarMobile}
                aria-label={
                  isOpenMenuNavbarMobile ? 'Close menu' : 'Open menu'
                }
                className="group flex h-10 w-10 flex-col items-center justify-center gap-1.5 border border-black transition-colors hover:bg-foreground"
                onClick={() =>
                  setIsOpenMenuNavbarMobile((isOpen) => !isOpen)
                }
                type="button"
              >
                <span
                  className={`block h-0.5 w-5 bg-foreground transition-transform duration-300 group-hover:bg-background ${
                    isOpenMenuNavbarMobile
                      ? 'translate-y-2 rotate-45'
                      : 'translate-y-0'
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 bg-foreground transition-opacity duration-300 group-hover:bg-background ${
                    isOpenMenuNavbarMobile ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-0.5 w-5 bg-foreground transition-transform duration-300 group-hover:bg-background ${
                    isOpenMenuNavbarMobile
                      ? '-translate-y-2 -rotate-45'
                      : 'translate-y-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <NavbarMobile
        isOpen={isOpenMenuNavbarMobile}
        navItems={navItems}
        setClose={() => setIsOpenMenuNavbarMobile(false)}
      />
    </>
  )
}
