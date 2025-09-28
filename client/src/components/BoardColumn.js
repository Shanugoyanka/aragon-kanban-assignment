import React from "react";
import TaskCard from "./TaskCard";

function BoardColumn({ status, board, setBoards }) {
  const tasks = (board.tasks || []).filter((t) => t.status === status);

  const handleDrop = async (e) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("taskId");
    const task = board.tasks.find((t) => t.id === Number(taskId));
    if (!task || task.status === status) return;

    try {
      // Update backend using PUT
      const res = await fetch(`http://localhost:4000/tasks/${task.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          title: task.title,
          description: task.description,
          status, // only change status
          boardId: task.boardId
        }),
      });

      if (!res.ok) throw new Error("Failed to update task");

      const updatedTask = await res.json();

      // Update frontend state
      setBoards((prev) =>
        prev.map((b) =>
          b.id === board.id
            ? {
                ...b,
                tasks: b.tasks.map((t) => (t.id === updatedTask.id ? updatedTask : t)),
              }
            : b
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const handleDragOver = (e) => e.preventDefault(); // Allow drop

  return (
    <div
      className="p-4 rounded flex-1 min-w-[250px] min-h-[200px]"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <h3 className="text-lg font-bold mb-2 capitalize text-[#6e707c]">{status}</h3>
      <div className="flex flex-col gap-2">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} board={board} setBoards={setBoards} />
        ))}
      </div>
    </div>
  );
}

export default BoardColumn;
