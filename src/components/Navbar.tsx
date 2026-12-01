import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { FaBars, FaXmark, FaAngleRight } from 'react-icons/fa6'

import Logo from '../assets/Art_People_Logo.png'

import ButtonFill from './ButtonFill'

// "/#about" so the links also work when you are on another page (e.g. /contact)
const MENU = [
  { name: 'About', link: '/#about' },
  { name: 'Work with', link: '/#work' },
  { name: 'Why Choose', link: '/#whychoose' },
  { name: 'Our Services', link: '/#services' }
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  // Scroll to the section after navigating to /#something
  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.slice(1)
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }, 50)
    return () => window.clearTimeout(timer)
  }, [location])

  // Lock page scroll while the mobile menu is open, close on Escape
  useEffect(() => {
    if (!isOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen])

  return (
    <>
      <nav className='sticky top-0 z-50 w-full bg-white px-4 md:px-0'>
        <div className='mx-auto flex max-w-7xl items-center justify-between py-3'>
          <div className='flex items-center justify-start gap-10'>
            {/* Logo */}
            <Link to='/' onClick={() => setIsOpen(false)}>
              <img src={Logo} alt='Art People Logo' className='w-37.5' />
            </Link>

            {/* Desktop Menu */}
            <div className='hidden items-center gap-6 md:flex'>
              {MENU.map(item => (
                <Link
                  key={item.link}
                  to={item.link}
                  className='font-medium text-primary transition-colors hover:text-primary/70'
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop Button */}
          <div className='hidden items-center gap-2 md:flex'>
            <ButtonFill text='Talk to us' link='/contact' />
          </div>

          {/* Mobile Toggle */}
          <button
            type='button'
            onClick={() => setIsOpen(prev => !prev)}
            className='text-3xl text-primary md:hidden'
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Menu */}
      {isOpen && (
        <div className='fixed inset-0 z-50 overflow-y-auto bg-white md:hidden'>
          {/* Mobile Header */}
          <div className='sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4'>
            <Link to='/' onClick={() => setIsOpen(false)}>
              <img src={Logo} alt='Art People Logo' className='w-37.5' />
            </Link>

            <button
              type='button'
              onClick={() => setIsOpen(false)}
              className='text-4xl text-primary'
              aria-label='Close menu'
            >
              <FaXmark />
            </button>
          </div>

          {/* Mobile Links */}
          <div className='px-6 py-6'>
            <div className='flex flex-col gap-2'>
              {MENU.map(item => (
                <Link
                  key={item.link}
                  to={item.link}
                  onClick={() => setIsOpen(false)}
                  className='flex items-center justify-between border-b border-gray-100 py-3 text-lg'
                >
                  {item.name}
                  <FaAngleRight className='text-gray-400' />
                </Link>
              ))}
            </div>

            {/* CTA Panel */}
            <div className='mt-6 rounded-xl bg-emerald-50 p-6 text-center sm:p-8'>
              <h2 className='mb-5 text-2xl font-bold text-primary sm:text-3xl'>
                PITCH US YOUR PROBLEM
              </h2>

              <div onClick={() => setIsOpen(false)}>
                <ButtonFill text='Talk to us' link='/contact' />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar