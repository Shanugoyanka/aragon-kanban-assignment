import React from "react";

function TaskCard({ task, board, setBoards }) {
  const deleteTask = async () => {
    try {
      await fetch(`http://localhost:4000/tasks/${task.id}`, { method: "DELETE" });
      setBoards((prev) =>
        prev.map((b) =>
          b.id === board.id
            ? { ...b, tasks: b.tasks.filter((t) => t.id !== task.id) }
            : b
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-[#2c2c37] p-2 rounded hover:shadow-lg cursor-pointer relative"
    draggable
    onDragStart={(e) => e.dataTransfer.setData("taskId", task.id)}>
      <h4 className="font-semibold">{task.title}</h4>
      <p className="text-sm text-[#6e707c]">{task.description}</p>
      {/* <p className="text-xs italic">{task.status}</p> */}

      {/* Trash Icon */}
      <button
        className="absolute top-1 right-1 text-red-500 hover:text-red-700"
        onClick={deleteTask}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M1 7h22M8 7V4a1 1 0 011-1h6a1 1 0 011 1v3"
          />
        </svg>
      </button>
    </div>
  );
}

export default TaskCard;
