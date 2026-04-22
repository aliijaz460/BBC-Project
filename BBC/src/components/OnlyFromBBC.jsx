import React from "react";

import img1 from "../assets/bbc2.webp";
import img2 from "../assets/bbc1.webp";

const news = [
  {
    id: 1,
    image: img1,
    title:
      "Why your recycled clothes could end up in this South American desert",
    description:
      "Old garments from around the world are being discarded in a desert in northern Chile.",
  },
  {
    id: 2,
    image: img2,
    title: "AI chatbots could be making you stupider",
    description:
      "As large language models take over more and more cognitive tasks, researchers are warning this mental outsourcing comes with a cost.",
  },
];

const OnlyFromBBC = () => {
  return (
    <div className="py-3 px-6 max-w-7xl mx-auto border-b-2">
      <h2 className="text-[15px] leading-[20px] font-extrabold uppercase no-underline tracking-[0.75px] text-[rgb(32,34,36)] font-['BBC_Reith_Sans',sans-serif] mb-4">
        Only From The BBC
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {news.map((item) => (
          <div key={item.id} className="cursor-pointer">
            <img
              src={item.image}
              alt={item.title}
              className="w-full aspect-video object-cover hover:bg-gray-500"
            />
            <h3 className="text-[18px] leading-[22px] font-medium normal-case no-underline tracking-[-0.36px] text-[rgb(32,34,36)] pt-2 hover:underline">
              {item.title}
            </h3>
            <p className="text-[14px] leading-[18px] font-medium tracking-normal text-[rgb(52, 56, 59)] mt-1 mb-10">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OnlyFromBBC;
