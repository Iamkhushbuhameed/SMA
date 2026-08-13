import { useState} from "react";
import { useNavigate , useParams } from "react-router-dom";
import { useEffect } from "react";
import toast from "react-hot-toast";

const StudentForm = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [formdata, setFormdata] = useState({
    name: "",
    roll_no: "",
    standard: "",
    subject: "",
  });

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("http://localhost:5000/api/student", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...formdata,
        roll_no: Number(formdata.roll_no),
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to add student");
    }

    const data = await response.json();

    console.log(data);

    toast.success("Student added successfully!");

    setFormdata({
      name: "",
      roll_no: "",
      standard: "",
      subject: "",
    });
  } catch (error) {
    console.log(error);
    toast.error("Failed to add student");
  }
};
  

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="mb-4 rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm text-gray-600 hover:bg-gray-200"
      >
        ← Back
      </button>


      <div className="mx-auto max-w-md rounded-lg bg-white p-5 shadow">

        <h1 className="mb-4 text-xl font-bold text-gray-800">
          Add Student
        </h1>

        <form onSubmit={handleSubmit} className="space-y-3">

          <input
            type="text"
            placeholder="Student Name"
            value={formdata.name}
            onChange={(e) =>
              setFormdata({
                ...formdata,
                name: e.target.value,
              })
            }
            className="w-full  text-xs rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          />

          <input
            type="number"
            placeholder="Roll No"
            value={formdata.roll_no}
            onChange={(e) =>
              setFormdata({
                ...formdata,
                roll_no: e.target.value,
              })
            }
            className="w-full rounded-md border border-gray-300 px-3 py-2  text-xs outline-none focus:border-blue-500"
          />

          <input
            type="text"
            placeholder="Standard"
            value={formdata.standard}
            onChange={(e) =>
              setFormdata({
                ...formdata,
                standard: e.target.value,
              })
            }
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-xs outline-none focus:border-blue-500"
          />

          <input
            type="text"
            placeholder="Subject"
            value={formdata.subject}
            onChange={(e) =>
              setFormdata({
                ...formdata,
                subject: e.target.value,
              })
            }
            className="w-full rounded-md border border-gray-300 px-3 py-2  text-xs outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="mb-4  w-full rounded-md border border-gray-300 bg-transparent px-4 py-2 text-xs text-gray-600 hover:bg-gray-200"
          >
            Add Student
          </button>

        </form>
      </div>
    </div>
  );
};

export default StudentForm;