export function Loading() {
    return (
        <div className="flex items-center justify-center min-h-screen">
            <div className="flex flex-col items-center gap-4">
                <div className="animate-spin">
                    <div className="h-12 w-12 border-4 border-gray-300 border-t-blue-600 rounded-full"></div>
                </div>
                <p className="text-gray-600">Loading...</p>
            </div>
        </div>
    );
}

export function Skeleton({ className = '' }: { className?: string }) {
    return (
        <div className={`animate-pulse bg-gray-200 rounded ${className}`} />
    );
}

export function TaskSkeleton() {
    return (
        <div className="border rounded-lg p-4 mb-3 space-y-3">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <div className="flex gap-2">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-6 w-20" />
            </div>
        </div>
    );
}
