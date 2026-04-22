
import React from 'react'
import logo from '../assets/BBC-Logo.png';

const Header = () => {
  return (
    <div className="flex justify-between items-center px-2 md:px-5 border-b border-gray-200">
      <div className="flex items-center text-xl">
        <span className="cursor-pointer">☰</span>
        <span className="cursor-pointer hidden md:inline">Q</span>
      </div>

      <img src={logo} alt="BBC Logo" className="h-10 md:h-20 ml-39" />

      <div className="flex items-center gap-1">

        <span className="md:hidden text-2xl cursor-pointer">👤</span>

        <button className="hidden md:block bg-black text-white px-4 py-2 text-sm font-medium">
          Register
        </button>
        <button className="hidden md:block px-5 py-2 font-medium hover:bg-black hover:text-white">
          Sign In
        </button>

      </div>

    </div>
  )
}

export default Header