import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentList from "./pages/StudentList";
import StudentForm from "./pages/StudentForm";
import EditStudent from "./pages/EditStudent";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <BrowserRouter>

     <Toaster position="top-right" />
     
      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/add-student" element={<StudentForm />} />
        <Route
          path="/edit-student/:id"
          element={<EditStudent />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;