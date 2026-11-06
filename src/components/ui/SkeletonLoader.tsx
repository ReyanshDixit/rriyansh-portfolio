export function SkeletonLoader({ className = "" }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-md bg-bg-elevated ${className}`}
      aria-hidden="true"
    />
  );
}

export function SkeletonText({ lines = 3, className = "" }: { lines?: number; className?: string }) {
  return (
    <div className={`flex flex-col gap-3 ${className}`} aria-hidden="true">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse h-4 rounded-md bg-bg-elevated"
          style={{ width: i === lines - 1 ? "60%" : "100%" }}
        />
      ))}
    </div>
  );
}

export function SkeletonProjectCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-line group flex flex-col ${className}`}
      aria-hidden="true"
    >
      <div className="aspect-[16/9] animate-pulse rounded-t-2xl bg-bg-elevated" />
      <div className="p-5 flex flex-col gap-3 min-h-[200px]">
        <div className="animate-pulse h-6 rounded-md w-3/4 bg-bg-elevated" />
        <div className="animate-pulse h-4 rounded-md w-1/2 bg-bg-elevated" />
        <div className="animate-pulse h-4 rounded-md w-full bg-bg-elevated" />
        <div className="flex gap-2 mt-auto">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="animate-pulse h-8 rounded-full w-16 bg-bg-elevated"
              style={{ width: i === 2 ? "40%" : "60%" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SkeletonSkillsTrack({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex gap-4 overflow-x-hidden pb-4 ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col items-center gap-2 shrink-0 w-24"
        >
          <div className="animate-pulse h-16 w-16 rounded-xl bg-bg-elevated" />
          <div className="animate-pulse h-4 rounded-md w-full bg-bg-elevated" />
          <div className="animate-pulse h-2 rounded-md w-3/4 bg-bg-elevated" />
        </div>
      ))}
    </div>
  );
}
