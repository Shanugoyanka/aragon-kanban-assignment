import React, { useState } from "react";

function Navbar({ boards, setBoards, selectedBoardId }) {
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("todo");
  const [error, setError] = useState("");

  const board = boards.find((b) => b.id === Number(selectedBoardId));

  const addTask = async () => {
    if (!title.trim()) return setError("Task title required");
    if (!board) return setError("No board selected");

    try {
      const res = await fetch("http://localhost:4000/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, status, boardId: board.id }),
      });
      if (!res.ok) throw new Error("Failed to add task");
      const newTask = await res.json();

      setBoards((prev) =>
        prev.map((b) =>
          b.id === board.id ? { ...b, tasks: [...b.tasks, newTask] } : b
        )
      );

      // reset form and close modal
      setTitle("");
      setDescription("");
      setStatus("todo");
      setError("");
      setShowModal(false);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex justify-between items-center p-4 shadow bg-[#2c2c37] text-white relative border-b border-[#a4a4ad] h-20">
      {board && <h1 className="text-xl font-bold">{board.title}</h1>}

      {board && (
        <button
          className="px-5 py-3 bg-[#6561c4] rounded-full text-white"
          onClick={() => setShowModal(true)}
        >
          + Add New Task
        </button>
      )}

      {error && <p className="text-red-500 ml-4">{error}</p>}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-slate-800 p-6 rounded w-full max-w-md relative">
            <h2 className="text-xl font-bold mb-4">Add Task</h2>
            <input
              type="text"
              placeholder="Task title"
              className="w-full p-2 rounded mb-2 text-black"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              placeholder="Description"
              className="w-full p-2 rounded mb-2 text-black"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <select
              className="w-full p-2 rounded mb-4 text-black"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>

            <div className="flex justify-end space-x-2">
              <button
                className="px-3 py-1 bg-gray-500 rounded text-black"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button
                className="px-3 py-1 bg-green-500 rounded text-black"
                onClick={addTask}
              >
                Add Task
              </button>
            </div>

            {error && <p className="text-red-500 mt-2">{error}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;
