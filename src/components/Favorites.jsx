import React from "react";
import MovieCard from "./MovieCard";
import imgSuits from "../assets/Suits.jpg";
import imgSaul from "../assets/Saul.jpg";
import imgWarrior from "../assets/Warrior.jpg";
import imgResidence from "../assets/TheResidence.jpg";

const Favorites = () => {
  const favoritesData = [
    {
      id: 1,
      title: "Suits",
      date: "2019-09-26",
      tag: "Legal Drama",
      tagType: "default",
      image: imgSuits,
    },
    {
      id: 2,
      title: "Better Call Saul",
      date: "2022-08-15",
      tag: "Final Season",
      tagType: "warning",
      image: imgSaul,
    },
    {
      id: 3,
      title: "Warrior",
      progress: "You left off at 60%",
      tag: "In Progress",
      tagType: "danger",
      image: imgWarrior,
    },
    {
      id: 4,
      title: "The Residence",
      date: "2024-06-01",
      tag: "Upcoming",
      tagType: "danger",
      image: imgResidence,
    },
  ];

  return (
    <section className="favorites-container">
      <h2 className="fav-title">My Favorites 🍿</h2>

      <div className="fav-controls">
        <input
          type="text"
          placeholder="Search titles.."
          className="search-input"
        />
        <select className="filter-select">
          <option>Filter Type (All)</option>
        </select>
        <select className="sort-select">
          <option>Sort by: Release Date</option>
        </select>
      </div>

      <div className="favorites-grid">
        {favoritesData.map((movie) => (
          <MovieCard key={movie.id} data={movie} />
        ))}
      </div>
    </section>
  );
};

export default Favorites;
