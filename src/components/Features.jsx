import React from "react";

const Features = () => {
  const featureList = [
    {
      title: "Worldwide Trailers",
      desc: "Access trailers from all over the world, right at your fingertips.",
      icon: "🌐",
    },
    {
      title: "Thousands of Titles",
      desc: "Choose from movies, series, anime, and more. New titles added daily.",
      icon: "🖥️",
    },
    {
      title: "Always 100% Free",
      desc: "Enjoy our entire library without any payment or hidden fees.",
      icon: "🎁",
    },
    {
      title: "Device Friendly",
      desc: "Watch on your phone, tablet, laptop, or smart TV. Anytime, anywhere.",
      icon: "📱",
    },
  ];

  return (
    <section className="features">
      {featureList.map((item, index) => (
        <div key={index} className="feature-item">
          <div className="feature-icon">{item.icon}</div>
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
        </div>
      ))}
    </section>
  );
};

export default Features;
