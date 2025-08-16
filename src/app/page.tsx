import Image from "next/image";

import { Footer } from "./shared-components/footer";

import { Header } from "./shared-components/header";
import { Hero } from "./home/hero";

export default function Home() {
  return (
    <div>

     <Header/>
      <Hero/>
      <Footer/>
    </div>
  );
}