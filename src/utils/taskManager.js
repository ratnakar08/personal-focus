export const generateId = () => {
  return Math.random().toString(36).substring(2, 9);
};

export const createRecurringTask = (task) => {
  const newDeadline = new Date(task.deadline || new Date());
  
  if (task.recurrence === 'daily') {
    newDeadline.setDate(newDeadline.getDate() + 1);
  } else if (task.recurrence === 'weekly') {
    newDeadline.setDate(newDeadline.getDate() + 7);
  } else {
    return null;
  }

  return {
    ...task,
    id: generateId(),
    status: 'todo',
    isFocus: false, // Don't auto-focus recurring copies
    deadline: newDeadline.toISOString().split('T')[0],
    createdAt: new Date().toISOString()
  };
};

export const isOverdue = (deadline) => {
  if (!deadline) return false;
  const today = new Date();
  today.setHours(0, 0, 0, 0); 
  
  const [year, month, day] = deadline.split('-');
  const localizedDeadline = new Date(year, month - 1, day);
  
  return localizedDeadline < today;
};

export const sortTasks = (tasks) => {
  const priorityScore = { high: 3, medium: 2, low: 1 };
  
  return [...tasks].sort((a, b) => {
    // 1. Overdue Tasks First
    const overdueA = isOverdue(a.deadline) ? 1 : 0;
    const overdueB = isOverdue(b.deadline) ? 1 : 0;
    if (overdueA !== overdueB) {
      return overdueB - overdueA;
    }
    
    // 2. High Priority Next
    const scoreA = priorityScore[a.priority] || 0;
    const scoreB = priorityScore[b.priority] || 0;
    if (scoreA !== scoreB) {
      return scoreB - scoreA;
    }
    
    // 3. Earliest Deadline
    if (a.deadline && b.deadline) {
      return new Date(a.deadline) - new Date(b.deadline);
    }
    if (a.deadline && !b.deadline) return -1;
    if (!a.deadline && b.deadline) return 1;

    // 4. Fallback: createdAt (newest first)
    if (a.createdAt && b.createdAt) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    
    return 0;
  });
};
