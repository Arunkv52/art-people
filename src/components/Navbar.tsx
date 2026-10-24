import { useState } from 'react'
import { Link } from 'react-router'
import { FaBars, FaXmark, FaAngleRight } from 'react-icons/fa6'

import Logo from '../assets/Art_People_Logo.png'
import ButtonOutline from './ButtonOutline'
import ButtonFill from './ButtonFill'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const Menu = [
    { name: 'Services', link: '/services' },
    { name: 'Company', link: '/company' },
    { name: 'Resources', link: '/resources' }
  ]

  return (
    <>
      <nav className='w-full bg-white relative z-40 md:px-0 px-4'>
        <div className='flex justify-between items-center max-w-7xl mx-auto py-3'>
          <div className='flex justify-start items-center gap-10'>
            {/* Logo */}
            <Link to='/' onClick={() => setIsOpen(false)}>
              <img src={Logo} alt='Art People Logo' className='w-37.5' />
            </Link>

            {/* Desktop Menu */}
            <div className='hidden md:flex items-center gap-8'>
              {Menu.map(item => (
                <Link key={item.link} to={item.link} className='text'>
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            {/* Desktop Buttons */}
            <div className='hidden md:flex items-center gap-2'>
              <ButtonOutline text='View Pricing' />
              <ButtonFill text='Talk to us' />
            </div>
          </div>

          {/* Mobile Toggle */}
          <button
            type='button'
            onClick={() => setIsOpen(!isOpen)}
            className='md:hidden text-3xl text-(--primary)'
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Menu */}
      {isOpen && (
        <div className='fixed inset-0 z-50 bg-white overflow-y-auto md:hidden'>
          {/* Mobile Header */}
          <div className='sticky top-0 z-10 flex justify-between items-center px-6 py-4 bg-white border-b border-gray-200'>
            <Link to='/' onClick={() => setIsOpen(false)}>
              <img src={Logo} alt='Art People Logo' className='w-37.5' />
            </Link>

            <button
              type='button'
              onClick={() => setIsOpen(false)}
              className='text-4xl text-(--primary)'
              aria-label='Close menu'
            >
              <FaXmark />
            </button>
          </div>

          {/* Mobile Links */}
          <div className='px-6 py-6'>
            <div className='flex flex-col gap-5'>
              {Menu.map(item => (
                <Link
                  key={item.link}
                  to={item.link}
                  onClick={() => setIsOpen(false)}
                  className='flex justify-between items-center py-3 text-lg'
                >
                  {item.name}
                  <FaAngleRight className='text-gray-400' />
                </Link>
              ))}
            </div>

            {/* CTA Panel */}
            <div className='mt-5 bg-emerald-50 rounded-xl p-6 sm:p-8 text-center'>
              <h2 className='text-2xl sm:text-3xl font-bold text-(--primary) mb-5'>
                PITCH US YOUR PROBLEM
              </h2>

              <div className='md:flex md:flex-col flex flex-row gap-4'>
                <div onClick={() => setIsOpen(false)}>
                  <ButtonOutline
                    text='View pricing'
                    link='/pricing'
                    className='w-full justify-center'
                  />
                </div>

                <div onClick={() => setIsOpen(false)}>
                  <ButtonFill text='Talk to us' />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
