"use client";

import { useEffect } from "react";

export default function DashboardError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Optionally log the error to an error reporting service
        console.error("Dashboard caught error:", error);
    }, [error]);

    return (
        <div className="flex h-[50vh] w-full flex-col items-center justify-center gap-4 text-center">
            <div className="flex flex-col gap-2">
                <h2 className="text-2xl font-bold tracking-tight text-red-600 dark:text-red-500">
                    Something went wrong!
                </h2>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    We encountered an unexpected error while loading this page.
                </p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500">
                    {error.message || "Unknown error"}
                </p>
            </div>
            <button
                onClick={() => reset()}
                className="mt-4 inline-flex items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 transition-colors hover:bg-zinc-900/90 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-50/90 shadow"
            >
                Try Again
            </button>
        </div>
    );
}
