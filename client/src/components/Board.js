import React from 'react';
import TaskColumn from './TaskColumn';

function Board({ board }) {
  const statuses = ['todo', 'inprogress', 'done'];
  return (
    <div className="bg-slate-800 rounded-lg p-4">
      <h2 className="text-lg font-semibold mb-2">{board.title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {statuses.map(status => (
          <TaskColumn key={status} status={status} tasks={board.tasks.filter(t => t.status === status)} />
        ))}
      </div>
    </div>
  );
}

export default Board;