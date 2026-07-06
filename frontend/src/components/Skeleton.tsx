/**
 * Skeleton loading components for Klar.
 * Used while data loads from the API — gives perception of speed.
 */

export function SkeletonLine({ width = '100%', height = '1rem' }: { width?: string; height?: string }) {
  return (
    <div
      className="bg-klar-sand/50 rounded animate-pulse"
      style={{ width, height }}
    />
  )
}

export function SkeletonCard() {
  return (
    <div className="border border-klar-sand/50 rounded-klar p-4 space-y-3">
      <SkeletonLine width="70%" height="1.25rem" />
      <SkeletonLine width="90%" />
      <SkeletonLine width="40%" />
    </div>
  )
}

export function SkeletonRoadmap() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="border border-klar-sand/50 rounded-klar p-4 flex items-center gap-3">
          <div className="w-6 h-6 rounded-full bg-klar-sand/50 animate-pulse flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <SkeletonLine width="60%" height="1rem" />
            <SkeletonLine width="30%" height="0.75rem" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function SkeletonChecklist() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="border border-klar-sand/50 rounded-klar p-4 flex items-start gap-3">
          <div className="w-5 h-5 rounded border-2 border-klar-sand/50 animate-pulse flex-shrink-0 mt-0.5" />
          <div className="flex-1 space-y-2">
            <SkeletonLine width="75%" height="1rem" />
            <SkeletonLine width="90%" height="0.75rem" />
            <SkeletonLine width="50%" height="0.75rem" />
          </div>
        </div>
      ))}
    </div>
  )
}

export function SkeletonFinance() {
  return (
    <div className="space-y-6">
      {/* Total card */}
      <div className="bg-klar-blue/10 rounded-klar p-6 space-y-3">
        <SkeletonLine width="40%" height="0.875rem" />
        <SkeletonLine width="60%" height="2rem" />
        <SkeletonLine width="100%" height="0.5rem" />
      </div>
      {/* Items */}
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="border border-klar-sand/50 rounded-klar p-4 flex justify-between">
          <div className="space-y-2 flex-1">
            <SkeletonLine width="50%" height="1rem" />
            <SkeletonLine width="70%" height="0.75rem" />
          </div>
          <SkeletonLine width="4rem" height="1.25rem" />
        </div>
      ))}
    </div>
  )
}

export function SkeletonFaq() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="border border-klar-sand/50 rounded-klar p-4">
          <SkeletonLine width={`${65 + Math.random() * 25}%`} height="1rem" />
        </div>
      ))}
    </div>
  )
}
