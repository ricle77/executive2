import FormProvider from "./FormContext";
import ClassicRideForm from "./SharedRideForm";

export default function Page() {
  return (
    <div>
      <FormProvider>
        <ClassicRideForm />
      </FormProvider>
    </div>
  );
}
