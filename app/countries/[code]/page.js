import Link from "next/link";
import { notFound } from "next/navigation";


export async function generateMetadata({ params }) {
  const res = await fetch(`https://restcountries.com/v3.1/alpha/${params.code}`);
  if (!res.ok) return { title: "Country Not Found" };
  const data = await res.json();
  const country = data[0];

  return {
    title: `${country.name.common} - World Explorer`,
    description: `Explore ${country.name.common}, capital: ${country.capital?.[0]}, population: ${country.population.toLocaleString()}`,
  };
}


export default async function CountryDetailsPage({ params }) {
  const res = await fetch(`https://restcountries.com/v3.1/alpha/${params.code}`, {
    cache: "no-store", 
  });

  if (!res.ok) {
    notFound();
  }

  const data = await res.json();
  const country = data[0];

  return (
    <div className="details-page">
      <Link href="/countries" className="back-btn">
        ← Back to Countries
      </Link>

      <div className="details-content">
        <div className="details-flag">
          <img src={country.flags.png} alt={country.name.common} />
        </div>

        <div className="details-info">
          <h1>{country.name.common}</h1>
          <p className="official-name">Official: {country.name.official}</p>

          <div className="details-grid">
            <div className="detail-item">
              <strong>🏙️ Capital:</strong> {country.capital?.[0] || "No capital"}
            </div>
            <div className="detail-item">
              <strong>🌍 Region:</strong> {country.region}
            </div>
            <div className="detail-item">
              <strong>🗺️ Subregion:</strong> {country.subregion || "N/A"}
            </div>
            <div className="detail-item">
              <strong>👥 Population:</strong> {country.population.toLocaleString()}
            </div>
            <div className="detail-item">
              <strong>🗣️ Languages:</strong>{" "}
              {country.languages ? Object.values(country.languages).join(", ") : "N/A"}
            </div>
            <div className="detail-item">
              <strong>💰 Currencies:</strong>{" "}
              {country.currencies
                ? Object.values(country.currencies)
                    .map((c) => `${c.name} (${c.symbol})`)
                    .join(", ")
                : "N/A"}
            </div>
            <div className="detail-item">
              <strong>⏰ Time Zones:</strong> {country.timezones?.join(", ") || "N/A"}
            </div>
          </div>

          <a
            href={country.maps.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="map-btn"
          >
            🗺️ View on Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}