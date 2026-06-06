import { useForm } from "react-hook-form";
import FormModal from "../common/FormModal";

function PricingRuleForm({ open, record, onClose, onSave }) {
  const { register, handleSubmit } = useForm({
    values: record || {
      insuranceCompany: "",
      effectiveDate: "",
      individualRate: "",
      groupRate: "",
      notes: ""
    }
  });

  return (
    <FormModal open={open} title={record ? "Edit Pricing Rule" : "Add Pricing Rule"} onClose={onClose}>
      <form className="grid gap-4" onSubmit={handleSubmit(onSave)}>
        <label className="text-sm font-medium text-slate-700">
          Insurance Company
          <input className="field mt-2" {...register("insuranceCompany")} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Effective Date
          <input className="field mt-2" type="date" {...register("effectiveDate")} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Individual Session Rate
          <input className="field mt-2" type="number" {...register("individualRate")} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Group Session Rate
          <input className="field mt-2" type="number" {...register("groupRate")} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Notes
          <textarea className="field mt-2 min-h-24" {...register("notes")} />
        </label>
        <div className="flex justify-end gap-3">
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            Save Rule
          </button>
        </div>
      </form>
    </FormModal>
  );
}

export default PricingRuleForm;
