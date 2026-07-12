import FormDialog from "./form-dialog";
import InputField from "./input-field";

export default function VehicleForm() {
  return (
    <FormDialog title="Register Vehicle">

      <InputField
        label="Registration Number"
        placeholder="KA01AB1234"
      />

      <InputField
        label="Vehicle Name"
        placeholder="Tata Ace"
      />

      <InputField
        label="Vehicle Type"
        placeholder="Mini Truck"
      />

      <InputField
        label="Capacity"
        placeholder="500kg"
      />

      <InputField
        label="Fuel Type"
        placeholder="Diesel"
      />

      <InputField
        label="Assigned Driver"
        placeholder="Rahul Kumar"
      />

    </FormDialog>
  );
}