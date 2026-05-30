"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import FavoriteButton from "./FavoriteButton";

export default function CountrySearch() {
  const [countries, setCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCountries() {
      try {
        const res = await fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,cca3");
        const data = await res.json();
        if (Array.isArray(data)) {
          setCountries(data);
        }
      } catch (error) {
        console.error("Error fetching countries:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchCountries();
  }, []);

  const filteredCountries = countries.filter((country) =>
    country.name?.common?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="search-wrapper">
      <div className="search-input-wrapper">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search for a country... (e.g., Afghanistan, Japan, Germany)"
          className="search-input-modern"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button className="search-clear" onClick={() => setSearchTerm("")}>
            ✕
          </button>
        )}
      </div>

      {loading && (
        <div className="search-loading-state">
          <div className="spinner-modern"></div>
          <p>Loading countries...</p>
        </div>
      )}

      {!loading && searchTerm === "" && (
        <div className="search-empty-state">
          <div className="empty-icon">🌍</div>
          <h3>Start Searching</h3>
          <p>Type a country name to begin exploring</p>
        </div>
      )}

      {!loading && searchTerm !== "" && filteredCountries.length === 0 && (
        <div className="search-no-results">
          <div className="no-results-icon">❌</div>
          <h3>No countries found</h3>
          <p>We couldn't find "{searchTerm}"</p>
          <button className="clear-search-btn" onClick={() => setSearchTerm("")}>
            Clear Search
          </button>
        </div>
      )}

      {!loading && searchTerm !== "" && filteredCountries.length > 0 && (
        <>
          <div className="search-result-badge">
            <span>📌 {filteredCountries.length} countries found</span>
          </div>
          <div className="country-grid-modern">
            {filteredCountries.slice(0, 20).map((country) => (
              <div key={country.cca3} className="country-card-modern">
                <div className="card-image">
                  <img src={country.flags?.png} alt={country.name?.common} />
                </div>
                <div className="card-details">
                  <h3>{country.name?.common}</h3>
                  <div className="card-info">
                    <span className="info-tag">🏙️ {country.capital?.[0] || "No capital"}</span>
                    <span className="info-tag">🌍 {country.region || "N/A"}</span>
                    <span className="info-tag">👥 {country.population?.toLocaleString() || "N/A"}</span>
                  </div>
                  <div className="card-actions">
                    <Link href={`/countries/${country.cca3}`} className="view-btn">
                      View Details →
                    </Link>
                    <FavoriteButton country={country} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}