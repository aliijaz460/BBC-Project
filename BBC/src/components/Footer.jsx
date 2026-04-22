import React from 'react'
import logo from '../assets/BBC-Logo.png'
const Footer = () => {
    const navLinks = [
    "Home", "News", "Sport", "Business", "Technology",
    "Health", "Culture", "Arts", "Travel", "Earth",
    "Audio", "Video", "Live", "Weather", "BBC Shop", "BritBox"
  ]

  const legalLinks = [
    "Terms of Use", "Subscription Terms", "About the BBC",
    "Privacy Policy", "Cookies", "Accessibility Help",
    "Contact the BBC", "Advertise with us",
    "Do not share or sell my info", "BBC.com Help & FAQs",
    "Content Index"
  ]

  const socialLinks = [
    { id: 1, icon: "𝕏", label: "Twitter" },
    { id: 2, icon: "f", label: "Facebook" },
    { id: 3, icon: "◎", label: "Instagram" },
    { id: 4, icon: "♪", label: "TikTok" },
    { id: 5, icon: "in", label: "LinkedIn" },
    { id: 6, icon: "▶", label: "You tube" },
  ]

  return (
    
    <footer className='max-w-7xl mx-auto px-6 py-10 border-b-2 border-gray-300'>
          <div className='border border-black-800 mt-20'></div>

    <div className='flex mb-6'>
      <img src={logo} alt='BBC Logo' className='h-15'/>
    </div>

    <div className='flex flex-wrap gap-x-4 gap-y-2 mb-6'>
        {navLinks.map((link)=>(
            <span key={link} className='text-sm cursor-pointer hover:underline'>
                {link}
            </span>
        ))}
        
    </div>

      <button className='flex items-center gap-2 border border-gray-300 px-4 py-2 text-black mb-6 hover:bg-gray-100'>
        BBC in other languages ▾
      </button>

      <div className='border-t border-gray-300 my-4'></div>

<div className='flex items-center gap-4 mb-4'>
        <span className='text-sm font-medium'>Follow BBC on:</span>
        {socialLinks.map((s) => (
          <span key={s.id} className='text-sm cursor-pointer hover:border border-black w-7 h-7 flex items-center justify-center'>
            {s.icon}
          </span>
        ))}
      </div>
 <div className='flex flex-wrap gap-x-4 gap-y-1 mb-4'>
        {legalLinks.map((link) => (
          <span key={link} className='text-xs text-gray-600 cursor-pointer hover:underline'>
            {link}
          </span>
        ))}
      </div>

      <span className='text-xs text-gray-600 cursor-pointer hover:underline block mb-4'>
        Set Preferred Source
      </span>

      <p className='text-xs text-gray-600'>
        Copyright 2026 BBC. All rights reserved. The BBC is not responsible for the content of external sites.{' '}
        <span className='font-bold cursor-pointer hover:underline'>
          Read about our approach to external linking.
        </span>
      </p>

      

    </footer>
  )
}

export default Footer
