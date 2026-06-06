import { useState } from "react";
import PatientBillingTable from "../components/billing/PatientBillingTable";
import EmptyState from "../components/common/EmptyState";
import FilterBar from "../components/common/FilterBar";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import SummaryCard from "../components/common/SummaryCard";
import { useAsync } from "../hooks/useAsync";
import { getBillingDashboard } from "../services/billingService";
import { MONTHS, YEARS } from "../utils/constants";
import { currency, monthLabel } from "../utils/formatters";

function BillingDashboard() {
  const [filters, setFilters] = useState({
    month: 5,
    year: 2026,
    search: "",
    insuranceCompany: "",
    referralSource: "",
    sessionType: "",
    invoiceStatus: ""
  });

  const { data, loading } = useAsync(() => getBillingDashboard(filters), [JSON.stringify(filters)]);
  const rows = data || [];

  return (
    <div className="space-y-6">
      <FilterBar title="Billing Dashboard" description={`Generate monthly invoices for ${monthLabel(filters.month, filters.year)} based on visits, pricing rules, and compulsory components.`}>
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
        <input className="field" placeholder="Patient Search" value={filters.search} onChange={(event) => setFilters({ ...filters, search: event.target.value })} />
        <input className="field" placeholder="Insurance Company Filter" value={filters.insuranceCompany} onChange={(event) => setFilters({ ...filters, insuranceCompany: event.target.value })} />
        <input className="field" placeholder="Referral Source Filter" value={filters.referralSource} onChange={(event) => setFilters({ ...filters, referralSource: event.target.value })} />
        <select className="field" value={filters.sessionType} onChange={(event) => setFilters({ ...filters, sessionType: event.target.value })}>
          <option value="">Session Type Filter</option>
          <option value="Individual">Individual</option>
          <option value="Group">Group</option>
        </select>
        <select className="field" value={filters.invoiceStatus} onChange={(event) => setFilters({ ...filters, invoiceStatus: event.target.value })}>
          <option value="">Invoice Status Filter</option>
          <option value="Ready">Ready</option>
          <option value="Review">Review</option>
        </select>
      </FilterBar>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard title="Patients With Visits" value={rows.length} subtitle="Selected month cohort" />
        <SummaryCard title="Estimated Revenue" value={currency(rows.reduce((sum, row) => sum + row.estimatedBillAmount, 0))} subtitle="Session billing plus auto charges" />
        <SummaryCard title="Individual Sessions" value={rows.reduce((sum, row) => sum + row.individualCount, 0)} subtitle="Insurance-based rate plans" />
        <SummaryCard title="Group Sessions" value={rows.reduce((sum, row) => sum + row.groupCount, 0)} subtitle="Visit counts for group therapy" />
      </div>

      {loading ? (
        <LoadingSkeleton rows={8} />
      ) : rows.length ? (
        <PatientBillingTable rows={rows} month={filters.month} year={filters.year} />
      ) : (
        <EmptyState title="No billable patients found" description="Only patients with visits in the selected month appear here. Adjust the filters to broaden the list." />
      )}
    </div>
  );
}

export default BillingDashboard;
