TamilMovies.jsx

import React, { useEffect, useState } from 'react';
import './TamilMoviesPremium.css';

function TamilMoviesPremium() {
  const [movies, setMovies] = useState([]);
  const [trailers, setTrailers] = useState({});
  const [selectedMonth, setSelectedMonth] = useState(getMonthOption(new Date()));
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTrailer, setActiveTrailer] = useState(null);
  const [featuredMovie, setFeaturedMovie] = useState(null);

  function getMonthOption(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
  }

  const months = [];
  for (let i = 0; i < 12; i++) {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    months.push(getMonthOption(d));
  }

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setError('');
      try {
        const apiKey = import.meta.env.VITE_TMDB_API_KEY;
        const startDate = `${selectedMonth}-01`;
        const end = new Date(selectedMonth + "-01");
        end.setMonth(end.getMonth() + 1); end.setDate(0);
        const endDate = end.toISOString().split('T')[0];

        const response = await fetch(
          `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_original_language=ta&sort_by=popularity.desc&primary_release_date.gte=${startDate}&primary_release_date.lte=${endDate}`
        );
        
        if (!response.ok) throw new Error("Failed to fetch movies");
        
        const data = await response.json();
        setMovies(data.results);
        if (data.results.length > 0) {
          setFeaturedMovie(data.results[0]);
        }
      } catch (err) {
        console.error(err);
        setError("Could not load Tamil movies. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [selectedMonth]);

  const searchTrailer = async (title, movieId) => {
    try {
      const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;
      const query = encodeURIComponent(title + " official trailer tamil");
      
      const response = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query}&type=video&maxResults=1&key=${apiKey}`
      );
      
      const data = await response.json();
      
      if (data.items && data.items.length > 0) {
        const videoId = data.items[0].id.videoId;
        setTrailers(prev => ({ ...prev, [movieId]: videoId }));
        setActiveTrailer(movieId);
      } else {
        alert("Trailer not found. Try searching on YouTube directly.");
      }
    } catch (err) {
      console.error(err);
      alert("Error fetching trailer. Please check your connection.");
    }
  };

  const closeTrailer = () => {
    setActiveTrailer(null);
  };

  const getRatingColor = (rating) => {
    if (rating >= 8) return '#00ff9d';
    if (rating >= 6) return '#ffcc00';
    return '#ff3d3d';
  };

  return (
    <div className="premium-app">
      {/* Hero Section */}
      {featuredMovie && (
        <div className="hero-section" style={{
          backgroundImage: `linear-gradient(to right, rgba(0, 0, 0, 0.9), rgba(0, 0, 0, 0.5)), url(https://image.tmdb.org/t/p/original${featuredMovie.backdrop_path})`
        }}>
          <div className="hero-content">
            <h1 className="hero-title">{featuredMovie.title}</h1>
            <div className="hero-meta">
              <span className="hero-rating" style={{ 
                backgroundColor: getRatingColor(featuredMovie.vote_average)
              }}>
                {featuredMovie.vote_average ? featuredMovie.vote_average.toFixed(1) : 'N/A'}
              </span>
              <span className="hero-year">
                {featuredMovie.release_date ? new Date(featuredMovie.release_date).getFullYear() : ''}
              </span>
              <span className="hero-duration">2h 35m</span>
            </div>
            <p className="hero-description">
              {featuredMovie.overview || 'Experience the latest blockbuster from Kollywood.'}
            </p>
            <div className="hero-actions">
              <button 
                className="hero-button play-button"
                onClick={() => searchTrailer(featuredMovie.title, featuredMovie.id)}
              >
                ▶ Play Trailer
              </button>
              <button className="hero-button book-button">
                🎟 Book Tickets
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="main-content">
        {/* Navigation */}
        <nav className="premium-nav">
          <div className="nav-container">
            <h1 className="logo">KOLLYWOOD<span>PREMIERE</span></h1>
            <div className="nav-controls">
              <div className="month-selector">
                <select 
                  value={selectedMonth} 
                  onChange={e => setSelectedMonth(e.target.value)}
                  className="month-dropdown"
                >
                  {months.map(m => (
                    <option key={m} value={m}>
                      {new Date(m + "-01").toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                    </option>
                  ))}
                </select>
                <div className="dropdown-icon">▼</div>
              </div>
            </div>
          </div>
        </nav>

        {loading && (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading movies...</p>
          </div>
        )}

        {error && <p className="error-message">{error}</p>}

        {/* Movies Grid */}
        <section className="movies-section">
          <h2 className="section-title">Now Showing</h2>
          <div className="movies-grid">
            {movies.map(movie => (
              <div key={movie.id} className="movie-card">
                <div className="movie-poster-container">
                  {movie.poster_path ? (
                    <img 
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      alt={movie.title} 
                      className="movie-poster"
                    />
                  ) : (
                    <div className="movie-poster-placeholder">
                      <span>No Image Available</span>
                    </div>
                  )}
                  
                  <div className="movie-rating" style={{ 
                    backgroundColor: getRatingColor(movie.vote_average)
                  }}>
                    {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}
                  </div>
                  
                  <div className="movie-overlay">
                    <button 
                      className="trailer-button"
                      onClick={() => searchTrailer(movie.title, movie.id)}
                    >
                      ▶ Play Trailer
                    </button>
                    <button className="book-now-button">
                      Book Now
                    </button>
                  </div>
                </div>

                <div className="movie-details">
                  <h3 className="movie-title">{movie.title}</h3>
                  <p className="movie-genre">Action, Drama</p>
                  <div className="movie-footer">
                    <span className="movie-release-date">
                      {movie.release_date ? new Date(movie.release_date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                      }) : 'Coming Soon'}
                    </span>
                    <span className="movie-language">Tamil</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Coming Soon Section */}
        <section className="coming-soon-section">
          <h2 className="section-title">Coming Soon</h2>
          <div className="coming-soon-grid">
            {movies.slice(0, 4).map(movie => (
              <div key={`coming-${movie.id}`} className="coming-soon-card">
                <div className="coming-soon-poster">
                  {movie.poster_path ? (
                    <img 
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      alt={movie.title} 
                    />
                  ) : (
                    <div className="coming-soon-placeholder"></div>
                  )}
                  <div className="coming-soon-overlay">
                    <span>Coming Soon</span>
                    <button className="notify-button">Notify Me</button>
                  </div>
                </div>
                <h3 className="coming-soon-title">{movie.title}</h3>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Trailer Modal */}
      {activeTrailer && trailers[activeTrailer] && (
        <div className="trailer-modal">
          <div className="trailer-modal-overlay" onClick={closeTrailer}></div>
          <div className="trailer-modal-content">
            <button className="close-trailer" onClick={closeTrailer}>×</button>
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${trailers[activeTrailer]}?autoplay=1&rel=0`}
              title="Trailer"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="premium-footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>KOLLYWOOD PREMIERE</h3>
            <p>The ultimate destination for Tamil cinema lovers. Book tickets, watch trailers, and stay updated with the latest releases.</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#">Movies</a></li>
              <li><a href="#">Theaters</a></li>
              <li><a href="#">Offers</a></li>
              <li><a href="#">Events</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <p>support@kollywoodpremiere.com</p>
            <p>+91 9876543210</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Kollywood Premiere. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default TamilMoviesPremium;