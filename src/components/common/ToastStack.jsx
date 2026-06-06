import { CheckCircle2, CircleAlert } from "lucide-react";
import { useApp } from "../../context/AppContext";

function ToastStack() {
  const { toasts } = useApp();

  return (
    <div className="fixed right-4 top-4 z-50 space-y-3">
      {toasts.map((toast) => (
        <div key={toast.id} className="panel flex items-center gap-3 px-4 py-3">
          {toast.variant === "success" ? <CheckCircle2 className="h-5 w-5 text-emerald-600" /> : <CircleAlert className="h-5 w-5 text-amber-600" />}
          <p className="text-sm text-slate-700">{toast.message}</p>
        </div>
      ))}
    </div>
  );
}

export default ToastStack;
