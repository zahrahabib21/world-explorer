import CountryCard from "@/components/CountryCard";


export default async function CountriesPage() {

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);
  
  try {
    const res = await fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,cca3", {
      cache: "force-cache",
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    
    const countries = await res.json();
    
   
    const validCountries = Array.isArray(countries) ? countries : [];
    const first20Countries = validCountries.slice(0, 20);

    return (
      <main>
        <h1 className="page-title">🌍 Explore Countries</h1>

        {first20Countries.length === 0 ? (
          <div className="error-container">
            <p className="error-message">⚠️ No countries found</p>
            <p>Please try again later.</p>
          </div>
        ) : (
          <div className="country-grid">
            {first20Countries.map((country) => (
              <CountryCard key={country.cca3} country={country} />
            ))}
          </div>
        )}
      </main>
    );
    
  } catch (error) {
    console.error("Fetch error:", error);
    return (
      <main>
        <h1 className="page-title">🌍 Explore Countries</h1>
        <div className="error-container">
          <p className="error-message">⚠️ Failed to load countries</p>
          <p>Error: {error.message}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="retry-btn"
          >
            🔄 Try Again
          </button>
        </div>
      </main>
    );
  }
}