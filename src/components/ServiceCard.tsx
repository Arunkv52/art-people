

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext
} from '@/components/ui/carousel'

const serviceContent = [
  {
    id: 1,
    icon: (
          <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="18" cy="18" r="3" />
      <path d="m8.7 10.7 6.6-3.4" />
      <path d="m8.7 13.3 6.6 3.4" />
    </svg>
    ),
    title: 'CONNECT',
    paragraph:
      'You share your ideas, business needs, and advertising goals. We start by listening.'
  },
  {
    id: 2,
    icon:  <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M8.5 14.5a7 7 0 1 1 7 0c-.8.6-1.2 1.5-1.2 2.5h-4.6c0-1-.4-1.9-1.2-2.5Z" />
      <path d="M12 2v2" />
      <path d="m4.9 4.9 1.4 1.4" />
      <path d="M19.1 4.9l-1.4 1.4" />
    </svg>,
    title: 'UNDERSTAND',
    paragraph:
      'We understand your target audience, requirements, budget, and project expectations.'
  },
  {
    id: 3,
    icon: <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="5" y="4" width="14" height="18" rx="2" />
      <path d="M9 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1" />
      <path d="m8 11 1.5 1.5L12 10" />
      <path d="M14 11h2" />
      <path d="m8 17 1.5 1.5L12 16" />
      <path d="M14 17h2" />
    </svg>,
    title: 'PLAN',
    paragraph:
      'We develop creative concepts, recommend suitable services, and prepare a project plan.'
  },
  {
    id: 4,
    icon: <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m15 5 4 4" />
      <path d="m13 7 4 4-9.5 9.5H3v-4.5L13 7Z" />
      <path d="m18 2 .7 2.3L21 5l-2.3.7L18 8l-.7-2.3L15 5l2.3-.7L18 2Z" />
      <path d="M5 3v3" />
      <path d="M3.5 4.5h3" />
    </svg>,
    title: 'CREATE',
    paragraph:
      'Our team brings your approved ideas to life through design, production, and execution.'
  },
  {
    id: 5,
    icon: <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* Delivery box */}
      <path d="M3 8.5 12 4l9 4.5v9L12 22l-9-4.5v-9Z" />
      <path d="M3.5 8.7 12 13l8.5-4.3" />
      <path d="M12 13v9" />

      {/* Growth arrow */}
      <path d="m8 10 3-3 2 2 4-4" />
      <path d="M13.5 5H17v3.5" />
    </svg>,
    title: 'DELIVER & GROW',
    paragraph:
      'We deliver the final project, ensure everything meets the agreed requirements, and support your future advertising needs.'
  }
]

const ServiceCard = () => {
  return (
    <section className='mx-auto max-w-7xl px-0'>
      <Carousel>
        <CarouselContent>
          {serviceContent.map(item => (
            <CarouselItem
              key={item.id}
              className='basis-full sm:basis-1/2 lg:basis-1/3 cursor-grab'
            >
              <div className='card-box h-full rounded-2xl bg-white/10 p-10'>
                <div className='card-icon py-5 w-10 h-10 text-white'>{item.icon}</div>

                <div className='card-icon-title mt-15'>
                  <h4>{item.title}</h4>
                </div>

                <div className='card-paragraph'>
                  <p>{item.paragraph}</p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className='absolute -top-7.25 right-14 carousel-my-space cursor-pointer'>
          <CarouselPrevious />
          <CarouselNext />
        </div>
      </Carousel>
    </section>
  )
}

export default ServiceCard
