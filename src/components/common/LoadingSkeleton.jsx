function LoadingSkeleton({ rows = 5 }) {
  return (
    <div className="panel p-5">
      <div className="animate-pulse space-y-3">
        {Array.from({ length: rows }).map((_, index) => (
          <div key={index} className="h-10 rounded bg-[#f3d7d1]" />
        ))}
      </div>
    </div>
  );
}

export default LoadingSkeleton;
