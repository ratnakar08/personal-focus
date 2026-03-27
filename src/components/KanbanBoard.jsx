import { useState } from 'react';
import { sortTasks, isOverdue } from '../utils/taskManager';

export default function KanbanBoard({ tasks, updateStatus, toggleFocus, focusCount, deleteTask }) {
  const columns = ['todo', 'doing', 'done'];
  const [draggedTaskId, setDraggedTaskId] = useState(null);

  const handleDragStart = (e, taskId) => {
    setDraggedTaskId(taskId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', taskId);
    setTimeout(() => {
      if (e.target) e.target.classList.add('dragging');
    }, 0);
  };

  const handleDragEnd = (e) => {
    setDraggedTaskId(null);
    if (e.target) e.target.classList.remove('dragging');
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e, status) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain') || draggedTaskId;
    if (taskId) {
      updateStatus(taskId, status);
    }
  };

  const renderColumn = (status) => {
    // Collect and Sort the tasks
    const rawColTasks = tasks.filter(t => t.status === status);
    const colTasks = sortTasks(rawColTasks);
    
    const title = {
      todo: 'To Do',
      doing: 'Doing',
      done: 'Done'
    }[status];

    return (
      <div 
        key={status} 
        className="kanban-column"
        onDragOver={handleDragOver}
        onDrop={(e) => handleDrop(e, status)}
      >
        <div className="column-header">
          {title}
          <span className="column-count">{rawColTasks.length}</span>
        </div>
        <div className="column-content">
          {colTasks.length === 0 && <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center', marginTop: '1rem' }}>No tasks found.</p>}
          {colTasks.map(task => {
            const overdue = status !== 'done' && isOverdue(task.deadline);
            const classes = `task-card ${task.isFocus ? 'is-focus' : ''} ${overdue ? 'is-overdue' : ''}`;
            
            return (
              <div 
                key={task.id} 
                className={classes}
                draggable
                onDragStart={(e) => handleDragStart(e, task.id)}
                onDragEnd={handleDragEnd}
              >
                <div className="task-header">
                  <span className="task-title" style={{ textDecoration: status === 'done' ? 'line-through' : 'none', color: status === 'done' ? 'var(--text-muted)' : 'var(--text-main)' }}>
                    {task.title}
                  </span>
                  <div className="task-actions">
                    {/* START BUTTON */}
                    {status === 'todo' && (
                       <button 
                         className="icon-btn" 
                         title="Start Task"
                         onClick={() => updateStatus(task.id, 'doing')}
                       >
                         ▶️
                       </button>
                    )}
                    {/* FOCUS BUTTON */}
                    {status !== 'done' && (
                      <button 
                        className={`icon-btn star ${task.isFocus ? 'active' : ''}`}
                        onClick={() => {
                          if (!task.isFocus && focusCount >= 3) {
                            alert('You can only focus on 3 tasks at a time!');
                            return;
                          }
                          toggleFocus(task.id);
                        }}
                        title={task.isFocus ? "Remove from Focus" : "Mark as Focus"}
                      >
                        {task.isFocus ? '★' : '☆'}
                      </button>
                    )}
                    {/* DELETE BUTTON */}
                    <button 
                      className="icon-btn" 
                      onClick={() => deleteTask(task.id)} 
                      title="Delete Task"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                <div className="task-badges">
                  {overdue && <span className="badge badge-high" style={{ border: '1px solid #dc2626'}}>🚨 Overdue</span>}
                  <span className={`badge badge-${task.priority}`}>
                    {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                  </span>
                  {task.deadline && (
                    <span className="badge badge-outline">📅 {task.deadline}</span>
                  )}
                  {task.recurrence !== 'none' && (
                    <span className="badge badge-recur">🔁 {task.recurrence}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="kanban-board">
      {columns.map(col => renderColumn(col))}
    </div>
  );
}
