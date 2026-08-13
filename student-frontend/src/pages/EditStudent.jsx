import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getStudent, updateStudent } from "../api/studentApi";
import toast from "react-hot-toast";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formdata, setFormdata] = useState({
    name: "",
    roll_no: "",
    standard: "",
    subject: "",
  });

  // GET STUDENT BY ID
  useEffect(() => {
    const fetchStudent = async () => {
      try {
        console.log("Student ID:", id);

        const data = await getStudent(id);

        console.log("Student data:", data);

        setFormdata({
          name: data.name || "",
          roll_no: data.roll_no || "",
          standard: data.standard || "",
          subject: data.subject || "",
        });
      } catch (error) {
        console.log("Error:", error);
      }
    };

    if (id) {
      fetchStudent();
    }
  }, [id]);

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value,
    });
  };

  // UPDATE STUDENT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = await updateStudent(id, {
        name: formdata.name,
        roll_no: Number(formdata.roll_no),
        standard: formdata.standard,
        subject: formdata.subject,
      });

      console.log("Updated student:", data);

      toast.success("Student updated successfully!");

      navigate("/");
    } catch (error) {
      console.log("Update error:", error);
      toast.error("Failed to update student");
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <button
        type="button"
        onClick={() => navigate("/")}
        className="mb-4 rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
      >
        ← Back
      </button>

      <div className="mx-auto max-w-md rounded-xl bg-white p-6 shadow">

        <h1 className="mb-6 text-2xl font-bold text-gray-800">
          Edit Student
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="name"
            value={formdata.name}
            onChange={handleChange}
            placeholder="Student Name"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-xs outline-none focus:border-blue-500"
          />

          <input
            name="roll_no"
            value={formdata.roll_no}
            onChange={handleChange}
            placeholder="Roll No"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-xs outline-none focus:border-blue-500"
          />

          <input
            name="standard"
            value={formdata.standard}
            onChange={handleChange}
            placeholder="Standard"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-xs outline-none focus:border-blue-500"
          />

          <input
            name="subject"
            value={formdata.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-xs outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            className="w-full rounded-md border border-gray-600 bg-transparent px-4 py-2 text-xs text-gray-600 hover:bg-gray-200"
          >
            Update Student
          </button>

        </form>
      </div>
    </div>
  );
};

export default EditStudent;