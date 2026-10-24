import User from '../assets/user-white.svg'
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
    icon: User,
    title: 'Onboarding',
    paragraph:
      "We do the heavy lifting, then it's over to teaching you what's crucial. It all saves you time and money."
  },
  {
    id: 2,
    icon: User,
    title: 'Planning',
    paragraph: 'We help you plan the next steps and focus on what matters most.'
  },
  {
    id: 3,
    icon: User,
    title: 'Design',
    paragraph: 'We create clear, thoughtful designs for your project.'
  },
  {
    id: 4,
    icon: User,
    title: 'Development',
    paragraph: 'We build the features and pages your project needs.'
  },
  {
    id: 5,
    icon: User,
    title: 'Support',
    paragraph: 'We provide ongoing support to help your project move forward.'
  }
]

const ServiceCard = () => {
  return (
    <section className='mx-auto max-w-7xl px-4'>
      <Carousel>
        <CarouselContent>
          {serviceContent.map(item => (
            <CarouselItem
              key={item.id}
              className='basis-full sm:basis-1/2 lg:basis-1/3 cursor-grab'
            >
              <div className='card-box h-full rounded-2xl bg-white/10 p-10'>
                <div className='card-icon py-5'>
                  <img
                    src={item.icon}
                    alt=''
                    aria-hidden='true'
                    className='w-[100px]'
                  />
                </div>

                <div className='card-icon-title'>
                  <h4>{item.title}</h4>
                </div>

                <div className='card-paragraph'>
                  <p>{item.paragraph}</p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className='absolute top-[-29px] right-[56px] carousel-my-space cursor-pointer'>
          <CarouselPrevious />
          <CarouselNext />
        </div>
      </Carousel>
    </section>
  )
}

export default ServiceCard
