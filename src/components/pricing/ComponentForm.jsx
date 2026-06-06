import { useForm } from "react-hook-form";
import FormModal from "../common/FormModal";

function ComponentForm({ open, record, onClose, onSave }) {
  const { register, handleSubmit } = useForm({
    values: record || {
      componentName: "",
      insuranceCompany: "",
      amount: "",
      frequency: "Monthly",
      effectiveDate: "",
      description: ""
    }
  });

  return (
    <FormModal open={open} title={record ? "Edit Compulsory Component" : "Add Compulsory Component"} onClose={onClose}>
      <form className="grid gap-4" onSubmit={handleSubmit(onSave)}>
        <label className="text-sm font-medium text-slate-700">
          Component Name
          <input className="field mt-2" {...register("componentName")} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Insurance Company
          <input className="field mt-2" {...register("insuranceCompany")} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Amount
          <input className="field mt-2" type="number" {...register("amount")} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Frequency
          <select className="field mt-2" {...register("frequency")}>
            <option>Monthly</option>
            <option>Quarterly</option>
            <option>Annually</option>
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">
          Effective Date
          <input className="field mt-2" type="date" {...register("effectiveDate")} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Description
          <textarea className="field mt-2 min-h-24" {...register("description")} />
        </label>
        <div className="flex justify-end gap-3">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            Save Component
          </button>
        </div>
      </form>
    </FormModal>
  );
}

export default ComponentForm;
