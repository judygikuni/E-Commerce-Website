import React from "react";
import { Footer } from "./shared-components/Footer";
import Header from "./shared-components/SignUpHeader";
import Hero from "./home/Hero/page";
import { FlashSales } from "./home/FlashSale/page";
import Categories from "./home/Categories/page";
import BestSelling from "./home/BestSelling/page";
import NewArrival from "./home/NewArrival/page";
import ServiceFeatures from "./home/ServiceFeatures/page";
import MusicExperience from "./home/MusicExperience/page";
import OurProducts from "./home/OurProducts/page";

export default function Home() {
  return (
    <div>

     <Header/>
      <Hero/>
      <FlashSales/>
      <Categories/>
      <BestSelling/>
      <MusicExperience/>
      <OurProducts/>
      <NewArrival/>
      <ServiceFeatures/>
      <Footer/>
    </div>
  );
}