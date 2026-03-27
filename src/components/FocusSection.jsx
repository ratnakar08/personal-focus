import { isOverdue } from '../utils/taskManager';

export default function FocusSection({ tasks, toggleFocus, updateStatus, deleteTask }) {
  const focusTasks = tasks.filter(t => t.isFocus && t.status !== 'done');

  if (focusTasks.length === 0) return null;

  return (
    <div className="focus-section">
      <div className="focus-header">
        <h2>★ Today's Focus</h2>
        <span className="badge badge-outline">{focusTasks.length}/3 Tasks</span>
      </div>
      <div className="focus-grid">
        {focusTasks.map(task => {
           const overdue = isOverdue(task.deadline);
           const classes = `task-card is-focus ${overdue ? 'is-overdue' : ''}`;
           return (
             <div key={task.id} className={classes}>
                <div className="task-header">
                  <span className="task-title">{task.title}</span>
                  <div className="task-actions">
                    {task.status === 'todo' && (
                       <button 
                         className="icon-btn" 
                         title="Start Task"
                         onClick={() => updateStatus(task.id, 'doing')}
                       >
                         ▶️
                       </button>
                    )}
                    <button className="icon-btn active star" onClick={() => toggleFocus(task.id)} title="Remove from Focus">
                      ★
                    </button>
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
                </div>
             </div>
           );
        })}
      </div>
    </div>
  );
}
