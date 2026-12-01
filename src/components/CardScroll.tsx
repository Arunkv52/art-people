// CardScroll.tsx
import { useEffect, useRef, useState } from 'react'
  import { motion, useScroll, useTransform, easeOut } from 'framer-motion'

const cards = [
  {
    title: 'LOCAL BUSINESSES',
    description: 'Helping local businesses build visibility and attract more customers through creative advertising.',
    color: 'bg-pink-100'
  },
  {
    title: 'STARTUPS & BRANDS',
    description: 'Giving growing brands the creative presence they need to stand out in the market.',
    color: 'bg-emerald-200'
  },
  {
    title: 'RETAIL & STORES',
    description: 'Turning storefronts and retail spaces into attractive brand experiences.',
    color: 'bg-pink-300'
  },
  {
    title: 'CORPORATE TEAMS',
    description: 'Delivering professional branding and advertising solutions for business growth.',
    color: 'bg-emerald-50'
  },
  {
    title: 'EVENT ORGANIZERS',
    description: 'Making events, promotions, and campaigns impossible to overlook.',
    color: 'bg-orange-50'
  },
  {
    title: 'AGENCIES & PARTNERS',
    description: 'Bringing creative ideas to life with dependable advertising and production support.',
    color: 'bg-pink-200'
  }
]

function useIsMobile(breakpoint = 640) {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < breakpoint)
    }

    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)

    return () => {
      window.removeEventListener('resize', checkScreenSize)
    }
  }, [breakpoint])

  return isMobile
}

type PlateCardProps = {
  item: (typeof cards)[number]
  index: number
  total: number
  progress: any
  spacing: number
}

function PlateCard({
  item,
  index,
  total,
  progress,
  spacing
}: PlateCardProps) {
  const midpoint = (total - 1) / 2
  const offset = index - midpoint

  const finalX = offset * spacing
  const finalRotate = offset * 6
  const finalY = offset * offset * 6

  const step = 0.8 / total
  const start = 0.04 + index * step
  const end = start + step

  const transformOptions = { ease: easeOut }

  const x = useTransform(
    progress,
    [start, end],
    [finalX - 400, finalX],
    transformOptions
  )

  const y = useTransform(
    progress,
    [start, end],
    [1000, finalY],
    transformOptions
  )

  const rotate = useTransform(
    progress,
    [start, end],
    [finalRotate - 25, finalRotate],
    transformOptions
  )

  const opacity = useTransform(
    progress,
    [start, start + step * 0.2],
    [0, 1]
  )

  return (
    <motion.div
      style={{ x, y, rotate, opacity, zIndex: index + 1 }}
      className={`${item.color} col-start-1 row-start-1 flex h-72 w-56 flex-col justify-between rounded-xl p-5 shadow-sm will-change-transform sm:h-96 sm:w-72 sm:p-6`}
    >
      <h2 className="max-w-56 text-3xl uppercase sm:text-4xl">
        {item.title}
      </h2>

      <p className="max-w-80">{item.description}</p>
    </motion.div>
  )
}

export default function CardScroll() {
  const sectionRef = useRef<HTMLElement>(null)
  const isMobile = useIsMobile()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end']
  })

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: `${(cards.length + 1) * 100}vh` }}
    >
      <div className="md:sticky top-0 md:h-screen overflow-hidden">
        <div className="absolute inset-x-0 top-[5%] z-0 flex flex-col items-center px-5 text-center">
          <h3 className="max-w-fit rounded-sm bg-blue-100 px-2 py-1 uppercase">
            Who We Work With
          </h3>

          <h1 className="py-2 text-7xl uppercase text-(--text-color1) md:text-9xl">
            ADVERTISING FOR EVERY AMBITION
          </h1>

          <h2 className="text-2xl uppercase md:text-lg">
            Creatives create, We calculate
          </h2>
        </div>

        <div className="absolute inset-0 top-[25%] z-10 grid place-items-center">
          {cards.map((item, index) => (
            <PlateCard
              key={item.title}
              item={item}
              index={index}
              total={cards.length}
              progress={scrollYProgress}
              spacing={isMobile ? 36 : 85}
            />
          ))}
        </div>
      </div>
    </section>
  )
}