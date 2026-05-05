import Image from 'next/image'

const principles = [
  'Interfaces that feel calm, fast, and easy to scan.',
  'Frontend decisions that respect the backend contract.',
  'Readable code that can survive the next iteration.',
]

const notes = [
  { label: 'Stack', value: 'React, TypeScript, Next.js' },
  { label: 'Learning', value: 'Backend architecture and API design' },
  { label: 'Style', value: 'Detail-oriented, pragmatic, product-minded' },
]

export default function About() {
  return (
    <section
      className="mx-5 border-t-4 border-double border-black py-12 md:py-16 lg:mx-auto lg:max-w-7xl lg:py-20"
      id="about"
    >
      <div className="grid gap-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
        <div className="hidden border-r border-black pr-8 lg:block">
          <div className="relative aspect-3/5 w-full overflow-hidden border border-black">
            <Image
              src="/profiles/profile-about.png"
              alt="Profile photo of Wildan Alif R"
              fill
              sizes="220px"
              className="object-cover object-top grayscale transition duration-500 hover:grayscale-0"
            />
          </div>
          <p className="mt-5 max-w-48 text-sm font-semibold uppercase leading-6 tracking-[0.14em] text-neutral-700">
            Frontend craft with fullstack curiosity.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.75fr)]">
          <article>
            <div className="grid grid-cols-[minmax(112px,42%)_minmax(0,1fr)] items-start gap-4 lg:block">
              <div className="lg:hidden">
                <div className="relative aspect-4/5 overflow-hidden border border-black">
                  <Image
                    src="/profiles/profile-about.png"
                    alt="Profile photo of Wildan Alif R"
                    fill
                    sizes="(min-width: 640px) 192px, 42vw"
                    className="object-cover object-top grayscale transition duration-500 hover:grayscale-0"
                  />
                </div>
              </div>

              <p className="max-w-3xl text-xl font-semibold leading-8 sm:text-2xl sm:leading-9 md:text-4xl md:leading-[1.15]">
                I like turning messy product ideas into interfaces that people
                can actually use, then connecting those interfaces to systems
                that can keep up.
              </p>
            </div>

            <div className="mt-8 grid gap-6 border-y border-black py-6 text-base leading-8 text-neutral-700 md:grid-cols-2">
              <p>
                My work starts on the frontend: layout, interaction, state,
                performance, and the small details that make a page feel
                intentional. I care about structure as much as style, so the UI
                stays maintainable after the first version ships.
              </p>
              <p>
                These days I am growing deeper into fullstack development,
                especially API design, data flow, and backend logic. The goal is
                simple: build web products where the experience and the
                engineering support each other.
              </p>
            </div>

            <ul className="mt-7 grid gap-3">
              {principles.map((principle, index) => (
                <li
                  className="grid grid-cols-[44px_minmax(0,1fr)] items-start border-b border-black/20 pb-3"
                  key={principle}
                >
                  <span className="text-sm font-semibold text-[#b93a32]">
                    0{index + 1}
                  </span>
                  <span className="text-lg font-semibold leading-7">
                    {principle}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <aside className="border border-black bg-background-2 p-5">
            <p className="border-b border-black pb-3 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-600">
              Field Notes
            </p>

            <div className="divide-y divide-black/20">
              {notes.map((note) => (
                <div className="py-5" key={note.label}>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                    {note.label}
                  </p>
                  <p className="mt-2 text-xl font-semibold leading-7">
                    {note.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3 bg-foreground p-5 text-background">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-background/70">
                Availability
              </p>
              <p className="mt-3 text-2xl font-semibold leading-8">
                Open to thoughtful web projects and collaborative product work.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
