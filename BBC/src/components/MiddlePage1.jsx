// import React from 'react'
// import NewsCard from "../components/newscard";
// import img from '../assets/bbc3.webp';
// import SmallNews from "../components/SmallNews";

// const MiddlePage1 = () => {
//   return (
//      <div className="grid grid-cols-12 gap-6 px-32 py-6 border-b">
    
//             <div className="col-span-3">
//               <NewsCard />
//             </div>
    
//             <div className="col-span-6">
              // <img src={img} alt="img" className="h-90 w-full" />
              // <h1 className="text-3xl font-bold mt-4">
              //   <span className="text-red-600">● LIVE</span> Israel and Lebanon ceasefire
              // </h1>
    
              // <p className="text-gray-600 mt-2">
              //   Iran's foreign minister says the Strait of Hormuz is "completely open" to commercial ships for the remainder of the ceasefire Donald Trump posts on Truth Social - moments later, he says the US naval blockade of Iranian ports will continue until a peace deal is agreed
              // </p>
//             </div>
//             <div className="col-span-3">
//             <SmallNews/>
//             </div>
//             </div>
    
    
//   )
// }

// export default MiddlePage1

import NewsCard from './NewsCard'
import { leftCards, rightCards } from './NewsData'
import img from '../assets/bbc3.webp';

const MiddlePage1 = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-3 border-b-2">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

        <div className="md:col-span-3 flex flex-col gap-4">
          {leftCards.map((card) => (
            <NewsCard key={card.id} {...card} />
          ))}
        </div>

        <div className="md:col-span-6">
<img src={img} alt="img" className="h-90 w-full" />
              <h1 className="text-3xl font-bold mt-4">
                <span className="text-red-600">● LIVE</span> Israel and Lebanon ceasefire
              </h1>
    
              <p className="text-gray-600 mt-2">
                Iran's foreign minister says the Strait of Hormuz is "completely open" to commercial ships for the remainder of the ceasefire Donald Trump posts on Truth Social - moments later, he says the US naval blockade of Iranian ports will continue until a peace deal is agreed
              </p>     
                 </div>

        <div className="md:col-span-3 flex flex-col gap-4">
          {rightCards.map((card) => (
            <NewsCard key={card.id} {...card} />
          ))}
        </div>

      </div>
    </div>
  )
}

export default MiddlePage1