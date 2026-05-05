import { pacificoFont, playfairFont } from '../layout'

export default function Header() {
  const now = new Date()

  const day = now.toLocaleDateString('en-US', { weekday: 'long' })
  const month = now.toLocaleDateString('en-US', { month: 'long' })
  const date = now.getDate()
  const year = now.getFullYear()
  const publishedAt = `${day}, ${month} ${date} ${year}`

  return (
    <header className="mx-5 py-6 lg:mx-auto lg:max-w-7xl lg:py-8">
      <div className="border-t border-black py-3 text-center">
        <div className="flex items-center justify-between gap-4 text-[0.68rem] font-semibold uppercase text-neutral-700 sm:text-xs md:text-sm">
          <p>Vol. XII / No. 04</p>
          <p>Free Edition</p>
        </div>

        <h1
          className={`${playfairFont.className} mt-4 text-5xl font-semibold uppercase leading-none sm:text-6xl md:text-7xl lg:text-8xl`}
        >
          The Chronicle
        </h1>

        <div className="mt-4 flex items-center justify-center gap-4 md:gap-8">
          <div className="hidden h-px flex-1 bg-black md:block" />
          <time
            className={`${pacificoFont.className} text-sm uppercase text-neutral-800 sm:text-base md:text-xl`}
            dateTime={now.toISOString()}
          >
            {publishedAt}
          </time>
          <div className="hidden h-px flex-1 bg-black md:block" />
        </div>

        <div className="mt-4 border-t-4 border-double border-black pt-3" />
      </div>
    </header>
  )
}
