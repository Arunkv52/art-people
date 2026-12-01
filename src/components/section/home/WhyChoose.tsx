import ButtonOutline from '@/components/ButtonOutline'

const WhyChoose = () => {
  return (
    <>
      <section className='w-full bg-(--text-color1) text-white min-h-screen py-20'>
        <div className='mx-auto max-w-7xl md:px-0 px-5 py-10'>
          <div className='mt-10 flex flex-col justify-center items-center'>
            <h3 className='bg-blue-100 max-w-fit py-1 px-2 rounded-sm uppercase'>
              WHY CHOOSE us
            </h3>
            <h4 className='md:text-5xl text-5xl py-2 text-white uppercase text-center max-w-2xl'>
              Numbers aren't for you
            </h4>
            <h4 className='uppercase md:text-lg text-2xl text-(--text-color2)'>
              Bespoke accounting for creatives
            </h4>
            <div className='py-5'>
              <ButtonOutline text='Meet the team' />
            </div>
          </div>
        </div>
        {/* 4 box */}
        <div className='mx-auto max-w-7xl md:px-0 px-5'>
          <div className='md:grid grid md:grid-cols-4 grid-cols-1 gap-0.5'>
            <div className='choose-layout-box border border-(--text-color2) max-w-fit p-10 rounded-xl rotate-[-1deg]'>
              <div className='choose-layout-title'>
                <h4 className='text-(--text-color2) text-2xl py-2'>
                  We Speak Creative
                </h4>
                <p>We encounter and resolve your challenges every day.</p>
              </div>
            </div>
             <div className='choose-layout-box border border-(--text-color2) max-w-fit p-10 rounded-xl rotate-2'>
              <div className='choose-layout-title'>
                <h4 className='text-(--text-color2) text-2xl py-2'>
                  We Speak Creative
                </h4>
                <p>We encounter and resolve your challenges every day.</p>
              </div>
            </div>
             <div className='choose-layout-box border border-(--text-color2) max-w-fit p-10 rounded-xl rotate-[-3deg]'>
              <div className='choose-layout-title'>
                <h4 className='text-(--text-color2) text-2xl py-2'>
                  We Speak Creative
                </h4>
                <p>We encounter and resolve your challenges every day.</p>
              </div>
            </div>
             <div className='choose-layout-box border border-(--text-color2) max-w-fit p-10 rounded-xl rotate-[-2deg]'>
              <div className='choose-layout-title'>
                <h4 className='text-(--text-color2) text-2xl py-2'>
                  We Speak Creative
                </h4>
                <p>We encounter and resolve your challenges every day.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default WhyChoose
