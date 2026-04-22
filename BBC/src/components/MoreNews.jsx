import React from "react";

import img1 from "../assets/bbc4.webp";
import img2 from "../assets/bbc5.webp";
import img3 from "../assets/bbc6.webp";
import img4 from "../assets/bbc5.webp";
import img5 from "../assets/bbc4.webp";
import NewsCard from "./NewsCard";

export const allNews = {
  topLeft: {
    id: 1,
    title:
      "'They told me he was dead': Children born near army base learn truth about UK soldier dads",
    description:
      "A DNA and legal project has identified the fathers of 20 children born near a military base in Kenya.",
    time: "13 hrs ago",
    category: "Africa",
  },

  topCenter: {
    id: 2,
    image: img1,
    title: "",
    description: "",
    time: "",
    category: "",
  },

  topRight: {
    id: 3,
    image: img2,
    title: "Rumen Radev's party wins Bulgarian election",
    description:
      "With 87% of the vote now counted, Progressive Bulgaria has secured a majority in parliament.",
    time: "4 hrs ago",
    category: "Europe",
  },

  bottomCards: [
    {
      id: 4,
      image: img3,
      title:
        "New Zealand declares state of emergency in Wellington as floods hit",
      description:
        "Footage online shows vehicles submerged, trees uprooted and houses hit by landslides.",
      time: "6 hrs ago",
      category: "Asia",
    },
    {
      id: 5,
      image: img4,
      title:
        "Rebel Wilson's claims against actress are 'malicious concoctions', Australian court hears",
      description:
        "Wilson has been accused of defaming the star of her film The Deb over an incident involving a bath in Bondi.",
      time: "1 hr ago",
      category: "Australia",
    },
    {
      id: 6,
      image: img5,
      title: "Watch: Trapped boy dangles from moving bus in Australia",
      description:
        "The boy, who was uninjured, was dragged for 350 metres after the back doors trapped his arm and school bag.",
      time: "5 hrs ago",
      category: "Australia",
    },
    {
      id: 7,
      title:
        "Starmer faces fresh criticism from opposition leaders over Mandelson row",
      description:
        "The UK prime minister has said he is staggered that Foreign Office civil servants withheld red flags.",
      time: "5 hrs ago",
      category: "Australia",
    },
    {
      id: 8,
      title: "At least 25 killed in firecracker factory blast in India",
      description:
        "Mostly female workers have been killed in the blast, which occurred in Tamil Nadu state.",
      time: "5 hrs ago",
      category: "Asia",
    },
  ],
};

const MoreNews = () => {
  return (
    <div className="max-w-7xl px-6 py-3 mx-auto">
      <h2 className="text-[15px] leading-[20px] font-extrabold uppercase no-underline tracking-[0.75px] text-[rgb(32,34,36)] font-['BBC_Reith_Sans',sans-serif] mb-4">More News</h2>

      <div className="flex flex-col md:flex-row gap-6 mb-6 items-stretch">
        <div className="md:w-1/4 flex flex-col justify-center">
          <h3 className="text-2xl font-bold leading-snug hover:underline cursor-pointer mb-3">
            {allNews.topLeft.title}
          </h3>
          <p className="text-sm text-gray-600 mb-2">
            {allNews.topLeft.description}
          </p>
          <p className="text-xs text-gray-500">
            {allNews.topLeft.time} | {allNews.topLeft.category}
          </p>
        </div>
        <div className="md:w-2/4">
          <img
            src={allNews.topCenter.image}
            alt={allNews.topCenter.title}
            className="w-full h-70 object-cover"
          />{" "}
        </div>

        <div className="md:w-1/4">
          <NewsCard {...allNews.topRight} />
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/4">
          <NewsCard {...allNews.bottomCards[0]} />
        </div>
        <div className="md:w-1/4">
          <NewsCard {...allNews.bottomCards[1]} />
        </div>
        <div className="md:w-1/4">
          <NewsCard {...allNews.bottomCards[2]} />
        </div>

        <div className="md:w-1/4 flex flex-col gap-4">
          <NewsCard {...allNews.bottomCards[3]} />
          <NewsCard {...allNews.bottomCards[4]} />
        </div>
      </div>
    </div>
  );
};

export default MoreNews;
