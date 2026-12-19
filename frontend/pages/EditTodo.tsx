
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

interface Todo {
  _id: string;
  title: string;
  description: string;
}

function EditTodo() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Fetch the existing todo
  useEffect(() => {
  const token = localStorage.getItem("token");

  fetch(`http://localhost:5000/todos/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error("Failed to fetch todo");
      }

      return res.json();
    })
    .then((data: Todo) => {
      setTitle(data.title);
      setDescription(data.description);
    })
    .catch((err) => {
      console.log("Error fetching todo:", err);
    });
}, [id]);

  // Update todo
  const updateTodo = () => {
  const token = localStorage.getItem("token");

  fetch(`http://localhost:5000/todos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      title: title,
      description: description
    }),
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error("Failed to update todo");
      }

      return res.json();
    })
    .then((data) => {
      console.log("Todo updated:", data);
      alert("Todo updated successfully!");
      navigate("/home");
    })
    .catch((err) => {
      console.log("Error updating todo:", err);
    });
};

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md p-6">
        <h1 className="text-2xl font-bold text-blue-600 mb-10">
          MyTodo
        </h1>

        <div className="space-y-4">
          <button
            onClick={() => navigate("/home")}
            className="w-full text-left p-3 rounded-lg hover:bg-gray-100"
          >
            🏠 Home
          </button>

          <button
            onClick={() => navigate("/add-todo")}
            className="w-full text-left p-3 rounded-lg hover:bg-gray-100"
          >
            ➕ Add Todo
          </button>

          <button className="w-full text-left p-3 rounded-lg hover:bg-gray-100">
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">

        <h1 className="text-3xl font-bold mb-2">
          Edit Todo
        </h1>

        <p className="text-gray-500 mb-8">
          Update your task details.
        </p>

        <div className="bg-white rounded-xl shadow-sm p-8 max-w-2xl">

          {/* Title */}
          <div className="mb-6">
            <label className="block font-medium mb-2">
              Todo Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Description */}
          <div className="mb-6">
            <label className="block font-medium mb-2">
              Description
            </label>

            <textarea
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 justify-end">

            <button
              onClick={() => navigate("/home")}
              className="px-5 py-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200"
            >
              Cancel
            </button>

            <button
              onClick={updateTodo}
              className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Update Todo
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default EditTodo;
