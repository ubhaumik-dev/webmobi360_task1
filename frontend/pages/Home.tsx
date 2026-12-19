import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface Todo {
  _id: string;
  title: string;
  description: string;
  createdAt: string;
  doneAt: string;
  completed: boolean;
}

function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const navigate = useNavigate();

  const activeTodos = todos?.filter((todo) => !todo.completed);

  const completedTodos = todos?.filter((todo) => todo.completed);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost:5000/todos", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setTodos(data);
      })
      .catch((err) => {
        console.log("Error loading data", err);
      });
  }, []);
  const deleteTodo = () => {
    if (!deleteId) return;

    const token = localStorage.getItem("token");

    fetch(`http://localhost:5000/todos/${deleteId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to delete todo");
        }

        setTodos((prevTodos) =>
          prevTodos.filter((todo) => todo._id !== deleteId),
        );

        setShowDeleteModal(false);
        setDeleteId(null);
      })
      .catch((err) => {
        console.log("Error deleting todo:", err);
      });
  };
  const markAsDone = (id: string) => {
  const token = localStorage.getItem("token");

  fetch(`http://localhost:5000/todos/${id}/done`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
  })
    .then((res) => {
      if (!res.ok) {
        throw new Error("Failed to mark todo as done");
      }

      return res.json();
    })
    .then((data) => {
      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo._id === id
            ? {
                ...todo,
                completed: true,
                completedAt: data.todo.completedAt
              }
            : todo
        )
      );
    })
    .catch((err) => {
      console.log("Error marking it done", err);
    });
};

  const openDeleteModal = (id: string) => {
    setDeleteId(id);
    setShowDeleteModal(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md p-6">
        <h1 className="text-2xl font-bold text-blue-600 mb-10">MyTodo</h1>

        <div className="space-y-4">
          <button className="w-full text-left p-3 rounded-lg bg-blue-100 text-blue-600">
            🏠 Home
          </button>

          <button
            className="w-full text-left p-3 rounded-lg hover:bg-gray-100"
            onClick={() => {
              navigate("/add-todo");
            }}
          >
            ➕ Add Todo
          </button>

          <button
            className="w-full text-left p-3 rounded-lg hover:bg-gray-100"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">
        <h1 className="text-3xl font-bold mb-2">My Todos</h1>

        <p className="text-gray-500 mb-8">Manage your daily tasks here.</p>

        <div className="max-w-[60%] flex justify-between items-center">
          <h2 className="text-xl font-bold mt-8 mb-4">All Todos</h2>
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 "
            onClick={() => {
              navigate("/add-todo");
            }}
          >
            + Add Todo
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 max-w-3xl">
          {/* Display Todos */}
          {activeTodos?.map((todo) => (
            <div
              key={todo._id}
              className="flex justify-between items-center border-b py-4"
            >
              <div>
                <h3 className="font-semibold">{todo.title}</h3>
                <p className="text-gray-500 text-sm">{todo.description}</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => markAsDone(todo._id)}
                  className="bg-green-50 text-green-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-600 hover:text-white transition"
                >
                  Done
                </button>

                <button
                  className="bg-blue-50 text-blue-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-600 hover:text-white transition"
                  onClick={() => navigate(`/edit-todo/${todo._id}`)}
                >
                  Edit
                </button>

                <button
                  className="bg-red-50 text-red-500 px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-500 hover:text-white transition"
                  onClick={() => openDeleteModal(todo._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
        <h2 className="text-xl font-bold mt-8 mb-4">Completed Todos</h2>
        <div className="bg-white rounded-xl shadow-sm p-6 max-w-3xl">
          {completedTodos?.map((todo) => (
            <div
              key={todo._id}
              className="flex justify-between items-center border-b py-4"
            >
              <div>
                <h3 className="font-semibold line-through text-gray-400">
                  {todo.title}
                </h3>

                <p className="text-gray-400 text-sm line-through">
                  {todo.description}
                </p>
              </div>

              <span className="text-green-600 text-sm font-medium">
                Completed ✓
              </span>
            </div>
          ))}
        </div>
      </div>
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-8 rounded-xl shadow-lg w-96">
            <h2 className="text-xl font-bold mb-3">Delete Todo?</h2>

            <p className="text-gray-500 mb-6">
              Are you sure you want to delete this todo?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteId(null);
                }}
                className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200"
              >
                Cancel
              </button>

              <button
                onClick={deleteTodo}
                className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
