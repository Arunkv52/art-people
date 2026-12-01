import ButtonFill from '@/components/ButtonFill'
import BgImage from '@/assets/bg-run-image.png'

const SectionVideo = () => {
  return (
    <>
      <section className='w-full  text-black'>
        <div className='mx-auto max-w-7xl md:px-0 px-5 md:flex flex md:flex-row flex-col justify-between items-end gap-20 md:py-20 py-10'>
          <div className='mt-10'>
            <h3 className='bg-blue-100 max-w-fit py-1 px-2 rounded-sm uppercase'>
              OUR SERVICES
            </h3>
            <h4 className='md:text-5xl text-5xl py-2 text-(--text-color1) uppercase max-w-2xl'>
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
            <div className='py-5'>
              <ButtonFill text='File for me' />
            </div>
          </div>
        </div>
        <div className='mx-auto max-w-7xl'>
        <div>
            <img src={BgImage} alt="" />
        </div>
        </div>
      </section>
    </>
  )
}

export default SectionVideo
