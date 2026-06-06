import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import ConfirmModal from "../components/common/ConfirmModal";
import DataTable from "../components/common/DataTable";
import FilterBar from "../components/common/FilterBar";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import StatusBadge from "../components/common/StatusBadge";
import ComponentForm from "../components/pricing/ComponentForm";
import { useApp } from "../context/AppContext";
import { useAsync } from "../hooks/useAsync";
import { getCompulsoryComponents } from "../services/pricingService";
import { currency, formatDate } from "../utils/formatters";

function CompulsoryComponents() {
  const { showToast } = useApp();
  const { data, loading } = useAsync(() => getCompulsoryComponents(), []);
  const [selected, setSelected] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const columns = [
    { key: "componentName", label: "Component Name" },
    { key: "insuranceCompany", label: "Insurance Company" },
    { key: "amount", label: "Amount", render: (value) => currency(value) },
    { key: "frequency", label: "Frequency" },
    { key: "effectiveDate", label: "Effective Date", render: (value) => formatDate(value) },
    { key: "status", label: "Status", render: (value) => <StatusBadge status={value} /> }
  ];

  return (
    <div className="space-y-6">
      <FilterBar
        title="Compulsory Components Management"
        description="Configure recurring monthly, quarterly, and annual charges included on invoices."
        actions={<button className="btn-primary" onClick={() => setFormOpen(true)}><Plus className="h-4 w-4" />Add</button>}
      />

      {loading ? (
        <LoadingSkeleton rows={6} />
      ) : (
        <DataTable
          columns={columns}
          data={data || []}
          searchable
          actions={(row) => (
            <div className="flex gap-2">
              <button className="btn-secondary" onClick={() => { setSelected(row); setFormOpen(true); }}>
                <Pencil className="h-4 w-4" />
                Edit
              </button>
              <button className="btn-danger" onClick={() => { setSelected(row); setDeleteOpen(true); }}>
                <Trash2 className="h-4 w-4" />
                Delete
              </button>
            </div>
          )}
        />
      )}

      <ComponentForm
        open={formOpen}
        record={selected}
        onClose={() => {
          setFormOpen(false);
          setSelected(null);
        }}
        onSave={() => {
          showToast(selected ? "Component updated." : "Component added.");
          setFormOpen(false);
          setSelected(null);
        }}
      />

      <ConfirmModal
        open={deleteOpen}
        title="Delete compulsory component?"
        description="This removes the component from the mock frontend configuration."
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => {
          showToast("Component deleted.", "warning");
          setDeleteOpen(false);
          setSelected(null);
        }}
      />
    </div>
  );
}

export default CompulsoryComponents;
