// src/components/ContactIntro.tsx


const contactSteps = [
  {
    step: 'Step 1',
    heading: 'Talk to us',
    subheading: 'Where are you at and what’s keeping you up?',
    paragraph:
      'We’ve heard it all before and nothing shocks us. We’ll figure out exactly what needs fixing and how we’ll fix it together.'
  },
  {
    step: 'Step 2',
    heading: 'Talk to us',
    subheading: 'Where are you at and what’s keeping you up?',
    paragraph:
      'We’ve heard it all before and nothing shocks us. We’ll figure out exactly what needs fixing and how we’ll fix it together.'
  },
  {
    step: 'Step 3',
    heading: 'Talk to us',
    subheading: 'Where are you at and what’s keeping you up?',
    paragraph:
      'We’ve heard it all before and nothing shocks us. We’ll figure out exactly what needs fixing and how we’ll fix it together.'
  }
]

export default function ContactIntro () {
  return (
    <section className='bg-[#fdf9f3] text-[#082620]'>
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
              sm:px-8 sm:py-14
              md:gap-10 md:px-12
              lg:sticky lg:top-10 lg:min-h-[680px] lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-16 lg:border-b-0 lg:px-28 lg:py-0
            '
          >
            {/* Text */}
            <div className='flex flex-col gap-8 lg:min-h-[520px] lg:justify-between lg:gap-12'>
              <div>
                <span className='inline-flex rounded-lg bg-[#fdf9f3] px-3 py-2 text-xs font-extrabold uppercase sm:text-sm'>
                  {item.step}
                </span>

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

            {/* Illustration */}
            {/* <figure className='flex justify-center lg:justify-end'>
              <ContactIllustration className='h-auto w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[490px]' />
            </figure> */}
          </article>
        )
      })}
    </section>
  )
}