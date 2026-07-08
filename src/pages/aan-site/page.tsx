import { useEffect, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { publicApi } from '../../api/client'
import type { EventItem } from '../../types/api'

type MenuItem = {
  label: string
  href: string
  children?: MenuItem[]
}

type CtaTile = {
  label: string
  lines: string[]
  href: string
  color: string
}

type NewsItem = {
  title: string
  excerpt: string
  href: string
}

const ticketMarketplacePath = '/screenings'

const menu: MenuItem[] = [
  { label: 'HOME', href: '#' },
  {
    label: 'ABOUT AAN',
    href: '#about',
    children: [
      { label: 'AAN VISION & MISSION', href: '#vision' },
      { label: 'AAN TEAM', href: '#team' },
      { label: 'CONTACT US', href: '#contact' },
    ],
  },
  {
    label: 'PROJECTS & INITIATIVES',
    href: '#projects',
    children: [
      { label: 'AAN PRODUCTIONS', href: '#productions' },
      { label: 'AAN EVENTS', href: ticketMarketplacePath },
      { label: 'AAN EDUC8', href: '#educ8' },
      { label: 'TALENT AFRICA.NET', href: '#talents' },
      { label: 'ADINKRA EXPERIENCE', href: '#adinkra' },
      { label: 'SANKOFA EPISODE', href: '#sankofa' },
      { label: 'AECINEMAX', href: '#aecinemax' },
      { label: 'AAD FUND', href: '#fund' },
    ],
  },
  {
    label: 'JOIN AAN',
    href: '#join',
    children: [
      { label: 'PARTNERS', href: '#partners' },
      { label: 'VOLUNTEERS', href: '#volunteers' },
      { label: 'MEMBERS', href: '#members' },
    ],
  },
  { label: 'CALL FOR ACTORS', href: '#call-for-actors' },
  { label: 'DONATE', href: '#donate' },
]

const promos = [
  {
    id: 'storytelling-masterclass-1',
    src: '/assets/STORYTELLING.jpg',
    alt: 'Storytelling master class banner',
    href: ticketMarketplacePath,
  },
  {
    id: 'storytelling-masterclass-2',
    src: '/assets/STORYTELLING.jpg',
    alt: 'Storytelling master class banner',
    href: ticketMarketplacePath,
  },
  {
    id: 'storytelling-masterclass-3',
    src: '/assets/STORYTELLING.jpg',
    alt: 'Storytelling master class banner',
    href: ticketMarketplacePath,
  },
]

const fallbackEvents = [
  {
    src: '/assets/event-black-star.jpg',
    alt: 'The Black Star stage play event poster',
    href: ticketMarketplacePath,
    title: 'The Black Star',
    meta: 'A Stage Play',
  },
  {
    src: '/assets/event-call-actors.jpg',
    alt: 'Call for actors poster',
    href: ticketMarketplacePath,
    title: 'Call for Actors',
    meta: 'AAN Auditions',
  },
]

const ctaTiles: CtaTile[] = [
  {
    label: 'AAN EDUC8:',
    lines: ['EMPOWERING', 'THE FUTURE', 'OF ARTS'],
    href: '#educ8',
    color: '#eb3443',
  },
  {
    label: 'AAN PRODUCTIONS:',
    lines: ['EXPERIENCE', 'AFRICAN FILM &', 'THEATRE', 'EXCELLENCE'],
    href: '#productions',
    color: '#f0b84a',
  },
  {
    label: 'AAN VOLUNTEERS:',
    lines: ['MAKE A', 'DIFFERENCE', 'WITH AAN'],
    href: '#volunteers',
    color: '#4fdf5b',
  },
  {
    label: 'AAN TALENTS:',
    lines: ['EXPLORE', 'AMAZING AFRICAN', 'TALENTS'],
    href: '#talents',
    color: '#d9ef00',
  },
]

const news: NewsItem[] = [
  {
    title:
      'Nollywood Legend Segun Arinze Arrives In Ghana Ahead Of The Black Star (The Teacher Of Africa) Stage Play',
    excerpt:
      'The Kotoka International Airport came alive yesterday as Nollywood veteran Segun Arinze arrived in...',
    href: '#news-segun-arrives',
  },
  {
    title:
      'Segun Arinze Joins Andrew Tandoh-Adote to Star in The Black Star (The Teacher of Africa) Theatre Production',
    excerpt:
      "The spirit of Pan-Africanism is set to come alive on stage as two of Africa's finest actors prepare...",
    href: '#news-segun-andrew',
  },
  {
    title:
      "African Art Network's HONEYMOON HOTEL Delivers a Bold, Brilliant, Powerful Shift for Ghana's Theatre Industry",
    excerpt:
      'By Mustapha Yahaya Last weekend at the National Theatre, Accra, the curtains rose on one of the most...',
    href: '#news-honeymoon',
  },
  {
    title:
      "Shirley Frimpong-Manso Makes Her Theatre Debut with 'Honeymoon Hotel' - Courtesy African Art Network",
    excerpt:
      "Award-winning filmmaker and one of Africa's most celebrated storytellers, Shirley Frimpong-Manso, is...",
    href: '#news-shirley',
  },
]

const footerMenu = ['HOME', 'ABOUT AAN', 'PROJECTS AND INITIATIVES', 'JOIN AAN', 'DONATE']

const projectLinks = [
  'AAN PRODUCTIONS',
  'AAN EVENTS',
  'AAN EDUC8',
  'TALENTAFRICA.NET',
  'ADINKRA EXPERIENCE',
]

const joinLinks = [
  'Partnership: Collaborate to transform the Arts',
  'AAN Volunteers: Make a Difference with AAN',
  'Membership: Join the AAN Community',
  'Donate: Support the Future of Arts in Africa',
]

function SiteLink({
  children,
  className,
  href,
}: {
  children: ReactNode
  className?: string
  href: string
}) {
  if (href.startsWith('/')) {
    return (
      <Link className={className} to={href}>
        {children}
      </Link>
    )
  }

  return (
    <a className={className} href={href}>
      {children}
    </a>
  )
}

function DesktopNav() {
  return (
    <nav aria-label="Primary navigation" className="hidden lg:flex lg:items-center lg:justify-start">
      <ul className="flex flex-wrap items-center justify-start gap-y-1 text-[12px] font-semibold uppercase leading-none text-white">
        {menu.map((item, index) => (
          <li className="group relative" key={item.label}>
            <SiteLink
              className={`block border-l border-white/45 px-3 py-2 transition-colors hover:text-aan-bright ${
                index === 0 ? 'text-aan-bright' : ''
              }`}
              href={item.href}
            >
              {item.label}
              {item.children ? <span className="ml-1 text-[10px]">v</span> : null}
            </SiteLink>
            {item.children ? (
              <ul className="invisible absolute left-0 top-full z-30 min-w-48 border border-neutral-200 bg-white py-1 text-[12px] text-neutral-800 opacity-0 shadow-xl transition group-hover:visible group-hover:opacity-100">
                {item.children.map((child) => (
                  <li key={child.label}>
                    <SiteLink className="block px-4 py-3 hover:bg-aan-bright hover:text-white" href={child.href}>
                      {child.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ul>
    </nav>
  )
}

function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative z-40 lg:hidden">
      <button
        aria-expanded={open}
        aria-label="Open navigation menu"
        className="flex h-8 w-8 flex-col items-center justify-center gap-1 border border-white/40 bg-black/50"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <span className="h-0.5 w-5 bg-white" />
        <span className="h-0.5 w-5 bg-white" />
        <span className="h-0.5 w-5 bg-white" />
      </button>
      {open ? (
        <div className="absolute right-0 top-10 w-64 border border-white/15 bg-black text-left shadow-2xl">
          {menu.map((item) => (
            <details className="border-b border-white/10" key={item.label}>
              <summary className="cursor-pointer list-none px-4 py-3 text-xs font-semibold uppercase text-white">
                <SiteLink href={item.href}>{item.label}</SiteLink>
                {item.children ? <span className="float-right">v</span> : null}
              </summary>
              {item.children ? (
                <div className="bg-white py-1 text-neutral-900">
                  {item.children.map((child) => (
                    <SiteLink className="block px-5 py-2 text-xs font-medium hover:bg-aan-bright hover:text-white" href={child.href} key={child.label}>
                      {child.label}
                    </SiteLink>
                  ))}
                </div>
              ) : null}
            </details>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function Hero() {
  return (
    <header
      className="relative h-[126px] overflow-visible bg-black bg-cover bg-center sm:h-[190px] lg:h-[560px]"
      style={{ backgroundImage: "url('/assets/hero-bg.jpeg')" }}
    >
      <div className="mx-auto flex h-full max-w-7xl items-start justify-between px-4 pt-3 sm:px-8 lg:block lg:pt-0">
        <div className="lg:absolute lg:left-[11%] lg:top-[34%]">
          <a href="#" aria-label="African Art Network home">
            <img
              className="w-20 sm:w-32 lg:w-[470px]"
              src="/assets/logo-white.png"
              alt="African Art Network"
            />
          </a>
          <div className="mt-7 hidden lg:block">
            <DesktopNav />
          </div>
        </div>
        <MobileNav />
      </div>
    </header>
  )
}

function PromoSlider() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % promos.length)
    }, 6000)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <section aria-label="Featured promotions" className="relative overflow-hidden bg-black">
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {promos.map((promo) => (
          <Link className="block min-w-full" to={promo.href} key={promo.id}>
            <img className="w-full object-cover" src={promo.src} alt={promo.alt} />
          </Link>
        ))}
      </div>
      <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-1.5">
        {promos.map((promo, index) => (
          <button
            aria-label={`Show promotion ${index + 1}`}
            className={`h-2.5 w-2.5 rounded-full border border-white/80 ${
              active === index ? 'bg-white' : 'bg-white/35'
            }`}
            key={promo.id}
            onClick={() => setActive(index)}
            type="button"
          />
        ))}
      </div>
    </section>
  )
}

function VideoBand() {
  return (
    <section className="bg-black">
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <iframe
          allow="autoplay; fullscreen; picture-in-picture"
          className="absolute inset-0 h-full w-full border-0"
          src="https://player.vimeo.com/video/1104958818?autoplay=1&playsinline=1&loop=1&muted=1&title=0&portrait=0&byline=0"
          title="African Art Network video"
        />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 lg:hidden">
          <span className="h-12 w-12 animate-spin rounded-full border-2 border-white/90 border-t-transparent" />
        </div>
      </div>
    </section>
  )
}

function CtaTileCard({ tile }: { tile: CtaTile }) {
  return (
    <a
      className="group flex min-h-[220px] flex-col items-start justify-center rounded-[8px] border-2 bg-black px-10 py-8 transition-transform hover:-translate-y-1 sm:min-h-[250px] lg:min-h-[360px] lg:px-11"
      href={tile.href}
      style={{ borderColor: tile.color, color: tile.color }}
    >
      <h2 className="font-display text-[25px] font-black uppercase leading-[0.9] sm:text-[30px] lg:text-[28px] xl:text-[30px]">
        <span>{tile.label}</span>
        <br />
        {tile.lines.map((line) => (
          <span key={line}>
            {line}
            <br />
          </span>
        ))}
      </h2>
      <span className="mt-5 rounded-full bg-white px-6 py-1.5 text-[10px] font-bold uppercase text-neutral-800 transition group-hover:bg-aan-bright group-hover:text-black">
        Click Here
      </span>
    </a>
  )
}

function CtaGrid() {
  const gallery = ['/assets/gallery-web-2.jpg', '/assets/gallery-web-1.jpg', '/assets/gallery-web-7.jpg']
  const [galleryIndex, setGalleryIndex] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setGalleryIndex((current) => (current + 1) % gallery.length)
    }, 4500)

    return () => window.clearInterval(timer)
  }, [gallery.length])

  return (
    <section className="bg-black px-4 py-12 sm:px-7 sm:py-16 lg:py-24">
      <div className="mx-auto grid max-w-[1160px] gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="grid gap-6 sm:grid-cols-2">
          {ctaTiles.map((tile) => (
            <CtaTileCard tile={tile} key={tile.label} />
          ))}
        </div>
        <div
          aria-label="African Art Network gallery"
          className="hidden min-h-[746px] rounded-[8px] border border-white/35 bg-cover bg-center transition-[background-image] duration-700 lg:block"
          role="img"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.08), rgba(0, 0, 0, 0.18)), url('${gallery[galleryIndex]}')`,
          }}
        />
      </div>
    </section>
  )
}

function SectionHeading({ children }: { children: string }) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center text-center">
      <h2 className="font-display text-4xl font-black uppercase leading-none text-white sm:text-5xl">
        {children}
      </h2>
      <div className="mt-3 flex w-[290px] items-center justify-center sm:w-[480px]">
        <span className="h-1 flex-1 bg-aan-green" />
        <span className="mx-1 h-3 w-3 rounded-full bg-aan-green" />
        <span className="h-1 flex-1 bg-aan-green" />
      </div>
    </div>
  )
}

function Events() {
  const [events, setEvents] = useState<EventItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [hasLoadedFromApi, setHasLoadedFromApi] = useState(false)

  useEffect(() => {
    let active = true

    void publicApi
      .listEvents()
      .then(({ events: results }) => {
        if (!active) return
        setEvents(results)
        setHasLoadedFromApi(true)
      })
      .catch(() => {
        if (!active) return
        setEvents([])
        setHasLoadedFromApi(false)
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <section id="events" className="bg-black">
      <div className="py-12 sm:py-16">
        <SectionHeading>Upcoming Events</SectionHeading>
      </div>

      {isLoading ? (
        <div className="mx-auto max-w-md px-6 pb-20 text-center font-display text-sm font-semibold uppercase tracking-[0.24em] text-white/60">
          Loading events...
        </div>
      ) : hasLoadedFromApi && events.length > 0 ? (
        <div className="mx-auto grid max-w-md gap-5 px-0 pb-10 sm:px-6 lg:max-w-6xl lg:grid-cols-3 lg:gap-8 lg:pb-20">
          {events.map((event) => (
            <Link
              className="group block overflow-hidden rounded-[8px] border border-white/15 bg-black transition hover:-translate-y-1 hover:border-aan-bright"
              to={`/screening/${event.id}`}
              key={event.id}
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-black">
                <img
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  src={event.image}
                  alt={event.title}
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent p-5">
                  <div className="font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-aan-bright">
                    {event.category}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-black uppercase leading-none text-white">
                    {event.title}
                  </h3>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/80">
                    {event.date} / {event.time} / {event.city}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between px-5 py-4">
                <span className="text-xs font-semibold text-white/70">{event.venue}</span>
                <span className="rounded-full bg-white px-4 py-1.5 font-display text-[10px] font-black uppercase text-black transition group-hover:bg-aan-bright">
                  Get Tickets
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mx-auto grid max-w-md gap-5 px-0 pb-10 sm:px-6 lg:max-w-5xl lg:grid-cols-2 lg:gap-8 lg:pb-20">
          {fallbackEvents.map((event) => (
            <Link className="block overflow-hidden bg-black transition hover:scale-[1.01]" to={event.href} key={event.src}>
              <img className="w-full" src={event.src} alt={event.alt} />
            </Link>
          ))}
        </div>
      )}
    </section>
  )
}

function AdinkraExperience() {
  return (
    <section id="adinkra" className="bg-black">
      <img
        className="h-auto w-full"
        src="/assets/adinkra-experience.jpg"
        alt="Adinkra Experience - Your online African marketplace"
      />
    </section>
  )
}

function News() {
  return (
    <section id="news" className="bg-black px-6 py-12 sm:py-16 lg:py-20">
      <SectionHeading>News</SectionHeading>
      <div className="mx-auto mt-24 grid max-w-[1100px] gap-28 sm:grid-cols-2 sm:gap-16 lg:grid-cols-4 lg:gap-10">
        {news.map((item) => (
          <article className="text-left" key={item.title}>
            <h3 className="font-display text-[18px] font-black leading-[1.08] text-white lg:text-[16px]">
              <a className="transition hover:text-aan-bright" href={item.href}>
                {item.title}
              </a>
            </h3>
            <p className="mt-5 text-[12px] leading-relaxed text-white/70">{item.excerpt}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer id="about" className="bg-aan-footer text-white">
      <div className="mx-auto grid max-w-[1130px] gap-10 px-8 py-16 md:grid-cols-[1.2fr_1fr_1.25fr_1.45fr] md:gap-8 lg:py-20">
        <div className="text-center md:text-left">
          <img className="mx-auto w-52 md:mx-0" src="/assets/logo-white.png" alt="African Art Network" />
          <p className="mt-3 font-display text-[12px] font-semibold uppercase tracking-normal text-white">
            Promoting the African Experiences
          </p>
        </div>
        <div className="border-white/60 md:border-r md:pr-8">
          <h3 className="font-display text-xl font-semibold text-aan-bright">Website Menu</h3>
          <ul className="mt-3 space-y-1 text-[12px] uppercase leading-tight text-white">
            {footerMenu.map((item) => (
              <li key={item}>
                <a className="hover:text-aan-bright" href="#">
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-justify text-[12px] leading-relaxed text-white/90">
            African Art Network is a movement dedicated to supporting and contributing to a vibrant creative economy by
            promoting the African experience and all forms of artistic and cultural expressions through various channels
            and platforms.
          </p>
        </div>
        <div className="border-white/60 md:border-r md:pr-8">
          <h3 className="font-display text-xl font-semibold text-aan-bright">Projects and Initiatives</h3>
          <ul className="mt-3 space-y-1 text-[12px] uppercase leading-tight text-white">
            {projectLinks.map((item) => (
              <li key={item}>
                <a className="hover:text-aan-bright" href="#projects">
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <h3 className="mt-7 font-display text-xl font-semibold text-aan-bright" id="vision">
            Vision:
          </h3>
          <p className="mt-2 text-justify text-[12px] leading-relaxed text-white/90">
            African Art Network aims to be the leading catalyst for the promotion African arts and culture foreseeing a
            thriving environment where artists can express their creativity, connect with audiences, and inspire the
            world.
          </p>
        </div>
        <div>
          <ul className="space-y-2 font-display text-[15px] font-semibold leading-tight text-aan-bright">
            {joinLinks.map((item) => (
              <li key={item}>
                <a className="hover:text-white" href="#join">
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <h3 className="mt-8 font-display text-xl font-semibold text-aan-bright">Mission:</h3>
          <p className="mt-2 text-justify text-[12px] leading-relaxed text-white/90">
            African Art Network aims to be the leading catalyst for the promotion African arts and culture foreseeing a
            thriving environment where artists can express their creativity, connect with audiences, and inspire the
            world.
          </p>
        </div>
      </div>
      <div className="bg-aan-footer px-6 pb-10 text-center text-[12px] text-white">
        THIS WEBSITE IS OWNED BY AFRICAN ART NETWORK LBG
      </div>
    </footer>
  )
}

function AANWebsitePage() {
  return (
    <main className="aan-site min-h-screen bg-black text-white">
      <Hero />
      <section className="bg-aan-green py-3 text-center font-display text-[11px] font-bold uppercase tracking-[0.72em] text-white sm:text-[14px] lg:py-4 lg:text-[18px]">
        Promoting the African Experience
      </section>
      <PromoSlider />
      <VideoBand />
      <CtaGrid />
      <section id="aecinemax" className="bg-black">
        <img className="h-auto w-full" src="/assets/aecinemax.jpg" alt="AECinemax" />
      </section>
      <Events />
      <AdinkraExperience />
      <News />
      <Footer />
    </main>
  )
}

export default AANWebsitePage
