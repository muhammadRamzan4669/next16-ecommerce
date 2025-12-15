"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to monitoring service in production
    console.error("Global application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="max-w-md w-full text-center space-y-4">
            <h1 className="text-2xl font-bold">Something went wrong!</h1>
            <p className="text-muted-foreground">
              We encountered an unexpected error. Please refresh the page.
            </p>
            <button
              onClick={reset}
              className="px-4 py-2 bg-black text-white rounded-md hover:bg-black/90"
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
