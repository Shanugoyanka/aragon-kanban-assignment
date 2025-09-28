import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateBoardPage({ boards, setBoards }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleCreateBoard = async () => {
    if (!title.trim()) {
      setError("Board title cannot be empty");
      return;
    }

    try {
      const res = await fetch("http://localhost:4000/boards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });

      if (!res.ok) throw new Error("Failed to create board");

      const newBoard = await res.json();
      setBoards((prev) => [...prev, { ...newBoard, tasks: [] }]);

      // redirect to the new board page
      navigate(`/boards/${newBoard.id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center h-full">
      <div className="bg-slate-800 p-6 rounded shadow-md w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Create New Board</h2>
        <input
          type="text"
          placeholder="Board title"
          className="w-full p-2 rounded mb-2 text-black"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {error && <p className="text-red-500 mb-2">{error}</p>}
        <button
          onClick={handleCreateBoard}
          className="w-full bg-cyan-500 text-black p-2 rounded"
        >
          Create Board
        </button>
      </div>
    </div>
  );
}

export default CreateBoardPage;
