// src/components/ContactIntro.tsx
import OfflineImg from '../../../assets/offline.jpg'
import DigitalImg from '../../../assets/digital.jpg'
import BrandImg from '../../../assets/brand.jpg' 




const contactSteps = [
  {
    step: 'Step 1',
    heading: 'Offline Advertising',
    subheading: 'TAKE YOUR BRAND BEYOND THE SCREEN.',
    paragraph: `Make your brand impossible to miss with creative offline advertising solutions. From mobile van campaigns and eye-catching signage to large-format printing and wall wrapping, we help your business reach audiences where they live, work, and connect.`,
    image: OfflineImg,
    alt: 'Offline advertising campaign'
  },
  {
    step: 'Step 2',
    heading: 'Digital Experience',
    subheading: 'CREATE A DIGITAL PRESENCE THAT WORKS.',
    paragraph:
      'Build meaningful connections with your audience through engaging digital experiences. We combine creative design, modern technology, and strategic digital marketing to help your brand attract attention and grow online.',
    image: DigitalImg,
    alt: 'Digital experience'
  },
  {
    step: 'Step 3',
    heading: 'Brand Consulting',
    subheading: 'BUILD A BRAND PEOPLE REMEMBER.',
    paragraph: `A strong brand is more than a logo. It's the identity, personality, and experience people associate with your business. We help shape your brand through strategic thinking, creative direction, and consistent visual communication.`,
    image: BrandImg,
    alt: 'Brand consulting'
  }
]

export default function ContactIntro () {
  return (
    <section className='bg-[#fdf9f3] text-[#082620]' id='services'>
      {contactSteps.map((item, index) => {
        const titleId = `contact-title-${index}`
        const Heading = index === 0 ? 'h1' : 'h2'

        return (
          <article
            key={`${item.step}-${index}`}
            aria-labelledby={titleId}
            className='
              grid grid-cols-1 items-center gap-8
              border-b border-[#082620]/10 bg-white
              px-5 py-10
              sm:px-10 sm:py-14
              md:gap-10 md:px-12
              lg:sticky lg:top-10 lg:min-h-170 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-16 lg:border-b-0 lg:px-28 lg:py-0
            '
          >
            {/* Text */}
            <div className='flex flex-col gap-8 lg:min-h-130 lg:justify-between lg:gap-12'>
              <div>
                <Heading
                  id={titleId}
                  className='mt-4 max-w-2xl font-[Impact] text-4xl uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl'
                >
                  {item.heading}
                </Heading>

                <p className='mt-4 max-w-xl font-[Impact] text-lg uppercase leading-snug sm:mt-5 sm:text-xl lg:text-2xl'>
                  {item.subheading}
                </p>
              </div>

              <p className='max-w-xl text-base leading-relaxed sm:text-lg'>
                {item.paragraph}
              </p>
            </div>

            {/* Image */}
            <div className='flex justify-center lg:justify-end'>
              <div className='w-full max-w-[320px] sm:max-w-105 lg:max-w-122.5'>
                <img
                  src={item.image}
                  alt={item.alt}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className='h-auto w-full rounded-2xl object-cover'
                />
              </div>
            </div>
          </article>
        )
      })}
    </section>
  )
}