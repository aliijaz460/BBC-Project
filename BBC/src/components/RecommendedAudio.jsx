import React, { useRef } from "react";

import img1 from "../assets/bbc4.webp";
import img2 from "../assets/bbc5.webp";
import img3 from "../assets/bbc6.webp";
import img4 from "../assets/bbc5.webp";
import img5 from "../assets/bbc4.webp";
import img6 from "../assets/bbc5.webp";
import img7 from "../assets/bbc6.webp";
import img8 from "../assets/bbc4.webp";

import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
const audioCards = [
  {
    id: 1,
    image: img1,
    category: "The Global Story",
    title: " what happened in Gaza?",
    duration: "27 mins",
  },
  {
    id: 2,
    image: img2,
    category: "Global News Podcast",
    title: "US seizes Iranian-flagged",
    duration: "30 mins",
  },
  {
    id: 3,
    image: img3,
    category: "Witness History",
    title: "The race to save wildlife ",
    duration: "11 mins",
  },
  {
    id: 4,
    image: img4,
    category: "The Documentary Podcast",
    title: "The Last Dance",
    duration: "59 mins",
  },
  {
    id: 5,
    image: img5,
    category: "World of Secrets",
    title: "1. Love story",
    duration: "34 mins",
  },
  {
    id: 6,
    image: img6,
    category: "The Interview",
    title: "Arlo Parks, singer-song",
    duration: "23 mins",
  },
  {
    id: 7,
    image: img7,
    category: "Business Daily",
    title: "Getting good of the Earth",
    duration: "15 mins",
  },
  {
    id: 8,
    image: img8,
    category: "Business Daily",
    title: "Getting good of the Earth",
    duration: "15 mins",
  },
];

const RecommendedAudio = () => {
  const sliderRef = useRef(null);
  const LeftScrool = () => {
    sliderRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };
  const RightScrool = () => {
    sliderRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="px-6 py-2 max-w-7xl mx-auto border-b-2 ">
      
      <div className="flex justify-between items-center">
        <h2 className="text-[15px] leading-[20px] font-extrabold uppercase no-underline tracking-[0.75px] text-[rgb(32,34,36)] font-['BBC_Reith_Sans',sans-serif] mb-14">RECOMMENDED AUDIO &gt; </h2>

        <div className="flex gap-3 ml-auto">
          <button
            onClick={LeftScrool}
            className="text-xl font-bold hover:bg-gray-500 px-2 py-1"
          >
            <FaChevronLeft/>
          </button>
          <button
            onClick={RightScrool}
            className="text-xl font-bold hover:bg-gray-500 px-2 py-1"
          >
            <FaChevronRight/>
          </button>
        </div>
      </div>

      <div
        ref={sliderRef}
        className="flex gap-4 overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden"
      >
        {audioCards.map((card) => (
          <div key={card.id} className="min-w-[178px] max-w-[178px]">
            <div>
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-45 object-cover mb-1"
              />
            </div>

            <p className="text-[12px] leading-[16px] font-normal tracking-normal mb-1 text-[rgb(84,86,88)] mb-1">{card.category}</p>

            <h3 className="text-[14px] leading-[18px] font-medium tracking-[-0.28px] mb-11 hover:underline">
              {card.title}
            </h3>

            <div className="flex items-center gap-2 mb-11 text-xs text-gray-600">
              <span>🔖</span>
              <span className="font-medium">Save</span>
              <span>{card.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendedAudio;
