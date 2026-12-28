
import React from 'react'
import { assets } from '../assets/assets.js'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex flex-row items-center justify-between w-full py-5 font-medium'>

      {/* Logo - Left Side */}
      <img src={assets.logo2} className='w-36' alt="logo" />

      {/* Navigation Links - Right Side */}
      <ul className='hidden gap-5 text-sm text-gray-700 sm:flex'>

        <NavLink to='/' className='flex flex-col items-center gap-1'>
          <p>Home</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700' />
        </NavLink>

        <NavLink to='/collection' className='flex flex-col items-center gap-1'>
          <p>Collections</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700' />
        </NavLink>

        <NavLink to='/about' className='flex flex-col items-center gap-1'>
          <p>About</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700' />
        </NavLink>

        <NavLink to='/contact' className='flex flex-col items-center gap-1'>
          <p>Contact</p>
          <hr className='w-2/4 border-none h-[1.5px] bg-gray-700' />
        </NavLink>

      </ul>

      <div className='flex items-center gap-6'>
        <img src={assets.search_icon} classname='w-5 cursor-pointer ' alt="search icon"/>
        <div className='relative group'>
          <img src={assets.profile_icon} className='w-5 cursor-pointer' alt="profile_icon"/>
        </div>
      </div>

    </div>
  )
}

export default Navbar
