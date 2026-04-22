import React from "react";

import img1 from "../assets/bbc4.webp";
import img2 from "../assets/bbc5.webp";
import img3 from "../assets/bbc6.webp";
import img4 from "../assets/bbc4.webp";

const categories = [
  {
    id: 1,
    heading: "TRAVEL",
    featured: {
      image: img1,
      title: "Japan loosens arms export rules in break from post-WW2 pacifism",
      description:
        "This clears the way for Japan to sell weapons to more than a dozen countries.",
    },
    articles: [
      {
        id: 1,
        title: "Widespread damage as storm spreads through midwestern US",
      },
      {
        id: 2,
        title:
          "Why are gray whales dying in San Francisco's waters? US scientists search for clues",
      },
      { id: 3, title: "Obama and Mamdani sing with children in New York" },
    ],
  },
  {
    id: 2,
    heading: "WORLD'S TABLE",
    featured: {
      image: img2,
      title: "Japan loosens arms export rules in break from post-WW2 pacifism",
      description:
        "This clears the way for Japan to sell weapons to more than a dozen countries.",
    },
    articles: [
      {
        id: 1,
        title:
          "Black beauty queen who represented South Africa at Miss World during apartheid dies aged 76",
      },
      {
        id: 2,
        title: "More than 200 rescued from IS-linked group in DR Congo",
      },
      {
        id: 3,
        title:
          "Iranian woman arrested in US for allegedly trafficking arms to Sudan",
      },
    ],
  },
  {
    id: 3,
    heading: "EARTH",
    featured: {
      image: img3,
      title: "Strait of Hormuz closed again, Iran says, as ships attacked",
      description:
        "Iran is blaming a US blockade for the closure, saying it breaches the ceasefire reached between the two countries.",
    },
    articles: [
      { id: 1, title: "$150 trains will have 'chilling effect' on World Cup" },
      {
        id: 2,
        title: "What people in power think the impact of the Iran war will be",
      },
      {
        id: 3,
        title:
          "Finance ministers and bankers raise serious concerns about Mythos AI model",
      },
    ],
  },
  {
    id: 4,
    heading: "VIDEO",
    featured: {
      image: img4,
      title:
        "Spurs lifeline or good step for West Ham - who's favourite for drop?",
      description:
        "With five games remaining, BBC Sport looks at which side is most likely to take the third relegation spot.",
    },
    articles: [
      { id: 1, title: "Bolt advises Gout not to forget track and field", hasArrow:true,},
      {
        id: 2,
        title:
          "Ranking the most successful world record transfers of the past 50 years",
        hasArrow: true,
      },
      {
        id: 3,
        title: "Wilson produces superb fightback to beat Moody, 19",
        hasArrow: true,
      },
    ],
  },
];

const NewsTwo = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="flex flex-col md:flex-row gap-6">
        {categories.map((cat) => (
          <div key={cat.id} className="flex flex-col gap-4 md:w-1/4">
            <h2 className="text-[15px] leading-[20px] font-extrabold uppercase no-underline tracking-[0.75px] text-[rgb(32,34,36)] border-t-2 border-black pt-2">
              {cat.heading} &gt;{" "}
            </h2>

            <div className="flex flex-col gap-2 border-b border-gray-200 pb-4">
              <img
                src={cat.featured.image}
                alt={cat.featured.title}
                className="w-full h-40 object-cover"
              />
                    <h3 className='text-[18px] leading-[22px] font-medium no-underline tracking-[-0.36px] hover:underline cursor-pointer'>
                {cat.featured.title}
              </h3>
              <p className="block text-[14px] leading-[18px] font-normal tracking-normal text-[rgb(32,34,36)]">
                {cat.featured.description}
              </p>
            </div>

            {cat.articles.map((article) => (
              <div key={article.id}>
                <h3 className='text-[18px] leading-[22px] font-medium normal-case no-underline tracking-[-0.36px] text-[rgb(32,34,36)] hover:underline'>
                  {article.hasArrow && <span className="mr-1">▶</span>}
                  {article.title}
                </h3>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsTwo;
