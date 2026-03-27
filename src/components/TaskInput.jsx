import { useState } from 'react';
import { generateId } from '../utils/taskManager';

export default function TaskInput({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [deadline, setDeadline] = useState('');
  const [recurrence, setRecurrence] = useState('none');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask({
      id: generateId(),
      title,
      priority,
      deadline,
      recurrence,
      status: 'todo',
      isFocus: false,
      createdAt: new Date().toISOString()
    });

    setTitle('');
    setPriority('medium');
    setDeadline('');
    setRecurrence('none');
  };

  return (
    <form className="task-input-form" onSubmit={handleSubmit}>
      <div className="input-group flex-2">
        <label>New Task *</label>
        <input 
          type="text" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="What do you need to do?" 
        />
      </div>
      <div className="input-group">
        <label>Priority</label>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
      <div className="input-group">
        <label>Deadline</label>
        <input 
          type="date" 
          value={deadline} 
          onChange={(e) => setDeadline(e.target.value)} 
        />
      </div>
      <div className="input-group">
        <label>Repeat</label>
        <select value={recurrence} onChange={(e) => setRecurrence(e.target.value)}>
          <option value="none">Never</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
        </select>
      </div>
      <button type="submit" className="btn-primary" disabled={!title.trim()}>
        Add Task
      </button>
    </form>
  );
}
