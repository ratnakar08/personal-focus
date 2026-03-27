import { useState } from 'react';

export default function CalendarView({ tasks }) {
  const [openDate, setOpenDate] = useState(null);
  
  const tasksWithDeadlines = tasks.filter(t => t.deadline && t.status !== 'done');
  
  const groupedTasks = tasksWithDeadlines.reduce((acc, task) => {
    const date = task.deadline;
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(task);
    return acc;
  }, {});

  const sortedDates = Object.keys(groupedTasks).sort((a, b) => new Date(a) - new Date(b));

  const toggleDate = (date) => {
    setOpenDate(openDate === date ? null : date);
  };

  return (
    <div className="calendar-view">
      <h3>📅 Upcoming Deadlines</h3>
      {sortedDates.length === 0 ? (
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No pending deadlines.</p>
      ) : (
        <div className="calendar-list">
          {sortedDates.map(date => {
            const dateObj = new Date(date);
            // Handle cross-browser timezone shifts gently
            const dateStr = new Date(dateObj.getTime() + Math.abs(dateObj.getTimezoneOffset() * 60000)).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
            const isOpen = openDate === date;

            return (
              <div key={date}>
                <div className="calendar-item" onClick={() => toggleDate(date)}>
                  <span className="calendar-date">{dateStr}</span>
                  <span className="calendar-badge">{groupedTasks[date].length}</span>
                </div>
                {isOpen && (
                  <div className="calendar-tasks">
                     <ul>
                       {groupedTasks[date].map(t => (
                         <li key={t.id}>
                           <span style={{ marginRight: '0.5rem' }}>•</span>
                           {t.title}
                           {t.priority === 'high' && <span style={{ color: 'var(--priority-high-text)', marginLeft: '0.5rem' }}>🡡</span>}
                         </li>
                       ))}
                     </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
