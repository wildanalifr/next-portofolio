import type { ReactNode, SVGProps } from 'react'

type ContactLink = {
  label: string
  value: string
  href: string
  icon: (props: SVGProps<SVGSVGElement>) => ReactNode
}

const contactLinks: ContactLink[] = [
  {
    label: 'Github',
    value: '@wildanalifr',
    href: 'https://github.com/wildanalifr',
    icon: GithubIcon,
  },
  {
    label: 'LinkedIn',
    value: '@wildanalifr',
    href: 'https://www.linkedin.com/in/wildanalifr',
    icon: LinkedinIcon,
  },
  {
    label: 'Email',
    value: 'wildanalifrio@gmail.com',
    href: 'mailto:wildanalifrio@gmail.com',
    icon: MailIcon,
  },
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-5 border-t-4 border-double border-black py-12 md:py-16 lg:mx-auto lg:max-w-7xl lg:py-20"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-stretch">
        <article className="flex flex-col justify-between border-b border-black pb-8 lg:border-b-0 lg:pb-0">
          <div>
            <p className="mb-4 inline-flex border-y border-black py-1 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-700 md:text-sm">
              Correspondence Desk
            </p>

            <h2 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-normal sm:text-6xl md:text-7xl">
              Have an idea worth discussing?
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-700 md:text-lg md:leading-9">
              I take on a small number of thoughtful web projects each quarter.
              Send the brief, the rough idea, or the problem that needs a proper
              interface.
            </p>
          </div>

          <a
            className="mt-8 inline-flex w-fit items-center gap-3 border border-black bg-foreground px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-background transition-colors hover:bg-transparent hover:text-foreground focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-4 focus:ring-offset-background"
            href="mailto:wildanalifrio@gmail.com"
          >
            <MailIcon className="size-5" aria-hidden="true" />
            Contact
          </a>
        </article>

        <aside className="border border-black bg-background-2 p-5">
          <div className="flex items-center justify-between gap-4 border-b border-black pb-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neutral-600">
              Social Column
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b93a32]">
              Open Line
            </p>
          </div>

          <div className="divide-y divide-black/25">
            {contactLinks.map(({ href, icon: Icon, label, value }) => (
              <a
                className="group grid grid-cols-[40px_minmax(0,1fr)] items-center gap-4 py-5 text-foreground transition-colors hover:text-[#b93a32] focus:outline-none focus:ring-2 focus:ring-foreground focus:ring-offset-4 focus:ring-offset-background-2"
                href={href}
                key={label}
                rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
              >
                <span className="flex size-10 items-center justify-center border border-black bg-background transition-colors group-hover:border-[#b93a32]">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                    {label}
                  </span>
                  <span className="mt-1 block truncate text-xl font-semibold leading-7">
                    {value}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}

function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18A10.9 10.9 0 0 1 12 6.01c.98 0 1.95.13 2.87.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.41-5.27 5.7.41.36.78 1.07.78 2.16v3.11c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.67H9.34V8.98h3.42v1.57h.05a3.75 3.75 0 0 1 3.37-1.85c3.61 0 4.27 2.37 4.27 5.46v6.29ZM5.32 7.41a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.04H3.54V8.98H7.1v11.47ZM22.23 0H1.76C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.76 24h20.47c.97 0 1.77-.77 1.77-1.72V1.72C24 .77 23.2 0 22.23 0Z" />
    </svg>
  )
}

function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      {...props}
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Z" />
      <path d="m22 6-10 7L2 6" />
    </svg>
  )
}
