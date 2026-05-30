"use client";

import { useState, useEffect } from "react";

export default function FavoriteButton({ country }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    setIsFavorite(favorites.some((fav) => fav.cca3 === country.cca3));
  }, [country.cca3]);

  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem("favorites") || "[]");
    
    if (isFavorite) {
      const newFavorites = favorites.filter((fav) => fav.cca3 !== country.cca3);
      localStorage.setItem("favorites", JSON.stringify(newFavorites));
      setIsFavorite(false);
    } else {
      favorites.push({
        cca3: country.cca3,
        name: country.name.common,
        flag: country.flags.png,
      });
      localStorage.setItem("favorites", JSON.stringify(favorites));
      setIsFavorite(true);
    }
  };

  return (
    <button
      onClick={toggleFavorite}
      className={`favorite-btn ${isFavorite ? "active" : ""}`}
    >
      {isFavorite ? "❤️ Favorite" : "🤍 Add to Favorites"}
    </button>
  );
}