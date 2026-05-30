export default function Loading() {
  return (
    <div className="loading-container" role="status">
      <div className="spinner"></div>
      <h2>Loading World Explorer...</h2>
      <p>Fetching countries from API...</p>
    </div>
  );
}