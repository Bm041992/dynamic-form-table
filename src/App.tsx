import { useState } from "react";
import FormRenderer from "./components/FormRenderer";
import TableRenderer from "./components/TableRender";
import { userFormSchema } from "./schema/formSchema";
import { userTableConfig } from "./schema/tableConfig";
import { initialData } from "./data/initialData";

function App() {
  const [data, setData] = useState(initialData);

  const handleSubmit = async (formData: any) => {

    await new Promise((res) => setTimeout(res, 1000));
    setData(prev => [formData, ...prev]);
    
    console.log("Submitted Data:", formData);
  };

  return (
    <>
        <div className="p-5">
          <h1 className="text-xl font-bold mb-4 text-center">
            Add User Form
          </h1>
          <FormRenderer schema={userFormSchema} onSubmit={handleSubmit} />

          <hr className="my-6 border-gray-300" />
          
          <TableRenderer data={data} columns={userTableConfig.columns} />
        </div>
    </>
  )
}

export default App
