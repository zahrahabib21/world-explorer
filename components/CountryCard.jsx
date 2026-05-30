"use client";

import Link from "next/link";
import FavoriteButton from "./FavoriteButton";

export default function CountryCard({ country }) {
  if (!country) return null;

  return (
    <div className="country-card">
      <img
        src={country.flags?.png || "/placeholder.png"}
        alt={country.name?.common || "Country flag"}
      />
      <div className="card-content">
        <h3>{country.name?.common || "Unknown"}</h3>
        <p>🏙️ Capital: {country.capital?.[0] || "No capital"}</p>
        <p>🌍 Region: {country.region || "N/A"}</p>
        <p>👥 Population: {country.population?.toLocaleString() || "N/A"}</p>
        <div className="card-buttons">
          <Link href={`/countries/${country.cca3}`} className="details-btn">
            View Details →
          </Link>
          <FavoriteButton country={country} />
        </div>
      </div>
    </div>
  );
}