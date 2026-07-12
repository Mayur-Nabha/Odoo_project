import FormDialog from "./form-dialog";
import InputField from "./input-field";

export default function DriverForm() {
  return (
    <FormDialog title="Add Driver">

      <InputField
        label="Driver Name"
        placeholder="Rahul Kumar"
      />

      <InputField
        label="Phone Number"
        placeholder="9876543210"
      />

      <InputField
        label="License Number"
        placeholder="DL983445"
      />

      <InputField
        label="License Expiry"
        placeholder="12/08/2028"
      />

      <InputField
        label="Experience"
        placeholder="5 Years"
      />

    </FormDialog>
  );
}