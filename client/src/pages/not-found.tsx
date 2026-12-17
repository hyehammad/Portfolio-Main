import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center text-center px-6 bg-noir">
      <span className="eyebrow mb-4">Error 404</span>
      <h1 className="text-6xl md:text-8xl font-serif text-ivory mb-6">
        Lost <span className="italic text-primary">signal.</span>
      </h1>
      <p className="text-muted-foreground mb-10 max-w-md">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Link href="/" className="luxury-button">
        Back to home
      </Link>
    </div>
  );
}
