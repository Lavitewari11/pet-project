/** Skeleton loader for pet cards while content loads */

export default function SkeletonCard() {
  return (
    <div className="glass-card overflow-hidden">
      <div className="skeleton h-52 w-full" />
      <div className="p-4 space-y-3">
        <div className="skeleton h-6 w-3/4 rounded-lg" />
        <div className="skeleton h-4 w-1/2 rounded-lg" />
        <div className="skeleton h-4 w-2/3 rounded-lg" />
        <div className="skeleton h-10 w-full rounded-full mt-4" />
      </div>
    </div>
  );
}
