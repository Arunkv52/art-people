import ButtonFill from '../components/ButtonFill'
import ButtonOutline from '../components/ButtonOutline'
import CardScroll from '../components/CardScroll'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import { FaCheckCircle } from 'react-icons/fa'
import Services from '../components/section/home/Services'
import WhyChoose from '@/components/section/home/WhyChoose'
import SectionVideo from '@/components/section/home/SectionVideo'
import ContactBanner from '@/components/section/home/ContactBanner'
import ContactIntro from '@/components/section/home/ContactIntro'
import HeroImg from '@/assets/art-people.png'

const Home = () => {
  return (
    <>
      <main>
        <section>
          <Navbar />
        </section>

        <section>
          <div className='mx-auto max-w-7xl md:px-0 px-5'>
            <div className='mt-10'>
              <h3 className='bg-blue-100 max-w-fit py-1 px-2 rounded-sm uppercase'>
                WE MAKE YOUR BRAND HARD TO MISS
              </h3>
              <h1 className='md:text-9xl text-6xl py-2 text-(--text-color1) uppercase'>
                We Don't Just Advertise. We Create Impact.
              </h1>
              <h2 className='uppercase md:text-4xl text-2xl'>
                We Create Attention. You Gain Customers.
              </h2>
              {/* Svg icons */}
              <div className='md:absolute  md:top-50 top-80 md:right-40 hero-img'>
                <img src={HeroImg} alt="" />
              </div>
            </div>
            <div className='mt-10 max-w-lg'>
              <p className='py-5'>
                We bring brands to life through innovative advertising solutions
                that connect, engage, and inspire. From mobile campaigns and
                signage to digital marketing and brand promotions, we create
                visibility that turns into measurable results.
              </p>
              <div className='md:flex flex justify-start items-center gap-2'>
                <ButtonFill text='Explore here' link='/#services' />
                <ButtonOutline text='Talk to us'link='/contact' />
              </div>
            </div>
          </div>
        </section>

        {/* 3 colums */}
        <section id='about'>
          <div className='mx-auto max-w-7xl md:my-30 my-0 md:px-0 px-4 md:pt-20 pt-20 md:pb-10 pb-0' >
            <div>
              <h3 className='bg-blue-100 max-w-fit py-1 px-2 rounded-sm uppercase'>
                OUR STORY
              </h3>
              <h2 className='uppercase md:text-4xl text-5xl text-(--text-color1) py-5'>
                BUILT ON CREATIVITY. DRIVEN BY IDEAS. INSPIRED BY IMPACT.
              </h2>
              <div className='md:max-w-4xl max-w-full'>
                <p>
                  Art People was created with a simple vision to help businesses
                  make their presence seen and their brands remembered.
                </p>
                <p className='py-2'>
                  We see advertising as more than just promotion. It's about
                  creating meaningful connections between brands and people.
                  Whether it's a moving advertising campaign, an eye-catching
                  storefront, a creative wall transformation, or a digital
                  promotion, we believe every space and every platform has the
                  potential to tell a brand's story.
                </p>
                <p>
                  That's why we approach every project with fresh ideas,
                  attention to detail, and a commitment to delivering solutions
                  that make a difference.
                </p>
              </div>
            </div>
            <div className='md:grid grid md:grid-cols-3 grid-cols-1 md:gap-15 gap-5 md:mt-20 mt-10'>
              <div className='bg-red-50 max-w-full py-2 md:px-8 px-3'>
                <h3 className='flex justify-start items-start gap-2 text-lg'>
                  <FaCheckCircle /> Creative Thinking: We bring fresh perspectives and original ideas to every project.
                </h3>
              </div>
              <div className='bg-red-50 max-w-full py-2 md:px-8 px-3'>
                <h3 className='flex justify-start items-start gap-2 text-lg'>
                  <FaCheckCircle /> Customized Solutions: Every brand is different, and our approach reflects that.
                </h3>
              </div>
              <div className='bg-red-50 max-w-full py-2 md:px-8 px-3'>
                <h3 className='flex justify-start items-start gap-2 text-lg'>
                  <FaCheckCircle /> Quality Execution: We focus on delivering professional results with attention to detail.
                </h3>
              </div>
            </div>
          </div>
        </section>

        {/* Who We Are */}
        <section id='work'>
          <CardScroll />
        </section>

        {/* work with */}
        <section>
          <Services />
        </section>

        {/* Why choose us */}
        <section>
          <WhyChoose />
        </section>

        {/* Services */}
        <section>
          <SectionVideo />
        </section>

        {/* Contact Intro */}
        <section>
          <ContactIntro />
        </section>

        {/* Before contact */}
        <section>
          <ContactBanner />
        </section>

        {/* Footer */}
        <section>
          <Footer />
        </section>
      </main>
    </>
  )
}

export default Home
