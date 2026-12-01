import ButtonFill from '@/components/ButtonFill'


const SectionVideo = () => {
  return (
    <>
      <section className='w-full  text-black'>
        <div className='mx-auto max-w-7xl md:px-0 px-5 md:flex flex md:flex-row flex-col justify-between items-start gap-20 md:py-20 py-10'>
          <div className='md:mt-10 mt-5'>
            <h3 className='bg-blue-100 max-w-fit py-1 px-2 rounded-sm uppercase'>
              OUR SERVICES
            </h3>
            <h4 className='md:text-5xl text-5xl py-2 text-(--text-color1) uppercase max-w-2xl'>
              WE TURN CREATIVE IDEAS INTO POWERFUL ADVERTISING.
            </h4>
            <h4 className='uppercase md:text-lg text-2xl text-(--text-color2)'>
              MAKING YOUR BRAND VISIBLE. MAKING EVERY IMPRESSION COUNT.
            </h4>
          </div>
          <div className='max-w-100'>
            <p>
              From mobile van campaigns and outdoor advertising to creative
              signage, printing, and wall wrapping, we deliver solutions that
              help businesses stand out. We combine creative thinking with
              professional execution to bring your brand closer to the right
              audience.
            </p>
            <div className='py-5'>
              <ButtonFill text='Speak with us' link='/contact'/>
            </div>
          </div>
        </div>
        
      </section>
    </>
  )
}

export default SectionVideo
