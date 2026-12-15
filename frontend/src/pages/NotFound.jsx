import { Link } from "react-router-dom";
import { Dna } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <Dna size={40} className="text-deep mb-4" />
      <h1 className="font-serif text-4xl font-semibold text-ink mb-2">404</h1>
      <p className="text-ink-soft mb-6">This page doesn't exist.</p>
      <Link to="/" className="text-deep font-medium hover:underline text-sm">
        Back to home
      </Link>
    </div>
  );
}
