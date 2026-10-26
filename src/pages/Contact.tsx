import Footer from '@/components/Footer'
import FormSubmit from '@/components/FormSubmit'
import Navbar from '@/components/Navbar'

const Contact = () => {
  const social = [
    {
      name: 'Facebook',
      link: '/'
    },
    {
      name: 'Instagram',
      link: '/'
    }
  ]

  return (
    <>
      <section>
        <Navbar />
        <div className='mx-auto max-w-7xl py-5'>
          <div className='grid grid-cols-2 gap-x-8 gap-y-4'>
            <div>
              <div className='top-text'>
                <h3 className='max-w-fit rounded-sm bg-blue-100 px-2 py-1 uppercase'>
                  Talk to us
                </h3>

                <h1 className='py-2 text-7xl uppercase text-(--text-color1) md:text-7xl'>
                  Pitch us your problem
                </h1>

                <h2 className='text-2xl uppercase md:text-lg'>
                  Watch us make it vanish
                </h2>
              </div>
              <div className='middle-text pt-10'>
                <h1 className='py-2 text-7xl uppercase text-(--text-color1) md:text-4xl'>
                  Email us
                </h1>
                <p className='max-w-fit rounded-sm bg-blue-100 px-2 py-1 uppercase'>
                  Email us
                </p>
              </div>
              <div className='bottom-text pt-10'>
                <h1 className='py-2 text-7xl uppercase text-(--text-color1) md:text-4xl'>
                  Follow us
                </h1>
                {social.map(item => (
                  <>
                    <div>
                      <ul className='md:flex justify-start items-center gap-2'>
                        <li className='max-w-fit rounded-sm bg-blue-100 px-2 py-1 uppercase my-1'>
                          {item.name}
                        </li>
                      </ul>
                    </div>
                  </>
                ))}
              </div>
            </div>
            <div>
              <h3 className='max-w-fit md:text-4xl py-1 uppercase'>
                Book a free call
              </h3>
              <div>
                <FormSubmit/>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </section>
    </>
  )
}

export default Contact
