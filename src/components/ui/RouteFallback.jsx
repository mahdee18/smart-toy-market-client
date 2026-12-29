// src/components/ui/RouteFallback.jsx
export default function RouteFallback() {
  return (
    <div className="container-page py-10">
      <div className="skeleton mb-8 h-9 w-64 rounded-xl" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="card-surface overflow-hidden p-0">
            <div className="skeleton aspect-[4/3] w-full rounded-none" />
            <div className="space-y-3 p-4">
              <div className="skeleton h-4 w-3/4" />
              <div className="skeleton h-3 w-1/2" />
              <div className="flex items-center justify-between pt-2">
                <div className="skeleton h-6 w-16" />
                <div className="skeleton h-9 w-24 rounded-xl" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}