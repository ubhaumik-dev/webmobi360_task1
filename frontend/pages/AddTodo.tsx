import { useNavigate } from "react-router-dom";
import { useState } from "react";

function AddTodo() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const navigate = useNavigate();
   const addTodo = () => {
  const token = localStorage.getItem("token");

  fetch("http://localhost:5000/todos", {
    method: "POST",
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
        throw new Error("Failed to add todo");
      }

      return res.json();
    })
    .then((data) => {
      console.log("Todo added:", data);
      alert("Todo added successfully!");
      navigate("/home");
    })
    .catch((err) => {
      console.log("Error adding todo:", err);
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

          <button className="w-full text-left p-3 rounded-lg hover:bg-gray-100"
          onClick={()=>{navigate('/home')}}>
            🏠 Home
          </button>

          <button className="w-full text-left p-3 rounded-lg bg-blue-100 text-blue-600">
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
          Add New Todo
        </h1>

        <p className="text-gray-500 mb-8">
          Create a new task for yourself.
        </p>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-sm p-8 max-w-2xl">

          <div className="mb-6">
            <label className="block font-medium mb-2">
              Todo Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e)=>{setTitle(e.target.value)}}
              placeholder="Enter todo title"
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="mb-6">
            <label className="block font-medium mb-2">
              Description
            </label>

            <textarea
            value={description}
            onChange={(e)=>{setDescription(e.target.value)}}
              rows={5}
              placeholder="Describe your task..."
              className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 justify-end">

            <button className="px-5 py-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200"
            onClick={()=>{navigate('/home')}}>
              Cancel
            </button>

            <button className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            onClick={()=>{addTodo()}}>
              + Add Todo
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default AddTodo;
