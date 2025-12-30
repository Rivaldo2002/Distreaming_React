import React from "react";

const MovieCard = ({ data }) => {
  return (
    <div className="movie-card">
      <div className="card-img-wrapper">
        <img src={data.image} alt={data.title} />
        <div className="card-overlay">
          <span className="card-logo-placeholder">
            {data.title.toUpperCase()}
          </span>
        </div>
      </div>
      <div className="card-body">
        <h3>{data.title}</h3>
        {data.date && <p className="card-meta">Release Date: {data.date}</p>}
        {data.progress && <p className="card-meta">{data.progress}</p>}

        <div className="card-footer">
          <span className={`tag tag-${data.tagType}`}>{data.tag}</span>
          <span className="fav-icon">👑</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
