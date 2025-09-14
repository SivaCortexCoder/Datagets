import React from 'react'
import { ArrowRight } from "lucide-react";
import HeroVideo from '../assets/Videos/CRM Hero.mp4';

const HeroSection = () => {
  return (
    <div className="relative flex flex-col items-center justify-center overflow-hidden mt-32">

   
      <div
        className="absolute inset-0 bg-cover bg-no-repeat opacity-50"
        style={{ backgroundImage: "url('/assets/hero-section-dot-image.png')" }}
      ></div>

   
      <div className="relative w-full max-w-7xl mx-auto px-4 md:px-8 fade-in-up">
        <div className="flex flex-col lg:flex-row lg:items-center lg:gap-12 xl:gap-16">
          
         
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left lg:flex-1">
            <p className="flex items-center gap-2 rounded-full px-3 py-1.5 text-indigo-600 bg-indigo-50">
              Autonomous Marketing
            </p>

            <h1 className="text-[35px]/12 md:text-[54px]/16 lg:text-[45px]/14 xl:text-[50px]/16 font-semibold max-w-3xl lg:max-w-none mt-4">
              New world of{" "} <br />
              <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent md:text-[50px]/16 lg:text-[46px]/14 xl:text-[50px]/16">
                Autonomous CRM Marketing <br />
              </span>{" "}
              Powered by Agentic AI
            </h1>

            <p className="text-base md:text-lg font-light text-slate-600 max-w-lg lg:max-w-xl mt-5">
              DATAGETS' agentic-AI plans, personalizes, and executes multichannel CRM campaigns— so that you convert more, learn faster, and prove lift in weeks.
            </p>

            <div className="flex flex-col md:flex-row items-center gap-4 mt-6">
              <button className="bg-indigo-600 hover:bg-indigo-700 transition px-8 py-3 rounded-md text-white w-full md:w-auto">
                Request a Demo
              </button>

              <button className="hover:bg-indigo-600 hover:text-white flex items-center justify-center gap-2 border border-indigo-400 px-5 py-3 rounded-md text-indigo-600 w-full md:w-auto">
                Need a customized Plan
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

         
          <div className="flex justify-center lg:flex-1 mt-16 lg:mt-0">
            <video
              src={HeroVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full max-w-xl lg:max-w-full mx-auto rounded-lg"
              width={1000}
              height={500}
            />
          </div>

        </div>
      </div>
    </div>
  )
}

export default HeroSection;