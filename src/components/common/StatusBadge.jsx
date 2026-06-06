const statusClasses = {
  Draft: "bg-slate-200 text-slate-700",
  Sent: "bg-blue-100 text-blue-700",
  Unpaid: "bg-orange-100 text-orange-700",
  "Partially Paid": "bg-yellow-100 text-yellow-800",
  Paid: "bg-emerald-100 text-emerald-700",
  Overdue: "bg-rose-100 text-rose-700",
  Cancelled: "bg-slate-300 text-slate-800",
  Active: "bg-emerald-100 text-emerald-700",
  Ready: "bg-cyan-100 text-cyan-700",
  Review: "bg-amber-100 text-amber-700"
};

function StatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusClasses[status] || "bg-slate-100 text-slate-700"}`}>
      {status}
    </span>
  );
}

export default StatusBadge;
