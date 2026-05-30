import Link from "next/link";

export default function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <h2>Country Not Found</h2>
      <p>Sorry, we couldn't find the country you're looking for.</p>
      <Link href="/countries" className="btn-primary">
        ← Back to Countries
      </Link>
    </div>
  );
}