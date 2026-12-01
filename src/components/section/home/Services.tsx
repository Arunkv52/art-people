import ServiceCard from '@/components/ServiceCard'



const Services = () => {
  return (
    <>
      <section className='w-full bg-(--text-color1) text-white'>
        <div className='mx-auto max-w-7xl md:px-0 px-5 md:flex flex md:flex-row flex-col justify-between items-end gap-20 py-20'>
          <div className='mt-10'>
            <h3 className='bg-blue-100 max-w-fit py-1 px-2 rounded-sm uppercase'>
              OUR SERVICES
            </h3>
            <h4 className='md:text-5xl text-7xl py-2 text-white uppercase max-w-2xl'>
              We handle more than the Tax Man can throw
            </h4>
            <h4 className='uppercase md:text-lg text-2xl text-(--text-color2)'>
              You become financially resilient
            </h4>
          </div>
          <div className='max-w-100'>
            <p>
              Onboarding. Quarterly Reports. Annual Accounts & Corporation Tax.
              VAT. Payroll & Pensions. Self Assessment. The3Key knows what the
              Tax Man wants and plans for every move he may make.
            </p>
          </div>
        </div>
        {/* Carousal */}
        <div className='mx-auto max-w-7xl pb-20'>
          <ServiceCard/>
        </div>
      </section>
    </>
  )
}

export default Services
