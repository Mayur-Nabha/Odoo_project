import FormDialog from "./form-dialog";
import InputField from "./input-field";

export default function MaintenanceForm() {
  return (
    <FormDialog title="Schedule Maintenance">

      <InputField
        label="Vehicle"
        placeholder="KA09XY5678"
      />

      <InputField
        label="Service Type"
        placeholder="Brake Inspection"
      />

      <InputField
        label="Mechanic"
        placeholder="Ramesh"
      />

      <InputField
        label="Date"
        placeholder="15 July 2026"
      />

      <InputField
        label="Estimated Cost"
        placeholder="₹4,500"
      />

    </FormDialog>
  );
}