"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const loadFavorites = () => {
      const favoritesData = JSON.parse(localStorage.getItem("favorites") || "[]");
      setFavorites(favoritesData);
    };

    loadFavorites();

    
    window.addEventListener("storage", loadFavorites);
    return () => window.removeEventListener("storage", loadFavorites);
  }, []);

  const removeFavorite = (cca3) => {
    const newFavorites = favorites.filter((fav) => fav.cca3 !== cca3);
    localStorage.setItem("favorites", JSON.stringify(newFavorites));
    setFavorites(newFavorites);
  };

  return (
    <main>
      <h1 className="page-title">⭐ My Favorite Countries</h1>

      {favorites.length === 0 ? (
        <div className="no-favorites">
          <p>💔 You haven't added any favorites yet.</p>
          <p>Go to <Link href="/countries">Countries Page</Link> and click "Add to Favorites"</p>
        </div>
      ) : (
        <>
          <p className="favorites-count">You have {favorites.length} favorite countries</p>
          <div className="country-grid">
            {favorites.map((country) => (
              <div key={country.cca3} className="country-card">
                <img src={country.flag} alt={country.name} />
                <div className="card-content">
                  <h3>{country.name}</h3>
                  <Link href={`/countries/${country.cca3}`} className="details-btn">
                    View Details →
                  </Link>
                  <button
                    onClick={() => removeFavorite(country.cca3)}
                    className="remove-fav-btn"
                  >
                    ❌ Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </main>
  );
}