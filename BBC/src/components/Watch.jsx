import React from 'react'
import img1 from '../assets/bbc1.webp'

const Watch = () => {
  return (
    <div className='max-w-7xl mx-auto px-6 py-3'>

      <h2 className='text-xs font-bold tracking-widest mb-4'>WATCH &gt;</h2>

      <div className='flex flex-col md:flex-row'>

        <div className='md:w-2/3'>
          <img
            src={img1}
            alt='Migration'
            className='w-full h-115 object-cover'
          />
          
        </div>

        <div className='md:w-1/3 bg-black text-white flex flex-col justify-center gap-4 p-8'>

          <h3 className='text-2xl font-bold hover:underline cursor-pointer'>
            Witnessing the world's largest mammal migration
          </h3>

          <p className='text-sm text-gray-300'>
            The Travel Show goes to Zambia's Kasanka National Park during the world's largest mammal migration.
          </p>

          <button className='border border-white text-white px-4 py-2 text-sm w-fit hover:bg-white hover:text-black transition-colors duration-200'>
            See more
          </button>

        </div>

      </div>

    </div>
  )
}

export default Watch