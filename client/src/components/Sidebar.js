import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Sidebar({ boards, toggleMode, dark, selectedBoardId }) {
  const [show, setShow] = useState(true);
  const navigate = useNavigate();

  const goToCreateBoard = () => {
    navigate("/boards/new"); // new route for create board form
  };

  const deleteBoard = async (id) => {
    try {
      await fetch(`http://localhost:4000/boards/${id}`, { method: "DELETE" });
      setBoards((prev) => prev.filter((b) => b.id !== id));
    if (location.pathname === "/") {
        window.location.reload(); // refresh if already at home
      } else {
        navigate("/"); // go to home if on another board
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <button className="md:hidden p-2 m-2 bg-[#2c2c37] rounded" onClick={() => setShow(!show)}>
        ☰
      </button>
      <aside className={`${show ? "block" : "hidden"} md:flex md:flex-col md:justify-between w-64 bg-[#2c2c37] p-6 flex-shrink-0 border-r border-[#a4a4ad]`}>
        <div className="text-[#777b8a]">
            <h2 className="text-2xl mb-8 text-white"> Kanban</h2>
            <p className="mb-4 uppercase mb-4"> All Boards ({boards.length})</p>
            <ul>
                {boards.map((b) => (
                   
                      <li key={b.id} className={`${selectedBoardId == b.id ? 'bg-[#6561c4] text-white hover:bg-[#6561c4] -ml-6 pl-6 rounded-r-full w-[calc(100%+24px)]' : ''} mb-2 py-2 rounded hover:bg-slate-700 cursor-pointer flex justify-between w-full`}>
                            <Link to={`/boards/${b.id}`}><>{b.title}</></Link>
                        
                        <button
                            className="text-[#777b8a] hover:text-red-700 mr-2"
                            onClick={() => deleteBoard(b.id)}
                        >
                            <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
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
                        </li>
                ))}
            </ul>
            <button className="mt-4 text-[#6561c4]" onClick={goToCreateBoard}>
                + Create New Board
            </button>
        </div>
        <button onClick={toggleMode} className="mt-auto px-3 py-1 rounded bg-[#6561c4] text-black">{dark ? "Light" : "Dark"} Mode</button>
      </aside>
    </>
  );
}

export default Sidebar;
