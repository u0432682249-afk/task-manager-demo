import type { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskCard = ({ task, onToggle, onDelete }: TaskCardProps) => {
  const priorityColors = {
    low: '#22c55e',
    medium: '#f59e0b',
    high: '#ef4444'
  };

  return (
    <div className={`task-card ${task.completed ? 'completed' : ''}`}>
      <div className="task-header">
        <div className="task-title-section">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="task-checkbox"
          />
          <h3 className={task.completed ? 'line-through' : ''}>{task.title}</h3>
        </div>
        <div className="task-actions">
          <span 
            className="priority-badge"
            style={{ backgroundColor: priorityColors[task.priority] }}
          >
            {task.priority.toUpperCase()}
          </span>
          <button 
            onClick={() => onDelete(task.id)}
            className="delete-btn"
            aria-label="Delete task"
          >
            🗑️
          </button>
        </div>
      </div>
      
      {task.description && (
        <p className={`task-description ${task.completed ? 'completed-text' : ''}`}>
          {task.description}
        </p>
      )}
      
      <div className="task-footer">
        <small className="task-date">
          Created: {task.createdAt.toLocaleDateString()}
        </small>
      </div>
    </div>
  );
};