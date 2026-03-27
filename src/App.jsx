import { useLocalStorage } from './hooks/useLocalStorage';
import { createRecurringTask } from './utils/taskManager';

import TaskInput from './components/TaskInput';
import FocusSection from './components/FocusSection';
import KanbanBoard from './components/KanbanBoard';
import CalendarView from './components/CalendarView';
import ProgressBar from './components/ProgressBar';

export default function App() {
  const [tasks, setTasks] = useLocalStorage('focus-tasks', []);

  const handleAddTask = (newTask) => {
    setTasks((prev) => [newTask, ...prev]);
  };

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks((prev) => {
      // Find current task
      const currentTask = prev.find(t => t.id === taskId);
      if (!currentTask) return prev;

      let updatedTasks = [...prev];

      // Prevent redundant updates
      if (currentTask.status === newStatus) return prev;

      // Handle transition to "doing" with max 2 limit
      if (newStatus === 'doing') {
        const doingCount = prev.filter(t => t.status === 'doing').length;
        if (doingCount >= 2) {
          alert('Too many active tasks! Please finish or move an active task first.');
          return prev;
        }
      }

      // Handle transition to "done"
      if (newStatus === 'done') {
        updatedTasks = updatedTasks.map(t => 
          t.id === taskId ? { 
            ...t, 
            status: newStatus, 
            wasFocus: t.isFocus || t.wasFocus, // Keep track if it was a focus task
            isFocus: false, 
            completedAt: new Date().toISOString() 
          } : t
        );
        
        // Handle recurrence explicitly when a task moves to "done"
        if (currentTask.recurrence !== 'none') {
           const recurringTask = createRecurringTask(currentTask);
           if (recurringTask) {
              updatedTasks.push({ ...recurringTask, status: 'todo', isFocus: false });
           }
        }
      } else {
        // Standard transition (e.g., info -> doing)
        updatedTasks = updatedTasks.map(t => 
          t.id === taskId ? { ...t, status: newStatus } : t
        );
      }

      return updatedTasks;
    });
  };

  const toggleFocus = (taskId) => {
    setTasks((prev) => {
      const task = prev.find(t => t.id === taskId);
      if (!task) return prev;
      
      const currentFocusCount = prev.filter(t => t.isFocus && t.status !== 'done').length;
      
      if (!task.isFocus && currentFocusCount >= 3) {
        return prev; // Handled in Kanban UI via alert
      }

      return prev.map(t => t.id === taskId ? { ...t, isFocus: !t.isFocus } : t);
    });
  };

  const deleteTask = (taskId) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
    }
  };

  const focusCount = tasks.filter(t => t.isFocus && t.status !== 'done').length;

  return (
    <div className="app-container">
      <header>
        <div className="logo">Focus</div>
        <ProgressBar tasks={tasks} />
      </header>

      <TaskInput onAddTask={handleAddTask} />

      <FocusSection tasks={tasks} toggleFocus={toggleFocus} updateStatus={updateTaskStatus} deleteTask={deleteTask} />

      <div className="main-content">
        <KanbanBoard tasks={tasks} updateStatus={updateTaskStatus} toggleFocus={toggleFocus} focusCount={focusCount} deleteTask={deleteTask} />
        
        <aside>
          <CalendarView tasks={tasks} />
        </aside>
      </div>
    </div>
  );
}
