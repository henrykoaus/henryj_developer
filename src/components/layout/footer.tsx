
"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  if (currentYear === null) {
    return <footer className="bg-muted py-6 text-center text-sm text-muted-foreground">
      <div className="container mx-auto px-4">
        Loading...
      </div>
    </footer>;
  }

  return (
    <footer className="bg-muted py-6 text-center text-sm text-muted-foreground mt-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-center items-center gap-x-4 gap-y-2">
            <p>&copy; {currentYear} Henry Jung.</p>
            <span className="hidden sm:inline">·</span>
            <p>Crafted with Next.js, TypeScript, and Tailwind CSS.</p>
            <span className="hidden sm:inline">·</span>
            <Link href="/policy" className="hover:text-primary hover:underline">
                Policy
            </Link>
        </div>
      </div>
    </footer>
  );
}
