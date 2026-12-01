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

  // Close the mobile menu if the screen grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setIsOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const close = () => setIsOpen(false)

  return (
    <>
      {/* ───────── Top bar ───────── */}
      <nav className='sticky top-0 z-50 w-full bg-white'>
        <div className='mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 xl:px-0'>
          <div className='flex items-center gap-10'>
            <Link to='/' onClick={close} className='shrink-0'>
              <img
                src={Logo}
                alt='Art People Logo'
                className='w-32 sm:w-37.5'
              />
            </Link>

            {/* Desktop menu */}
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

          {/* Desktop button */}
          <div className='hidden items-center gap-2 md:flex'>
            <ButtonFill text='Talk to us' link='/contact' />
          </div>

          {/* Mobile toggle */}
          <button
            type='button'
            onClick={() => setIsOpen(prev => !prev)}
            className='-mr-2 p-2 text-3xl text-primary md:hidden'
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls='mobile-menu'
          >
            {isOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* ───────── Mobile full-screen menu ─────────
          Always mounted so it can animate; hidden from keyboard and
          screen readers while closed. */}
      <div
        id='mobile-menu'
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-60 flex h-dvh w-full flex-col bg-white transition-all duration-300 md:hidden ${
          isOpen
            ? 'visible translate-y-0 opacity-100'
            : 'pointer-events-none invisible -translate-y-3 opacity-0'
        }`}
      >
        {/* Header (same height as the top bar so the logo doesn't jump) */}
        <div className='flex h-16 shrink-0 items-center justify-between border-b border-gray-200 px-4 sm:px-6'>
          <Link to='/' onClick={close} className='shrink-0'>
            <img
              src={Logo}
              alt='Art People Logo'
              className='w-32 sm:w-37.5'
            />
          </Link>

          <button
            type='button'
            onClick={close}
            className='-mr-2 p-2 text-3xl text-primary'
            aria-label='Close menu'
          >
            <FaXmark />
          </button>
        </div>

        {/* Links (scrolls if the screen is short) */}
        <div className='flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-6'>
          <div className='flex flex-col'>
            {MENU.map(item => (
              <Link
                key={item.link}
                to={item.link}
                onClick={close}
                className='flex items-center justify-between border-b border-gray-100 py-4 text-lg font-medium text-primary'
              >
                {item.name}
                <FaAngleRight className='text-gray-400' />
              </Link>
            ))}
          </div>
        </div>

        {/* CTA pinned to the bottom, respects the iPhone home bar */}
        <div className='shrink-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 sm:px-6'>
          <div className='rounded-xl bg-emerald-50 p-5 text-left sm:p-8'>
            <h2 className='mb-4 font-bold text-primary text-3xl'>
              PITCH US YOUR PROBLEM
            </h2>

            <div onClick={close}>
              <ButtonFill text='Talk to us' link='/contact' />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar