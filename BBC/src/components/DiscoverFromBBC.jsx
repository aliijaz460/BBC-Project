import { useRef } from "react";

import img1 from "../assets/bbc4.webp";
import img2 from "../assets/bbc5.webp";
import img3 from "../assets/bbc6.webp";
import img4 from "../assets/bbc4.webp";
import img5 from "../assets/bbc5.webp";

const watchCards = [
  {
    id: 1,
    image: img1,
    title:
      "'Every parent's nightmare' - What we learned from the charges against D4vd",
    description:
      "BBC's Shaimaa Khalil reports from Los Angeles as singer David Burke pleads not guilty to the murder of 14-year-old Celeste Rivas Hernandez.",
    category: "US & Canada",
  },
  {
    id: 2,
    image: img2,
    title: "Victory slips away as marathon runner celebrates too soon",
    description:
      "The dramatic end to the Delaware Marathon occurred when the lead runner slowed in celebration before a trailing marathoner sprinted toward the finish line.",
   
  },
  {
    id: 3,
    image: img3,
    title: "US releases video of forces seizing Iranian ship",
    description:
      "The US has intercepted an Iranian-flagged cargo ship in the Gulf as part of its naval blockade, Donald Trump has said.",
    
  },
  {
    id: 4,
    image: img4,
    title: "Are insider traders making millions from the Iran war?",
    description:
      "The BBC has found significant spikes in activity shortly before the US president made some announcements.",
  
  },
  {
    id: 5,
    image: img5,
    title: "Video shows schoolboy dragged in Australia",
    description:
      "The boy, who was dragged for 350 metres after the back doors trapped his arm.",

  },
];

const DiscoverFromBBC = () => {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="bg-black text-white px-6 py-12">
          <div className="max-w-7xl mx-auto border-t border-white mb-1"></div>
      <div className="flex justify-between items-center mb-4 max-w-7xl mx-auto">
        <h2 className="text-xs font-bold tracking-widest mb-10">Discover From The BBC &gt;</h2>

        <div className="flex gap-3">
          <button
            onClick={scrollLeft}
            className="text-xl font-bold px-2 py-1 hover:bg-gray-700"
          >
            ‹
          </button>
          <button
            onClick={scrollRight}
            className="text-xl font-bold px-2 py-1 hover:bg-gray-700"
          >
            ›
          </button>
        </div>
      </div>

      <div
        ref={sliderRef}
        className="flex gap-4 overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden max-w-7xl mx-auto"
      >
        {watchCards.map((card) => (
          <div
            key={card.id}
            className="min-w-[280px] max-w-[280px] flex flex-col gap-2 cursor-pointer"
          >
            <div className="relative">
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-44 object-cover"
              />
            </div>

            <h3 className="text-sm font-bold leading-snug hover:underline">
              {card.title}
            </h3>

            <p className="text-xs text-gray-400">{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiscoverFromBBC;
