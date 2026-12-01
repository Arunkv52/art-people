import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  easeOut,
  type MotionValue
} from 'framer-motion'

const cards = [
  {
    title: 'LOCAL BUSINESSES',
    description:
      'Helping local businesses build visibility and attract more customers through creative advertising.',
    color: 'bg-pink-100'
  },
  {
    title: 'STARTUPS & BRANDS',
    description:
      'Giving growing brands the creative presence they need to stand out in the market.',
    color: 'bg-emerald-200'
  },
  {
    title: 'RETAIL & STORES',
    description:
      'Turning storefronts and retail spaces into attractive brand experiences.',
    color: 'bg-pink-300'
  },
  {
    title: 'CORPORATE TEAMS',
    description:
      'Delivering professional branding and advertising solutions for business growth.',
    color: 'bg-emerald-50'
  },
  {
    title: 'EVENT ORGANIZERS',
    description:
      'Making events, promotions, and campaigns impossible to overlook.',
    color: 'bg-orange-50'
  },
  {
    title: 'AGENCIES & PARTNERS',
    description:
      'Bringing creative ideas to life with dependable advertising and production support.',
    color: 'bg-pink-200'
  }
]

/* Below this width we show the simple static layout (no sticky, no scroll animation) */
const MOBILE_BREAKPOINT = 768

function useIsMobile(breakpoint = MOBILE_BREAKPOINT) {
  // Read the screen size on the very first render so there is no desktop → mobile flash
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < breakpoint
  )

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpoint - 1}px)`)
    const update = () => setIsMobile(mq.matches)

    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [breakpoint])

  return isMobile
}

/* ───────────────────────── MOBILE: static ───────────────────────── */

function MobileCards() {
  return (
    <section className="px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col items-center text-center">
        <h3 className="rounded-sm bg-blue-100 px-3 py-1 text-xs font-medium uppercase tracking-wider">
          Who We Work With
        </h3>

        <h1 className="mt-3 text-4xl font-medium uppercase leading-[0.95] text-(--text-color1) sm:text-6xl">
          Advertising For Every Ambition
        </h1>

        <h2 className="mt-3 text-sm font-medium uppercase tracking-wide sm:text-lg">
          Creatives Create, We Calculate
        </h2>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2">
        {cards.map(item => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className={`${item.color} flex min-h-44 flex-col justify-between gap-6 rounded-xl p-5 shadow-sm`}
          >
            <h2 className="text-2xl font-medium uppercase leading-tight">
              {item.title}
            </h2>

            <p className="text-sm leading-relaxed">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

/* ───────────────────── DESKTOP / TABLET: sticky scroll ───────────────────── */

type PlateCardProps = {
  item: (typeof cards)[number]
  index: number
  total: number
  progress: MotionValue<number>
  spacing: number
}

function PlateCard({ item, index, total, progress, spacing }: PlateCardProps) {
  const midpoint = (total - 1) / 2
  const offset = index - midpoint

  const finalX = offset * spacing
  const finalRotate = offset * 6
  const finalY = offset * offset * 6

  const step = 0.8 / total
  const start = 0.04 + index * step
  const end = start + step

  const transformOptions = { ease: easeOut }

  const x = useTransform(progress, [start, end], [-400, finalX], transformOptions)
  const y = useTransform(progress, [start, end], [1000, finalY], transformOptions)
  const rotate = useTransform(
    progress,
    [start, end],
    [finalRotate - 25, finalRotate],
    transformOptions
  )
  const opacity = useTransform(progress, [start, start + step * 0.25], [0, 1])

  return (
    <motion.div
      style={{ x, y, rotate, opacity, zIndex: index + 1 }}
      className={`
        ${item.color}
        col-start-1 row-start-1
        flex h-80 w-60 flex-col justify-between
        rounded-xl p-6 shadow-lg will-change-transform
        lg:h-96 lg:w-72 lg:p-7
      `}
    >
      <h2 className="max-w-52 text-3xl font-medium uppercase leading-tight lg:text-4xl">
        {item.title}
      </h2>

      <p className="text-base leading-relaxed">{item.description}</p>
    </motion.div>
  )
}

function ScrollCards() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end']
  })

  return (
    <section
      ref={sectionRef}
      className="relative"
      // scroll distance the animation plays over
      style={{ height: `${(cards.length + 1) * 100}svh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Heading */}
        <div className="absolute inset-x-0 top-[7%] z-0 flex flex-col items-center px-6 text-center md:py-0 py-10">
          <h3 className="rounded-sm bg-blue-100 px-3 py-1 font-medium uppercase tracking-wider">
            Who We Work With
          </h3>

          <h1 className="mt-3 max-w-6xl text-6xl font-medium uppercase leading-[0.95] text-(--text-color1) md:text-7xl ">
            Advertising For Every Ambition
          </h1>

          <h2 className="mt-3 text-lg font-medium uppercase tracking-wide md:text-xl">
            Creatives Create, We Calculate
          </h2>
        </div>

        {/* Animated cards */}
        <div className="absolute inset-x-0 top-[30%] z-10 grid place-items-center lg:top-[27%]">
          {cards.map((item, index) => (
            <PlateCard
              key={item.title}
              item={item}
              index={index}
              total={cards.length}
              progress={scrollYProgress}
              spacing={85}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── Export ───────────────────────── */

export default function CardScroll() {
  const isMobile = useIsMobile()
  return isMobile ? <MobileCards /> : <ScrollCards />
}