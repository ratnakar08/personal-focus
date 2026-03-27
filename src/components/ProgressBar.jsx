export default function ProgressBar({ tasks }) {
  // Count tasks that are done and were historically marked as 'Focus'
  const focusCompleted = tasks.filter(t => t.status === 'done' && t.wasFocus === true).length;
  // Maximum goal is 3 Focus tasks.
  const goal = 3;
  const rawPercentage = Math.round((focusCompleted / goal) * 100);
  const percentage = Math.min(rawPercentage, 100);

  return (
    <div className="progress-container">
      <div className="progress-text">
        <span>Today</span>
        <span>{focusCompleted} / {goal} tasks completed</span>
      </div>
      <div className="progress-bar-track">
        <div className="progress-bar-fill" style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}
