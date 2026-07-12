import FormDialog from "./form-dialog";
import InputField from "./input-field";

export default function ExpenseForm() {
  return (
    <FormDialog title="Add Expense">

      <InputField
        label="Vehicle"
        placeholder="KA05PQ1111"
      />

      <InputField
        label="Expense Type"
        placeholder="Fuel"
      />

      <InputField
        label="Amount"
        placeholder="₹3,250"
      />

      <InputField
        label="Date"
        placeholder="12 July 2026"
      />

      <InputField
        label="Remarks"
        placeholder="Fuel refill"
      />

    </FormDialog>
  );
}