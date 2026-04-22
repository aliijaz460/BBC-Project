import React from 'react'
import img1 from '../assets/bbc2.webp'
const InHistory = () => {
  return (
    <div className='max-w-7xl px-6 py-6 mx-auto'>
      <h3 className='text-[15px] leading-[20px] font-extrabold uppercase no-underline tracking-[0.75px] text-[rgb(32,34,36)] '>In History &gt; </h3>

      <div className='flex flex-col md:flex-row gap-8'>

        <div className='md:w-1/3 flex flex-col justify-center gap-5'>
           <h3 className='text-3xl font-bold leading-snug hover:underline cursor-pointer'>
            Is AI making us forget how to think?
          </h3>

          <p className='text-sm text-gray-600'>
            As large language models take over more and more cognitive tasks,
            researchers are warning this mental outsourcing comes with a cost.
          </p>

          <button className='border border-black px-4 py-2 text-sm w-fit hover:bg-black hover:text-white transition-colors duration-200'>
            See more
          </button>
        </div>

        <div className='md:w-2/3'>
        <img
        src={img1}
        alt='AI protest'
        className='w-full object-cover'
        />

        </div>

        

      </div>



    </div>
  )
}

export default InHistory
