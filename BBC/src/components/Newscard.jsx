// import React from 'react'
// import img1 from "../assets/bbc1.webp";
// import img2 from "../assets/bbc2.webp";

// const NewsCard = () => {
//   return (
//      <div>
//       <img src={img1} alt='img1' className='h-45 w-full' />

//       <h2 className="font-bold mt-2">
//         What we know about the Israel-Lebanon ceasefire
//       </h2>

//       <p className="text-sm text-gray-600">
//          A 10-day truce between the two countries is now in effect. The cost of a barrel of Brent crude fell to $88 dollars a barrel, having been above $98 earlier on Friday.      </p>

//       <p className="text-xs text-gray-400 mt-1 py-5">
//         4 hrs ago | World
//       </p>

//       <img src={img2} alt='img2' className='h-45 w-full' />

//       <h2 className="font-bold mt-2">
//         Singer D4vd arrested on suspicion of murdering teenage girl
//       </h2>

//       <p className="text-sm text-gray-600">
//         The remains of 14-year-old were found in the singer's car last year  </p>

//       <p className="text-xs text-gray-400 mt-1">
//         4 hrs ago | US & Canada
//       </p>
//     </div>
    
//   )
// }

// export default NewsCard

const NewsCard = ({ image, title, description, time, category }) => {
  return (
    <div className="pb-4 border-b border-gray-200">

      {image && (
        <img src={image} alt={title} className="w-full h-44 object-cover mb-2" />
      )}


      <h3 className="text-[rgb(32,34,36)] font-medium text-[18px] leading-[22px] tracking-[-0.36px] mb-3 hover:underline cursor-pointer mb-1">
        {title}
      </h3>

      <p className="font-medium text-[14px] leading-[18px] tracking-normal text-[rgb(37, 35, 35)] block mb-4">{description}</p>

      <p className="text-xs text-gray-500">
        {time} | {category}
      </p>

    </div>
  )
}

export default NewsCard