// CardScroll.tsx
import { useEffect, useRef, useState } from 'react'
  import { motion, useScroll, useTransform, easeOut } from 'framer-motion'

const cards = [
  {
    title: 'Creative Freelancers',
    description: 'Providing support and expertise to clients.',
    color: 'bg-pink-100'
  },
  {
    title: 'Studios and Agencies',
    description: 'Creating experiences that connect and inspire audiences.',
    color: 'bg-emerald-200'
  },
  {
    title: 'Creative Collectives',
    description: 'All-in-one support for creative launches.',
    color: 'bg-pink-300'
  },
  {
    title: 'Production Houses',
    description: 'Turning ideas into visuals that define brands.',
    color: 'bg-emerald-50'
  },
  {
    title: 'Creative Contractors',
    description: 'Expertly advising long-term clients with strategy and leadership.',
    color: 'bg-orange-50'
  },
  {
    title: 'Media Businesses',
    description: 'Guiding clients to their milestones through media management.',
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
  progress: MotionValue<number>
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
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-x-0 top-[5%] z-0 flex flex-col items-center px-5 text-center">
          <h3 className="max-w-fit rounded-sm bg-blue-100 px-2 py-1 uppercase">
            Accounting for creatives
          </h3>

          <h1 className="py-2 text-7xl uppercase text-(--text-color1) md:text-9xl">
            Who it’s for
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