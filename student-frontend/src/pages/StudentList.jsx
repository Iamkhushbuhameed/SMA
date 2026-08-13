import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStudents } from "../api/studentApi";
import { useNavigate } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import DeleteStudent from "./DeleteStudent";
import { Toaster } from "react-hot-toast";

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate();


  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await getStudents();
        setStudents(data);
      } catch (error) {
        console.log("Error:", error);
      }
    };

    fetchStudents();
  }, []);



  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-6xl">

        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-800">
            SMA
          </h1>

          <Link
            to="/add-student"
            className="mb-1 rounded-md border border-gray-300 bg-transparent px-4 py-2 text-sm text-gray-600 hover:bg-gray-200"
          >
            Add Student
          </Link>
        </div>

      <div className="mx-auto  rounded-lg border border-gray-300 bg-white shadow">
          <div
            style={{
              height: "250px",
              overflowY: "auto",
            }}
          >
         <table className="w-full border-collapse text-xs">

              <thead className="sticky top-0 z-10 bg-gray-200">
                <tr>
                  <th className="border border-gray-300 px-2 py-1 text-left">ID</th>
                  <th className="border border-gray-300 px-2 py-1 text-left">Name</th>
                  <th className="border border-gray-300 px-2 py-1 text-left">Roll No</th>
                  <th className="border border-gray-300 px-2 py-1 text-left">Standard</th>
                  <th className="border border-gray-300 px-2 py-1 text-left">Subject</th>
                  <th className="border border-gray-300 px-2 py-1 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr
                    key={student.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="border border-gray-300 px-2 py-1">
                      {student.id}
                    </td>

                    <td className="border border-gray-300 px-2 py-1">
                      {student.name}
                    </td>

                    <td className="border border-gray-300 px-2 py-1">
                      {student.roll_no}
                    </td>

                    <td className="border border-gray-300 px-2 py-1">
                      {student.standard}
                    </td>

                    <td className="border border-gray-300 px-2 py-1">
                      {student.subject}
                    </td>

                    <td className="border border-gray-300 px-2 py-1">
                      <div className="flex gap-6">
                        <button
                          onClick={() => navigate(`/edit-student/${student.id}`)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Pencil size={15} />
                        </button>

                        <div className="flex gap-2">

                          <DeleteStudent
                            id={student.id}
                            onDelete={(deletedId) => {
                              setStudents((prevStudents) =>
                                prevStudents.filter((student) => student.id !== deletedId)
                              );
                            }}
                          />
                        </div>


                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default StudentList;