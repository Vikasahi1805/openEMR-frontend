import { Eye, FilePlus2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import DataTable from "../common/DataTable";
import StatusBadge from "../common/StatusBadge";
import { currency, formatDate } from "../../utils/formatters";

function PatientBillingTable({ rows, month, year }) {
  const navigate = useNavigate();

  const columns = [
    { key: "name", label: "Patient Name" },
    { key: "mrn", label: "MRN" },
    { key: "insuranceCompany", label: "Insurance Company" },
    { key: "referralSource", label: "Referral Source" },
    { key: "dateJoined", label: "Date Joined", render: (value) => formatDate(value) },
    { key: "totalVisits", label: "Total Visits" },
    { key: "individualCount", label: "Individual Sessions" },
    { key: "groupCount", label: "Group Sessions" },
    { key: "estimatedBillAmount", label: "Estimated Bill Amount", render: (value) => currency(value) },
    { key: "invoiceStatus", label: "Invoice Status", render: (value) => <StatusBadge status={value} /> }
  ];

  return (
    <DataTable
      columns={columns}
      data={rows}
      searchable
      searchPlaceholder="Search patient, MRN, insurance, referral..."
      actions={(row) => (
        <div className="flex flex-wrap gap-2">
          <button className="btn-secondary" onClick={() => navigate(`/billing/invoice/${row.id}/${year}-${String(month).padStart(2, "0")}`)}>
            <Eye className="h-4 w-4" />
            View Details
          </button>
          <button className="btn-primary" onClick={() => navigate(`/billing/invoice/${row.id}/${year}-${String(month).padStart(2, "0")}`)}>
            <FilePlus2 className="h-4 w-4" />
            Generate Invoice
          </button>
        </div>
      )}
    />
  );
}

export default PatientBillingTable;
