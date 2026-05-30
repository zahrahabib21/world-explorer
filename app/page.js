import Link from "next/link";

export default function HomePage() {
  return (
    <div className="home-page">

      <section className="home-hero">
        <div className="home-hero-content">
          <h1 className="home-title">
            🌍 World Explorer
          </h1>
          
          <p className="home-description">
            Explore countries around the world and learn about their flags, capitals, 
            populations, currencies, and languages.
          </p>
          
          <Link href="/countries" className="home-btn">
            Explore Countries →
          </Link>
        </div>
      </section>

      
      <section className="home-features">
        <div className="container">
          <div className="features-header">
            <h2>What You'll Discover</h2>
            <p>Everything you need to know about every country</p>
          </div>

          <div className="features-list">
            <div className="feature-item">
              <span className="feature-emoji">🏁</span>
              <h3>Country Flags</h3>
              <p>High-quality flags for all 250+ countries</p>
            </div>

            <div className="feature-item">
              <span className="feature-emoji">🏙️</span>
              <h3>Capital Cities</h3>
              <p>Learn about capital cities around the world</p>
            </div>

            <div className="feature-item">
              <span className="feature-emoji">👥</span>
              <h3>Population Data</h3>
              <p>Current population statistics for each country</p>
            </div>

            <div className="feature-item">
              <span className="feature-emoji">💰</span>
              <h3>Currencies</h3>
              <p>Information about local currencies</p>
            </div>

            <div className="feature-item">
              <span className="feature-emoji">🗣️</span>
              <h3>Languages</h3>
              <p>Official and spoken languages</p>
            </div>

            <div className="feature-item">
              <span className="feature-emoji">🗺️</span>
              <h3>Google Maps</h3>
              <p>Direct links to view on Google Maps</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}