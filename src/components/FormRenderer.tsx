import type { Field } from "../schema/formSchema";
import { useForm } from "react-hook-form";

interface Props  {
    schema: { fields: Field[] }; 
    onSubmit: (data: any) => Promise<void> | void;
}

export default function FormRenderer({ schema, onSubmit }: Props) {
  
  const defaultValues = schema.fields.reduce((acc, field) => {
    if (field.defaultValue !== undefined) {
      acc[field.name] = field.defaultValue;
    }
    return acc;
  }, {} as any);

  const { register, handleSubmit, reset,formState: { isSubmitting }, watch } = useForm({
    defaultValues
  });

  const formValues = watch();
  const onFormSubmit = async (data: any) => {
    await onSubmit(data);
    reset(); 
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4 p-4 border rounded w-1/2 mx-auto">

      {schema.fields.map((field) => {

        if (field.showWhen) {
          const dependentValue = formValues[field.showWhen.field];

          if (dependentValue !== field.showWhen.value) {
            return null;
          }
        }

        switch (field.type) {
          case "text":
          case "number":
          case "date":
            return (
              <div key={field.name}>
                <label>{field.label}</label>
                <input
                  type={field.type}
                  {...register(field.name, { required: field.required })}
                  className="border p-2 w-full"
                />
              </div>
            );

          case "select":
            return (
              <div key={field.name}>
                <label>{field.label}</label>
                <select {...register(field.name)} className="border p-2 w-full">
                  {field.options?.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            );

          case "checkbox":
            return (
              <div key={field.name}>
                <label>
                  <input type="checkbox" {...register(field.name)} />&nbsp;
                  {field.label}
                </label>
              </div>
            );

          default:
            return null;
        }
      })}

      <button disabled={isSubmitting} className="bg-blue-500 text-white px-4 py-2 disabled:bg-gray-400">
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}