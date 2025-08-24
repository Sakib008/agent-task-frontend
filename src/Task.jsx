import { ArrowUp } from "lucide-react";
import { useState } from "react";

const Task = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
    console.log("Selected File: ", event.target.files[0]);
  };
  return (
    <div className="max-w-screen-2xl relative flex justify-center items-center mx-auto p-8 h-[80vh] rounded-2xl border-2 border-gray-500">
      <label onClick={handleFileChange} htmlFor="taskFile"
        className="p-8 text-white cursor-pointer text-4xl rounded-2xl bg-gradient-to-r from-purple-500 to-blue-600 font-medium"
      >
        <div className="flex flex-col justify-center items-center p-4 hover:transform hover:scale-110 transition-transform duration-200 ">

        <p className="cursor-pointer">Upload Task File</p>
        <span className=" pt-2">
          <ArrowUp size={50} />
        </span>
        </div>
      </label>
      <input
        className="hidden "
        type="file"
        name="taskFile"
        id="taskFile"
        accept=".csv,.xlsx,.xls"
      />
      {selectedFile && (
        <div className="mt-4 text-center">
          <p className="text-lg font-semibold">Selected File:</p>
          <p className="text-md">{selectedFile?.name}</p>
        </div>
      )}
    </div>
  );
};

export default Task;
