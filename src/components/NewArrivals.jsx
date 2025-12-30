import React from "react";
import groupImage from "../assets/group (1).png";

const NewArrivals = () => {
  return (
    <section className="new-arrivals">
      <div className="new-content">
        <h2>See what's new on diStreaming.</h2>
        <p>
          Select your favorite streaming services to discover more, search
          faster, and get curated recommendations just for you.
        </p>
        <button className="black-btn">Discover More Now</button>
      </div>
      <div className="new-image">
        <img src={groupImage} alt="New Movies Collage" />
      </div>
    </section>
  );
};

export default NewArrivals;
