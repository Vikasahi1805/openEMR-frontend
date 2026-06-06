import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import ConfirmModal from "../components/common/ConfirmModal";
import DataTable from "../components/common/DataTable";
import FilterBar from "../components/common/FilterBar";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import StatusBadge from "../components/common/StatusBadge";
import PricingRuleForm from "../components/pricing/PricingRuleForm";
import { useApp } from "../context/AppContext";
import { useAsync } from "../hooks/useAsync";
import { getPricingRules } from "../services/pricingService";
import { currency, formatDate } from "../utils/formatters";

function ReferralPricing() {
  const { showToast } = useApp();
  const { data, loading } = useAsync(() => getPricingRules(), []);
  const [selected, setSelected] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const columns = [
    { key: "insuranceCompany", label: "Insurance Company" },
    { key: "effectiveDate", label: "Effective Date", render: (value) => formatDate(value) },
    { key: "individualRate", label: "Individual Session Rate", render: (value) => currency(value) },
    { key: "groupRate", label: "Group Session Rate", render: (value) => currency(value) },
    { key: "status", label: "Status", render: (value) => <StatusBadge status={value} /> }
  ];

  return (
    <div className="space-y-6">
      <FilterBar
        title="Referral Pricing Management"
        description="Manage payer pricing rules used during invoice generation."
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

      <PricingRuleForm
        open={formOpen}
        record={selected}
        onClose={() => {
          setFormOpen(false);
          setSelected(null);
        }}
        onSave={() => {
          showToast(selected ? "Pricing rule updated." : "Pricing rule added.");
          setFormOpen(false);
          setSelected(null);
        }}
      />

      <ConfirmModal
        open={deleteOpen}
        title="Delete pricing rule?"
        description="This removes the pricing rule from the current mock module state."
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => {
          showToast("Pricing rule deleted.", "warning");
          setDeleteOpen(false);
          setSelected(null);
        }}
      />
    </div>
  );
}

export default ReferralPricing;
