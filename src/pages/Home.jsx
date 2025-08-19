import React from "react";
import ClientCarousel from "../components/home/Testimonial";
import ProjectCounter from "../components/home/ProjectCounter";
import CreateHome from "../components/home/CreateHome";
import Portfolio from "../components/home/Portfolio";
import Banner from "../components/home/Banner";
import CountUp from "react-countup/build/CountUp";

const Home = () => {
  return (
    <>
    <Banner/>
   <CountUp/>
   <ClientCarousel />
  </>
    )
};

export default Home;
