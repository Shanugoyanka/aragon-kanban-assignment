import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BoardColumn from "../components/BoardColumn";

function BoardPage({ boards, setBoards }) {
  const { id } = useParams();
  const [board, setBoard] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const selected = boards.find((b) => b.id === Number(id));
    if (selected) setBoard(selected);
    else navigate("/"); // if board not found, go home
  }, [id, boards]);

  if (!board) return null;

  return (
    <div className="flex flex-wrap gap-4">
      {["todo", "in-progress", "done"].map((status) => (
        <BoardColumn key={status} status={status} board={board} setBoards={setBoards} />
      ))}
    </div>
  );
}

export default BoardPage;
