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
    },
    {
      name: 'Twitter',
      link: '/'
    }
  ]

  return (
    <>
      <section>
        <Navbar />
        <div className='md:mx-auto md:max-w-7xl max-w-full py-5'>
          <div className='md:grid grid md:grid-cols-2 grid-cols-1 md:gap-x-8 gap-x-5 gap-y-4 md:px-0 px-5'>
            <div>
              <div className='top-text'>
                <h3 className='max-w-fit rounded-sm bg-blue-100 md:px-2 py-1 uppercase'>
                  TALK TO OUR TEAM
                </h3>

                <h1 className='py-2 md:text-6xl text-4xl uppercase text-(--text-color1) '>
                  HAVE AN IDEA? WE'RE READY TO BRING IT TO LIFE.
                </h1>

                <h2 className='text-2xl md:text-lg'>
                 Let's create something great together
                </h2>
              </div>
              <div className='middle-text pt-10'>
                <h1 className='py-2 md:text-6xl text-4xl uppercase text-(--text-color1)'>
                  Email us
                </h1>
                <p className='max-w-fit rounded-sm bg-blue-100 px-2 py-1'>
                 <a href="mailto:admin@artpeople.in">admin@artpeople.in</a>
                </p>
              </div>
              <div className='bottom-text pt-10'>
                <h1 className='py-2 md:text-6xl text-4xl uppercase text-(--text-color1)'>
                  Follow us
                </h1>
                {social.map(item => (
                  <>
                    <div>
                      <ul className='md:flex flex  justify-start items-center gap-2'>
                        <li className='max-w-fit rounded-sm bg-blue-100 px-2 py-1 my-1'>
                          {item.name}
                        </li>
                      </ul>
                    </div>
                  </>
                ))}
              </div>
            </div>
            <div className='md:py-0 py-10'>
              <h3 className='max-w-fit md:text-4xl text-4xl py-1 uppercase'>
                LET'S START A CONVERSATION.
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
