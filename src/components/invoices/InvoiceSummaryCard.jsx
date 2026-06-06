import { currency } from "../../utils/formatters";

function InvoiceSummaryCard({ summary }) {
  return (
    <div className="panel p-5">
      <h3 className="text-lg font-semibold text-slate-900">Invoice Summary</h3>
      <div className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between"><span className="text-oe-muted">Session Charges Total</span><span>{currency(summary.sessionTotal)}</span></div>
        <div className="flex justify-between"><span className="text-oe-muted">Compulsory Charges Total</span><span>{currency(summary.componentTotal)}</span></div>
        <div className="flex justify-between"><span className="text-oe-muted">Tax</span><span>{currency(summary.tax)}</span></div>
        <div className="flex justify-between"><span className="text-oe-muted">Discount</span><span>-{currency(summary.discount)}</span></div>
        <div className="flex justify-between border-t border-[#ead6d2] pt-3 text-base font-semibold"><span>Grand Total</span><span>{currency(summary.grandTotal)}</span></div>
      </div>
    </div>
  );
}

export default InvoiceSummaryCard;
