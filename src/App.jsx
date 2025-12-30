import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import NewArrivals from "./components/NewArrivals";
import Favorites from "./components/Favorites";
import Footer from "./components/Footer";

function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="app-container">
      <Header onNavigate={handleNavigate} currentPage={currentPage} />

      {currentPage === "home" ? (
        <>
          <Hero />
          <Features />
          <NewArrivals />
        </>
      ) : (
        <Favorites />
      )}

      <Footer />
    </div>
  );
}

export default App;
