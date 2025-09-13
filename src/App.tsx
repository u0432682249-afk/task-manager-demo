import { useTasks } from './hooks/useTasks'
import { TaskCard } from './components/TaskCard'
import { TaskForm } from './components/TaskForm'
import './App.css'

function App() {
  const { tasks, createTask, toggleTask, deleteTask } = useTasks();

  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager Demo</h1>
        <div className="task-stats">
          <span>{completedTasks} of {totalTasks} completed</span>
        </div>
      </header>

      <main className="app-main">
        <section className="task-form-section">
          <h2>Add New Task</h2>
          <TaskForm onSubmit={createTask} />
        </section>

        <section className="task-list-section">
          <h2>Your Tasks</h2>
          {tasks.length === 0 ? (
            <div className="empty-state">
              <p>No tasks yet. Create your first task above!</p>
            </div>
          ) : (
            <div className="task-list">
              {tasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App