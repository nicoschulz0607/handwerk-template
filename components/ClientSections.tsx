"use client";

import { useEffect } from "react";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import Services from "@/components/sections/Services";
import USPs from "@/components/sections/USPs";
import Projects from "@/components/sections/Projects";
import Process from "@/components/sections/Process";
import Reviews from "@/components/sections/Reviews";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function ClientSections() {
  useEffect(() => {
    // Register GSAP plugins on client only
    const registerGSAP = async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
    };
    registerGSAP();
  }, []);

  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <USPs />
      <Projects />
      <Process />
      <Reviews />
      <About />
      <Contact />
    </>
  );
}
