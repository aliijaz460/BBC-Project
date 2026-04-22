import Header from "../components/Header";
import Navbar from "../components/Navbar";
import React from "react";
import img from "../assets/bbc3.webp";
import MiddlePage1 from "../components/MiddlePage1";
import OnlyFromBBC from "../components/OnlyFromBBC";
import RecommendedAudio from "../components/RecommendedAudio";
import MoreNews from "../components/MoreNews";
import MustWatch from "../components/MustWatch";
import Technology from "../components/Technology";
import InHistory from "../components/InHistory";
import News from "../components/News";
import LatestSportAudio from "../components/LatestSportAudio";
import NewsOne from "../components/NewsOne";
import Watch from "../components/Watch";
import NewsTwo from "../components/NewsTwo";
import DiscoverFromBBC from "../components/DiscoverFromBBC";
import Footer from "../components/Footer";
const Home = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <MiddlePage1 />
      <OnlyFromBBC />
      <RecommendedAudio />
      <MoreNews />
      <MustWatch/>
      <Technology/>
      <InHistory/>
      <News/>
      <LatestSportAudio/>
      <NewsOne/>
      <Watch/>
      <NewsTwo/>
      <DiscoverFromBBC/>
      <Footer/>
    </div>
  );
};

export default Home;
