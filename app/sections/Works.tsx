import { playfairFont } from '../layout'

type CareerItem = {
  period: string
  location: string
  title: string
  company: string
  description: string
  stack: string[]
}

const careerItems: CareerItem[] = [
  {
    period: '2024 - Present',
    location: 'Full-time',
    title: 'Frontend Developer',
    company: 'Current Company',
    description:
      'Building production web interfaces with attention to component structure, responsive layout, API integration, and readable frontend code.',
    stack: ['React', 'TypeScript', 'Next.js'],
  },
  {
    period: '2023 - 2024',
    location: 'Full-time',
    title: 'Web Developer',
    company: 'Previous Company',
    description:
      'Worked across landing pages, internal tools, and product features while improving maintainability, page structure, and user-facing details.',
    stack: ['JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    period: '2022 - 2023',
    location: 'Early Career',
    title: 'Junior Frontend Developer',
    company: 'First Studio',
    description:
      'Started shipping practical interface work, translating designs into clean layouts and learning how product requirements become working software.',
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
]

export default function Works() {
  return (
    <section
      id="works"
      className="mx-5 border-t-4 border-double border-black py-12 md:py-16 lg:mx-auto lg:max-w-7xl lg:py-20"
    >
      <header className="border-b border-black pb-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-4 inline-flex border-y border-black py-1 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-700 md:text-sm">
              Career Ledger
            </p>
            <h2
              className={`${playfairFont.className} text-5xl font-semibold leading-none tracking-normal sm:text-6xl md:text-7xl`}
            >
              Where I&apos;ve Worked
            </h2>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neutral-600">
            Section C / Full-time Record
          </p>
        </div>

        <p className="mt-8 max-w-3xl text-base leading-8 text-neutral-700 md:text-lg md:leading-9">
          A chronological record of my full-time work, most recent first. This
          section keeps the focus on roles, companies, and the kind of
          engineering responsibility handled in each chapter.
        </p>
      </header>

      <div className="relative mt-10">
        <div
          className="absolute bottom-0 left-2.75 top-0 w-px bg-black/60 md:left-5.75"
          aria-hidden="true"
        />

        <div className="space-y-12">
          {careerItems.map((item, index) => (
            <article
              className="relative grid gap-6 pl-10 md:grid-cols-[180px_minmax(0,1fr)] md:gap-10 md:pl-16 lg:grid-cols-[260px_minmax(0,1fr)]"
              key={`${item.period}-${item.title}`}
            >
              <span
                className={`absolute left-0 top-1 flex size-6 items-center justify-center rounded-full border-2 border-black bg-background md:left-3 ${
                  index === 0
                    ? 'after:size-3 after:rounded-full after:bg-[#b93a32]'
                    : ''
                }`}
                aria-hidden="true"
              />

              <aside className="text-sm">
                <p className="font-semibold uppercase tracking-[0.28em] text-[#b93a32]">
                  {item.period}
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-600">
                  {item.location}
                </p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                  No. 0{careerItems.length - index}
                </p>
              </aside>

              <div className="border-l border-black/40 pl-6">
                <h3
                  className={`${playfairFont.className} text-4xl font-semibold leading-tight sm:text-5xl`}
                >
                  {item.title}
                </h3>

                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-700">
                  At <span className="text-foreground">{item.company}</span>
                </p>

                <p className="mt-6 max-w-3xl text-base leading-8 text-neutral-700 md:text-lg md:leading-9">
                  {item.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {item.stack.map((stack) => (
                    <li
                      className="border border-black/40 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-700"
                      key={stack}
                    >
                      {stack}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
