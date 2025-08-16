
import { Footer } from "./shared-components/footer";

import { Header } from "./shared-components/header";
import { Hero } from "./home/hero";
import { FlashSales } from "./home/flashsale";
import { Categories } from "./home/category";
import { BestSelling } from "./home/bestselling";
import { NewArrival } from "./home/newarrival";
import { ServiceFeatures } from "./home/servicefeatures";
import { MusicExperience } from "./home/musicexperience";
import { OurProducts } from "./home/ourproducts";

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