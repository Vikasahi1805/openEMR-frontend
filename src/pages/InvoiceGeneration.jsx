import { Mail, Printer, Save, XCircle } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import EmptyState from "../components/common/EmptyState";
import LoadingSkeleton from "../components/common/LoadingSkeleton";
import InvoiceSummaryCard from "../components/invoices/InvoiceSummaryCard";
import { useApp } from "../context/AppContext";
import { useAsync } from "../hooks/useAsync";
import { getInvoiceGenerationData } from "../services/billingService";
import { currency, formatDate, monthLabel } from "../utils/formatters";

function InvoiceGeneration() {
  const navigate = useNavigate();
  const { patientId, month: routeMonth } = useParams();
  const { showToast } = useApp();
  const [year, month] = routeMonth.split("-");
  const { data, loading } = useAsync(() => getInvoiceGenerationData(patientId, month, year), [patientId, month, year]);

  if (loading) return <LoadingSkeleton rows={10} />;
  if (!data) return <EmptyState title="Invoice data unavailable" description="The selected patient does not have invoice-ready data for this month." />;

  return (
    <div className="space-y-6">
      <section className="panel p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-oe-muted">Invoice Generation</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-900">{data.patient.name}</h2>
            <p className="mt-1 text-sm text-oe-muted">Invoice Month: {monthLabel(month, year)}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="btn-secondary" onClick={() => showToast("Draft saved successfully.")}>
              <Save className="h-4 w-4" />
              Save Draft
            </button>
            <button className="btn-primary" onClick={() => showToast("Invoice generated successfully.")}>
              Generate Invoice
            </button>
            <button className="btn-secondary" onClick={() => showToast("PDF prepared for download.")}>
              <Printer className="h-4 w-4" />
              Download PDF
            </button>
            <button className="btn-secondary" onClick={() => showToast("Invoice email has been queued.")}>
              <Mail className="h-4 w-4" />
              Email Invoice
            </button>
            <button className="btn-danger" onClick={() => navigate(-1)}>
              <XCircle className="h-4 w-4" />
              Cancel
            </button>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[2fr,1fr]">
        <div className="space-y-6">
          <section className="panel p-5">
            <h3 className="text-xl font-semibold text-slate-900">Patient Information</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {[
                ["Patient Name", data.patient.name],
                ["MRN", data.patient.mrn],
                ["Date of Birth", formatDate(data.patient.dob)],
                ["Insurance Company", data.patient.insuranceCompany],
                ["Referral Source", data.patient.referralSource],
                ["Date Joined", formatDate(data.patient.dateJoined)],
                ["Invoice Month", monthLabel(month, year)]
              ].map(([label, value]) => (
                <div key={label} className="rounded border border-[#efc4bc] bg-[#fff6f3] p-4">
                  <p className="text-xs uppercase tracking-wide text-oe-muted">{label}</p>
                  <p className="mt-2 font-medium text-slate-900">{value}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="table-shell">
            <div className="panel-header">
              <h3 className="text-xl font-semibold text-slate-900">Session Charges</h3>
            </div>
            <div className="overflow-x-auto">
              <table>
                <thead>
                  <tr>
                    {["Visit Date", "Therapy", "Session Type", "Duration", "Quantity", "Rate", "Amount"].map((heading) => (
                      <th key={heading}>{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.sessionCharges.map((row, index) => (
                    <tr key={index}>
                      <td>{formatDate(row.date)}</td>
                      <td>{row.therapy}</td>
                      <td>{row.sessionType}</td>
                      <td>{row.duration} min</td>
                      <td>{row.quantity}</td>
                      <td>{currency(row.rate)}</td>
                      <td>{currency(row.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid gap-3 border-t border-[#ead6d2] bg-[#fff8f6] p-4 md:grid-cols-3">
              <div className="panel p-3 text-sm">Total Visits: {data.summary.totalVisits}</div>
              <div className="panel p-3 text-sm">Individual Session Count: {data.summary.individualCount}</div>
              <div className="panel p-3 text-sm">Group Session Count: {data.summary.groupCount}</div>
            </div>
          </section>

          <section className="panel p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-slate-900">Compulsory Components</h3>
              <span className="status-pill">Auto Applied</span>
            </div>
            <div className="mt-4 space-y-3">
              {data.components.map((component) => (
                <div key={component.id} className="rounded border border-[#efc4bc] bg-[#fff8f6] p-4">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="font-medium text-slate-900">{component.componentName}</p>
                      <p className="text-sm text-oe-muted">{component.appliedReason}</p>
                    </div>
                    <div className="text-sm text-slate-700">
                      {component.frequency} · {currency(component.amount)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="panel p-5">
            <h3 className="text-xl font-semibold text-slate-900">Pricing Rule Information</h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-oe-muted">Insurance Company</span><span>{data.pricingRule.insuranceCompany}</span></div>
              <div className="flex justify-between"><span className="text-oe-muted">Pricing Rule Effective Date</span><span>{formatDate(data.pricingRule.effectiveDate)}</span></div>
              <div className="flex justify-between"><span className="text-oe-muted">Individual Session Rate</span><span>{currency(data.pricingRule.individualRate)}</span></div>
              <div className="flex justify-between"><span className="text-oe-muted">Group Session Rate</span><span>{currency(data.pricingRule.groupRate)}</span></div>
            </div>
          </section>

          <InvoiceSummaryCard summary={data.summary} />
        </div>
      </div>
    </div>
  );
}

export default InvoiceGeneration;
