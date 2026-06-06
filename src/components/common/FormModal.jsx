import { X } from "lucide-react";

function FormModal({ open, title, onClose, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 overflow-y-auto bg-slate-900/40 p-4">
      <div className="mx-auto mt-8 max-w-2xl">
        <div className="panel">
          <div className="panel-header">
            <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
            <button className="btn-secondary px-3 py-2" onClick={onClose}>
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="p-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default FormModal;
