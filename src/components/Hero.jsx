import React from "react";
import heroBg from "../assets/Image.png";

const Hero = () => {
  return (
    <section className="hero" style={{ backgroundImage: `url('${heroBg}')` }}>
      <div className="hero-overlay">
        <h1>Your Gateway to Every Epic Trailer</h1>
        <p>
          Stream upcoming movie previews, save your favorites, and never miss a
          premiere again.
        </p>
        <button className="cta-btn">Watch Now</button>
      </div>
    </section>
  );
};

export default Hero;
