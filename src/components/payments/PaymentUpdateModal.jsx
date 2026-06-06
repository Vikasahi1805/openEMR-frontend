import { useForm } from "react-hook-form";
import FormModal from "../common/FormModal";

function PaymentUpdateModal({ open, record, onClose, onSave }) {
  const { register, handleSubmit } = useForm({
    values: {
      invoiceNumber: record?.id || "",
      patientName: record?.patientName || "",
      insuranceCompany: record?.insuranceCompany || "",
      invoiceAmount: record?.amount || "",
      etfNumber: record?.etfNumber || "",
      paymentDate: record?.paymentDate || "",
      paymentMonth: record?.invoiceMonth || "",
      coverageStart: "2026-05-01",
      coverageEnd: "2026-05-31",
      amountReceived: record?.amountReceived || "",
      remarks: ""
    }
  });

  return (
    <FormModal open={open} title="Update Payment" onClose={onClose}>
      <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit(onSave)}>
        {[
          ["Invoice Number", "invoiceNumber"],
          ["Patient Name", "patientName"],
          ["Insurance Company", "insuranceCompany"],
          ["Invoice Amount", "invoiceAmount", "number"],
          ["ETF No.", "etfNumber"],
          ["Payment Date", "paymentDate", "date"],
          ["Payment Month", "paymentMonth"],
          ["Coverage Period Start Date", "coverageStart", "date"],
          ["Coverage Period End Date", "coverageEnd", "date"],
          ["Amount Received", "amountReceived", "number"]
        ].map(([label, name, type]) => (
          <label key={name} className="text-sm font-medium text-slate-700">
            {label}
            <input className="field mt-2" type={type || "text"} {...register(name)} />
          </label>
        ))}
        <label className="text-sm font-medium text-slate-700 md:col-span-2">
          Remarks
          <textarea className="field mt-2 min-h-24" {...register("remarks")} />
        </label>
        <div className="flex justify-end gap-3 md:col-span-2">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            Save Payment
          </button>
        </div>
      </form>
    </FormModal>
  );
}

export default PaymentUpdateModal;
