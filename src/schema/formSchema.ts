export type Field = {
  name: string;
  label: string;
  type: string;
  required?: boolean;
  options?: string[];
  defaultValue?: any;
  showWhen?: { field: string; value: any; };
}

export const userFormSchema = {
  fields: [
    {
      name: "name",
      label: "Full Name",
      type: "text",
      required: true,
      defaultValue: ""
    },
    {
      name: "age",
      label: "Age",
      type: "number",
      required: true
    },
    {
      name: "role",
      label: "Role",
      type: "select",
      options: ["Admin", "Manager", "User"],
      defaultValue: "User"
    },
    {
      name: "isActive",
      label: "Active",
      type: "checkbox",
      defaultValue: true
    },
    {
      name: "joiningDate",
      label: "Joining Date",
      type: "date",
      showWhen: { field: "role", value: "Admin" }
    }
  ]
};