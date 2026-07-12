import FormDialog from "./form-dialog";
import InputField from "./input-field";

export default function TripForm() {
  return (
    <FormDialog title="Create Trip">

      <InputField
        label="Vehicle"
        placeholder="KA01AB1234"
      />

      <InputField
        label="Driver"
        placeholder="Rahul Kumar"
      />

      <InputField
        label="Source"
        placeholder="Mysuru"
      />

      <InputField
        label="Destination"
        placeholder="Bengaluru"
      />

      <InputField
        label="Departure Time"
        placeholder="09:00 AM"
      />

      <InputField
        label="Expected Arrival"
        placeholder="12:30 PM"
      />

    </FormDialog>
  );
}