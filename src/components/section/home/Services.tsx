import ServiceCard from '@/components/ServiceCard'

const Services = () => {
  return (
    <>
      <section className='w-full bg-(--text-color1) text-white'>
        <div className='mx-auto max-w-7xl md:px-0 px-5 md:flex flex md:flex-row flex-col justify-between items-end gap-20 py-20'>
          <div className='mt-10'>
            <h3 className='bg-blue-100 max-w-fit py-1 px-2 rounded-sm uppercase'>
              HOW WE WORK
            </h3>
            <h4 className='md:text-5xl text-5xl py-2 text-white uppercase max-w-2xl'>
              FROM YOUR FIRST IDEA TO THE FINAL IMPACT.
            </h4>
            <h4 className='uppercase md:text-lg text-2xl text-(--text-color2)'>
              FIVE STEPS. ONE CREATIVE PARTNERSHIP.
            </h4>
          </div>
          <div className='max-w-100'>
            <p>
              Every great project starts with an idea. We follow a clear,
              collaborative process to understand your needs, develop the right
              solution, and bring your advertising vision to life.
            </p>
          </div>
        </div>
        {/* Carousal */}
        <div className='mx-auto max-w-7xl pb-20'>
          <ServiceCard />
        </div>
      </section>
    </>
  )
}

export default Services
