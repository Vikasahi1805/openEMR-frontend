function EmptyState({ title, description }) {
  return (
    <div className="panel flex min-h-56 items-center justify-center p-8 text-center">
      <div>
        <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 max-w-xl text-sm text-oe-muted">{description}</p>
      </div>
    </div>
  );
}

export default EmptyState;
