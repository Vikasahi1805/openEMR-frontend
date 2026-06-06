import { Download, Eye, WalletCards } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "../components/common/DataTable";
import FilterBar from "../components/common/FilterBar";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import StatusBadge from "../components/common/StatusBadge";
import { useApp } from "../context/AppContext";
import { useAsync } from "../hooks/useAsync";
import { getInvoiceHistory } from "../services/invoiceService";
import { INVOICE_STATUSES, MONTHS, YEARS } from "../utils/constants";
import { currency, formatDate } from "../utils/formatters";

function InvoiceHistory() {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [filters, setFilters] = useState({
    month: 5,
    year: 2026,
    search: "",
    insuranceCompany: "",
    status: ""
  });
  const { data, loading } = useAsync(() => getInvoiceHistory(filters), [JSON.stringify(filters)]);

  const columns = [
    { key: "id", label: "Invoice Number" },
    { key: "patientName", label: "Patient Name" },
    { key: "insuranceCompany", label: "Insurance Company" },
    { key: "invoiceMonth", label: "Invoice Month" },
    { key: "invoiceDate", label: "Invoice Date", render: (value) => formatDate(value) },
    { key: "amount", label: "Amount", render: (value) => currency(value) },
    { key: "etfNumber", label: "ETF Number", render: (value) => value || "-" },
    { key: "paymentDate", label: "Payment Date", render: (value) => (value ? formatDate(value) : "-") },
    { key: "status", label: "Status", render: (value) => <StatusBadge status={value} /> }
  ];

  return (
    <div className="space-y-6">
      <FilterBar title="Invoice History Module" description="Track invoice status, payment progress, and insurer ETF references.">
        <select className="field" value={filters.month} onChange={(event) => setFilters({ ...filters, month: event.target.value })}>
          {MONTHS.map((month) => (
            <option key={month.value} value={month.value}>
              {month.label}
            </option>
          ))}
        </select>
        <select className="field" value={filters.year} onChange={(event) => setFilters({ ...filters, year: event.target.value })}>
          {YEARS.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
        <input className="field" placeholder="Patient Name" value={filters.search} onChange={(event) => setFilters({ ...filters, search: event.target.value })} />
        <input className="field" placeholder="Insurance Company" value={filters.insuranceCompany} onChange={(event) => setFilters({ ...filters, insuranceCompany: event.target.value })} />
        <select className="field" value={filters.status} onChange={(event) => setFilters({ ...filters, status: event.target.value })}>
          <option value="">Status</option>
          {INVOICE_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </FilterBar>

      {loading ? (
        <LoadingSkeleton rows={7} />
      ) : (
        <DataTable
          columns={columns}
          data={data || []}
          searchable
          searchPlaceholder="Search invoices..."
          actions={(row) => (
            <div className="flex flex-wrap gap-2">
              <button className="btn-secondary" onClick={() => navigate(`/billing/invoice-details/${row.id}`)}>
                <Eye className="h-4 w-4" />
                View Invoice
              </button>
              <button className="btn-secondary" onClick={() => showToast(`Preparing PDF for ${row.id}`)}>
                <Download className="h-4 w-4" />
                Download PDF
              </button>
              <button className="btn-secondary" onClick={() => showToast(`Opening payment details for ${row.id}`)}>
                <WalletCards className="h-4 w-4" />
                View Payment Details
              </button>
            </div>
          )}
        />
      )}
    </div>
  );
}

export default InvoiceHistory;
