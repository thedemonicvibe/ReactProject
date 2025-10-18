import React from 'react'
import { FaMagnifyingGlassArrowRight } from "react-icons/fa6";
export const HeroSection = () => {
  return (
     <main className="hero-section main">
          <div className="container grid grid-two-cols">
            
          <div className="hero-content">
            <h1 className="heading-xl">
              Explore the World, One Country at a Time.
            </h1>
            <p className="paragraph">
              Discover the history, culture, and geography of every nation with our comprehensive country profiles.
            </p>
            <button className="btn btn-darken btn-inline bg-white-box">Start Exploring <FaMagnifyingGlassArrowRight /> 
            </button>
            </div>
            <div className="hero-image">
            <img src="/images/world.png" alt="WorldIMG" className="banner-image" id="banner-image-01" />
            </div>
    
          </div>
          
         </main>
  )
}
