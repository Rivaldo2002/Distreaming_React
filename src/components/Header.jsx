import React from "react";

const Header = ({ onNavigate, currentPage }) => {
  return (
    <header className="header">
      <div className="logo" onClick={() => onNavigate("home")}>
        diStreaming
      </div>
      <nav>
        <button
          className={`nav-btn ${currentPage === "home" ? "active" : ""}`}
          onClick={() => onNavigate("home")}
        >
          Home
        </button>
        <button
          className={`nav-btn ${currentPage === "favorites" ? "active" : ""}`}
          onClick={() => onNavigate("favorites")}
        >
          Favorites
        </button>
        <button className="login-btn">Login</button>
      </nav>
    </header>
  );
};

export default Header;
