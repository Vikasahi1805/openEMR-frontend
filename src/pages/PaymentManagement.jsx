import { History, Wallet } from "lucide-react";
import { useState } from "react";
import DataTable from "../components/common/DataTable";
import FilterBar from "../components/common/FilterBar";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import StatusBadge from "../components/common/StatusBadge";
import PaymentUpdateModal from "../components/payments/PaymentUpdateModal";
import { useApp } from "../context/AppContext";
import { useAsync } from "../hooks/useAsync";
import { getPayments } from "../services/paymentService";
import { MONTHS } from "../utils/constants";
import { currency, formatDate } from "../utils/formatters";

function PaymentManagement() {
  const { showToast } = useApp();
  const [filters, setFilters] = useState({
    month: 5,
    insuranceCompany: "",
    status: ""
  });
  const [selected, setSelected] = useState(null);
  const { data, loading } = useAsync(() => getPayments(filters), [JSON.stringify(filters)]);

  const columns = [
    { key: "id", label: "Invoice Number" },
    { key: "patientName", label: "Patient Name" },
    { key: "insuranceCompany", label: "Insurance Company" },
    { key: "amount", label: "Invoice Amount", render: (value) => currency(value) },
    { key: "amountReceived", label: "Amount Received", render: (value) => currency(value) },
    { key: "outstandingBalance", label: "Outstanding Balance", render: (value) => currency(value) },
    { key: "etfNumber", label: "ETF Number", render: (value) => value || "-" },
    { key: "paymentDate", label: "Payment Date", render: (value) => (value ? formatDate(value) : "-") },
    { key: "status", label: "Status", render: (value) => <StatusBadge status={value} /> }
  ];

  return (
    <div className="space-y-6">
      <FilterBar title="Payment Management Module" description="Manage insurance settlements, ETF references, and payment status logic.">
        <select className="field" value={filters.month} onChange={(event) => setFilters({ ...filters, month: event.target.value })}>
          {MONTHS.map((month) => (
            <option key={month.value} value={month.value}>
              {month.label}
            </option>
          ))}
        </select>
        <input className="field" placeholder="Insurance Company" value={filters.insuranceCompany} onChange={(event) => setFilters({ ...filters, insuranceCompany: event.target.value })} />
        <select className="field" value={filters.status} onChange={(event) => setFilters({ ...filters, status: event.target.value })}>
          <option value="">Payment Status</option>
          <option value="Unpaid">Unpaid</option>
          <option value="Sent">Sent</option>
          <option value="Paid">Paid</option>
          <option value="Partially Paid">Partially Paid</option>
          <option value="Overdue">Overdue</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </FilterBar>

      {loading ? (
        <LoadingSkeleton rows={7} />
      ) : (
        <DataTable
          columns={columns}
          data={data || []}
          searchable
          actions={(row) => (
            <div className="flex flex-wrap gap-2">
              <button className="btn-primary" onClick={() => setSelected(row)}>
                <Wallet className="h-4 w-4" />
                Update Payment
              </button>
              <button className="btn-secondary" onClick={() => showToast(`Showing history for ${row.id}`)}>
                <History className="h-4 w-4" />
                View History
              </button>
            </div>
          )}
        />
      )}

      <PaymentUpdateModal
        open={Boolean(selected)}
        record={selected}
        onClose={() => setSelected(null)}
        onSave={() => {
          showToast("Payment saved successfully.");
          setSelected(null);
        }}
      />
    </div>
  );
}

export default PaymentManagement;
