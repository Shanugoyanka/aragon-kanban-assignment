import React, { useState } from 'react';
import TaskCard from './TaskCard';

function TaskColumn({ status, tasks }) {
  const [dragOver, setDragOver] = useState(false);

  return (
    <div
      className={`rounded p-2 min-h-[200px] ${dragOver ? 'bg-slate-700' : 'bg-slate-900'}`}
      onDragOver={e => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={() => setDragOver(false)}
    >
      <h3 className="capitalize font-medium mb-2">{status}</h3>
      {tasks.map(task => <TaskCard key={task.id} task={task} />)}
    </div>
  );
}

export default TaskColumn;