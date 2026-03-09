export default function DashboardLoading() {
    return (
        <div className="flex h-[50vh] w-full flex-col items-center justify-center gap-4 text-zinc-500 dark:text-zinc-400">
            <div className="flex items-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-900 dark:border-zinc-700 dark:border-t-zinc-50" />
                <span className="text-sm font-medium">Loading data...</span>
            </div>
            <p className="text-xs">Please wait while we fetch the latest information.</p>
        </div>
    );
}
