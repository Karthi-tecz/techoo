import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Innovation from "./components/Innovation";
import Consulting from "./components/Consulting";
import Services from "./components/Services";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./styles.css";

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Innovation />
      <Consulting />
      <Services />
      <Pricing />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
