export const userTableConfig = {
  columns: [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "age", header: "Age" },
    { accessorKey: "role", header: "Role" },
    { accessorKey: "isActive", header: "Status", cell: ({ getValue }: any) => {
            const value = getValue();

            switch (value) {
            case true:
                return <span className="text-green-600">Active</span>;

            case false:
                return <span className="text-red-600">Inactive</span>;

            default:
                return <span className="text-gray-500">N/A</span>;
            }
        } 
    },
    { accessorKey: "joiningDate", header: "Joining Date",cell: ({ getValue }: any) => getValue() || "N/A" }
  ]
};