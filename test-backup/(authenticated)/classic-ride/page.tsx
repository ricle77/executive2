import ClassicRideForm from "./ClassicRideForm";
import FormProvider from "./FormContext";

export default function Page() {
  return (
    <div>
      <FormProvider>
        <ClassicRideForm />
      </FormProvider>
    </div>
  );
}
