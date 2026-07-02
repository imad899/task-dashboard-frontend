import { useState } from "react";
import { toast } from "react-toastify";
import * as api from "../api/taskApi";

const SubtaskList = ({ taskId, subtasks = [], onTaskUpdate }) => {
  const [showInput, setShowInput] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [adding, setAdding] = useState(false);

  const handleAddSubtask = async () => {
    if (!newTitle.trim()) {
      toast.warning("Subtask title cannot be empty");
      return;
    }

    setAdding(true);
    try {
      const updated = await api.addSubtask(taskId, newTitle.trim());
      onTaskUpdate(updated);
      setNewTitle("");
      setShowInput(false);
      toast.success("Subtask added!", { autoClose: 2000 });
    } catch (err) {
      toast.error("Failed to add subtask");
    } finally {
      setAdding(false);
    }
  };

  const handleToggle = async (subtaskId) => {
    try {
      const updated = await api.toggleSubtask(taskId, subtaskId);
      onTaskUpdate(updated);
    } catch (err) {
      toast.error("Failed to update subtask");
    }
  };

  const handleDelete = async (subtaskId) => {
    try {
      const updated = await api.deleteSubtask(taskId, subtaskId);
      onTaskUpdate(updated);
      toast.success("Subtask deleted", { autoClose: 2000 });
    } catch (err) {
      toast.error("Failed to delete subtask");
    }
  };

  const completed = subtasks.filter((s) => s.completed).length;
  const total = subtasks.length;

  return (
    <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
      {total > 0 && (
        <div className="mb-2 text-xs text-slate-500 dark:text-slate-400">
          Progress: {completed}/{total} completed
        </div>
      )}

  <div className="space-y-1.5">
    {subtasks.map((sub) => (
      <div key={sub.id} className="flex items-center gap-2 text-xs">
        <input
          type="checkbox"
          checked={sub.completed}
          onChange={() => handleToggle(sub.id)}
          className="w-4 h-4 rounded accent-indigo-500"
        />
        <span className={`flex-1 ${sub.completed ? "line-through text-slate-400 dark:text-slate-500" : "text-slate-700 dark:text-slate-200"}`}>
          {sub.title}
        </span>
        <button
          onClick={() => handleDelete(sub.id)}
          className="text-slate-300 dark:text-slate-600 hover:text-red-500 dark:hover:text-red-400 text-sm"
        >
          ×
        </button>
      </div>
    ))}
  </div>

      {showInput ? (
        <div className="mt-2 flex gap-1">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="New subtask..."
            autoFocus
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddSubtask();
              if (e.key === "Escape") setShowInput(false);
            }}
            className="flex-1 px-2 py-1 text-xs rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-400"
          />
          <button
            onClick={handleAddSubtask}
            disabled={adding}
            className="px-2 py-1 text-xs bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
          >
            {adding ? "..." : "Add"}
          </button>
        </div>
      ) : (
        <button
          onClick={() => setShowInput(true)}
          className="mt-2 text-xs text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          + Add subtask
        </button>
      )}
    </div>
  );
};

export default SubtaskList;
