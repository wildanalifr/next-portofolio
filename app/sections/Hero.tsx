export default function Hero() {
  return (
    <section className="mx-5 py-12 md:py-16 lg:mx-auto lg:max-w-7xl lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-end">
        <div className="max-w-4xl">
          <p className="mb-4 inline-flex border-y border-black py-1 text-xs font-semibold uppercase tracking-[0.22em] text-neutral-700 md:text-sm">
            Frontend to Fullstack Engineer
          </p>

          <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-normal sm:text-6xl md:text-7xl lg:text-8xl">
            I build interfaces and the systems behind them.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-neutral-700 md:text-lg md:leading-9 first-letter:float-left first-letter:mr-3 first-letter:text-6xl first-letter:font-bold first-letter:leading-none first-letter:text-foreground">
            A frontend-focused engineer growing into fullstack development, with
            hands-on experience building scalable web applications using React,
            TypeScript, and modern backend technologies. I care about
            performance, usability, and seamless experiences from UI to API.
          </p>
        </div>

        <aside className="border-t border-black/70 border-dashed pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neutral-600">
            Current Focus
          </p>
          <div className="mt-5 space-y-5">
            <div>
              <p className="text-2xl font-semibold">React + TypeScript</p>
              <p className="mt-1 text-sm leading-6 text-neutral-600">
                Building polished, maintainable product interfaces.
              </p>
            </div>
            <div>
              <p className="text-2xl font-semibold">API + Backend Logic</p>
              <p className="mt-1 text-sm leading-6 text-neutral-600">
                Connecting frontend detail with practical system design.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
