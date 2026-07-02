import { useState, useEffect, useCallback } from "react";
import { ToastContainer, toast } from "react-toastify";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import ThemeToggle from "./components/ThemeToggle";
import ThemeContext from "./context/ThemeContext";
import * as api from "./api/taskApi";

const filterOptions = ["all", "high", "medium", "low"];

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [isDark, setIsDark] = useState(false);

  // Detect system preference on mount
  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const saved = localStorage.getItem("theme");
    const shouldBeDark = saved ? saved === "dark" : prefersDark;
    setIsDark(shouldBeDark);
    applyTheme(shouldBeDark);
  }, []);

  const applyTheme = (isDarkMode) => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    applyTheme(newIsDark);
    localStorage.setItem("theme", newIsDark ? "dark" : "light");
    toast.info(`Switched to ${newIsDark ? "dark" : "light"} mode`, { autoClose: 2000 });
  };

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.fetchTasks(priorityFilter);
      setTasks(data);
    } catch (err) {
      setError("Couldn't load tasks. The server may be waking up — give it a moment and hit Retry.");
      toast.error("Failed to load tasks", { autoClose: 4000 });
    } finally {
      setLoading(false);
    }
  }, [priorityFilter]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleAdd = async (task) => {
    try {
      const newTask = await api.createTask(task);
      if (priorityFilter === "all" || newTask.priority === priorityFilter) {
        setTasks((prev) => [...prev, newTask]);
      } else {
        loadTasks();
      }
      toast.success(`Task "${newTask.title}" created!`, { autoClose: 3000 });
    } catch (err) {
      toast.error("Failed to create task", { autoClose: 4000 });
    }
  };

  const handleUpdate = async (id, updates) => {
    try {
      const updated = await api.updateTask(id, updates);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
      toast.success("Task updated!", { autoClose: 2500 });
    } catch (err) {
      toast.error("Failed to update task", { autoClose: 4000 });
    }
  };

  const handleDelete = async (id) => {
    const prev = tasks;
    const deletedTask = tasks.find((t) => t.id === id);
    setTasks((curr) => curr.filter((t) => t.id !== id));
    try {
      await api.deleteTask(id);
      toast.success(`Deleted "${deletedTask.title}"`, { autoClose: 2500 });
    } catch (err) {
      setError("Failed to delete task.");
      setTasks(prev);
      toast.error("Failed to delete task", { autoClose: 4000 });
    }
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <div className="min-h-screen bg-slate-100 dark:bg-slate-900 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <header className="mb-8 flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Task Dashboard</h1>
              <p className="text-slate-500 dark:text-slate-400 mt-1">
                Organize your work across To Do, In Progress, and Done.
              </p>
            </div>
            <ThemeToggle />
          </header>

          <TaskForm onAdd={handleAdd} />

          <div className="flex items-center gap-2 mb-6">
            <span className="text-sm text-slate-500 dark:text-slate-400">Filter:</span>
            {filterOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setPriorityFilter(opt)}
                className={`px-3 py-1 text-xs rounded-full border capitalize transition-colors ${
                  priorityFilter === opt
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:border-slate-400"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg mb-6 flex justify-between items-center">
              <span className="text-sm">{error}</span>
              <button onClick={loadTasks} className="text-sm font-medium underline hover:no-underline">
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-8 h-8 border-4 border-indigo-200 dark:border-indigo-900 border-t-indigo-600 rounded-full animate-spin" />
              <span className="ml-3 text-slate-500 dark:text-slate-400">Loading tasks...</span>
            </div>
          ) : (
            <TaskList tasks={tasks} onUpdate={handleUpdate} onDelete={handleDelete} />
          )}
        </div>

        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={true}  // Change this from false to true
          newestOnTop={true}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme={isDark ? "dark" : "light"}
        />
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
