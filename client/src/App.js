import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import BoardPage from "./routes/BoardPage";
import HomePage from "./routes/HomePage";
import CreateBoardPage from "./routes/CreateBoardPage";

function App() {
  const [boards, setBoards] = useState([]);
  const [dark, setDark] = useState(true);
  const location = useLocation();
  const match = location.pathname.match(/\/boards\/(\d+)/);
  const selectedBoardId = match ? match[1] : null;


  useEffect(() => {
    fetch("http://localhost:4000/boards")
      .then((res) => res.json())
      .then((data) => setBoards(data.sort((a,b)=>b.id-a.id))); // Descending order
  }, []);

  const toggleMode = () => setDark(!dark);

  return (
    <div className={`${dark ? "bg-slate-900 text-white" : "bg-white text-slate-900"} min-h-screen flex`}>
      <Sidebar boards={boards} setBoards={setBoards} toggleMode={toggleMode} dark={dark} selectedBoardId={selectedBoardId}/>
      <div className="flex-1 flex flex-col">
        <Navbar boards={boards} setBoards={setBoards} selectedBoardId={selectedBoardId}/>
        <main className="p-4 flex-1 overflow-auto bg-[#23232e]">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/boards/new" element={<CreateBoardPage boards={boards} setBoards={setBoards} />} />
            <Route path="/boards/:id" element={<BoardPage boards={boards} setBoards={setBoards} />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App;
