import { useState, useEffect, useCallback } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import * as api from "./api/taskApi";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.fetchTasks();
      setTasks(data);
    } catch (err) {
      setError("Could not load tasks. Make sure the backend is running on port 5000.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleAdd = async (task) => {
    const newTask = await api.createTask(task);
    setTasks((prev) => [...prev, newTask]);
  };

  const handleUpdate = async (id, updates) => {
    const updated = await api.updateTask(id, updates);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const handleDelete = async (id) => {
    const prev = tasks;
    setTasks((curr) => curr.filter((t) => t.id !== id));
    try {
      await api.deleteTask(id);
    } catch (err) {
      setError("Failed to delete task.");
      setTasks(prev);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">Task Dashboard</h1>
          <p className="text-slate-500 mt-1">
            Organize your work across To Do, In Progress, and Done.
          </p>
        </header>

        <TaskForm onAdd={handleAdd} />

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex justify-between items-center">
            <span className="text-sm">{error}</span>
            <button onClick={loadTasks} className="text-sm font-medium underline hover:no-underline">
              Retry
            </button>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
            <span className="ml-3 text-slate-500">Loading tasks...</span>
          </div>
        ) : (
          <TaskList tasks={tasks} onUpdate={handleUpdate} onDelete={handleDelete} />
        )}
      </div>
    </div>
  );
}

export default App;