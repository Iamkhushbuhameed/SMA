import React from "react";
import { Trash2 } from "lucide-react";
import toast from "react-hot-toast";

function DeleteStudent({ id, onDelete }) {

    const handleDelete = async () => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:5000/api/student/${id}`,
                {
                    method: "DELETE",
                }
            );

            if (!response.ok) {
                throw new Error("Failed to delete student");
            }

            const data = await response.json();

            console.log(data);

            toast.success("Student deleted successfully!");

            // Tell StudentList that deletion was successful
            if (onDelete) {
                onDelete(id);
            }
        } catch (error) {
            console.error("Delete error:", error);
            toast.error("Failed to delete student");
        }
    };
    return (
        <button
            onClick={handleDelete}
            className="text-red-600 hover:text-red-800"
        >
            <Trash2 size={15} />
        </button>
    );
}

export default DeleteStudent;