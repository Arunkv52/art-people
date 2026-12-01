import ButtonOutline from '@/components/ButtonOutline'

const ContactBanner = () => {
  return (
    <>
      <section className='w-full bg-(--text-color1) text-white md:min-h-screen'>
        <div className='mx-auto max-w-4xl md:px-0 px-5'>
          <div className='mx-auto w-full max-w-4xl px-5 md:px-0'>
            {/* Decorative SVG (scales with the screen) */}
            <div className='mx-auto w-full max-w-147.5 md:mx-0 md:ml-30'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                viewBox='0 0 590 198'
                fill='none'
                className='h-auto w-full'
                aria-hidden='true'
                focusable='false'
              >
                <g clipPath='url(#clip0_3199_135681)'>
                  <path
                    d='M102.732 20.4129L102.782 20.9524L92.9202 118.3L127.261 173.562L73.1973 123.425L73.5563 23.8793L54.7508 118.67L90.7265 196.988L34.659 120.498L50.543 27.5454L18.7651 107.322L30.4512 188.207L0.498047 107.322L39.2258 -31.0132H132.735L143.703 42.1801L115.575 109.52L121.049 41.0813C121.049 41.0813 109.592 32.9098 109.123 18.5948L109.014 18.395C106.65 19.7836 104.447 20.2831 102.732 20.4129Z'
                    fill='white'
                  />
                  <path
                    d='M102.782 20.9524L92.9202 118.3L127.261 173.562L73.1973 123.425L73.5563 23.8793L54.7508 118.67L90.7265 196.988L34.659 120.498L50.543 27.5454L18.7651 107.322L30.4512 188.207L0.498047 107.322L39.2258 -31.0132H132.735L143.703 42.1801L115.575 109.52L121.049 41.0813C121.049 41.0813 109.592 32.9098 109.123 18.5948'
                    stroke='#082620'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M99.2129 20.1732C99.2129 20.1732 100.599 20.5827 102.733 20.4129C104.448 20.283 106.651 19.7836 109.014 18.395C109.982 17.8356 110.979 17.1264 111.986 16.2273'
                    stroke='#082620'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M480.986 18.395C483.349 19.7836 485.553 20.2831 487.268 20.4129L487.218 20.9524L497.08 118.3L462.739 173.562L516.803 123.425L516.444 23.8793L535.249 118.67L499.273 196.988L555.341 120.498L539.457 27.5454L571.235 107.322L559.549 188.207L589.502 107.322L550.774 -31.0132H457.265L446.297 42.1801L474.425 109.52L468.951 41.0813C468.951 41.0813 480.408 32.9098 480.877 18.5948L480.986 18.395Z'
                    fill='white'
                  />
                  <path
                    d='M487.218 20.9524L497.08 118.3L462.739 173.562L516.803 123.425L516.444 23.8793L535.249 118.67L499.273 196.988L555.341 120.498L539.457 27.5454L571.235 107.322L559.549 188.207L589.502 107.322L550.774 -31.0132H457.265L446.297 42.1801L474.425 109.52L468.951 41.0813C468.951 41.0813 480.408 32.9098 480.877 18.5948'
                    stroke='#082620'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                  <path
                    d='M490.789 20.1732C490.789 20.1732 489.403 20.5827 487.269 20.4129C485.554 20.283 483.35 19.7836 480.987 18.395C480.02 17.8356 479.023 17.1264 478.016 16.2273'
                    stroke='#082620'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </g>
                <defs>
                  <clipPath id='clip0_3199_135681'>
                    <rect
                      width='590'
                      height='229'
                      fill='white'
                      transform='translate(0 -31.5127)'
                    />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
          <div className=' flex flex-col justify-center items-center'>
            <h4 className='md:text-9xl text-5xl py-2 text-white uppercase text-center'>
              Ready to Make Your Brand Stand Out?
            </h4>
            <h4 className='uppercase md:text-lg text-2xl text-(--text-color2) text-center'>
              Let's turn your next advertising idea into something people
              notice. <br /> Tell us what you need, and let's create the right
              visibility for your business.
            </h4>
            <div className='py-5'>
              <ButtonOutline text='Start your project' link='/contact' />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ContactBanner
