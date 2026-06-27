import { useState } from "react";

const statusStyles = {
  todo: "border-l-slate-400",
  "in-progress": "border-l-amber-400",
  done: "border-l-emerald-400",
};

const TaskCard = ({ task, onUpdate, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [busy, setBusy] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) return;
    setBusy(true);
    try {
      await onUpdate(task.id, { title: title.trim(), description: description.trim() });
      setEditing(false);
    } finally {
      setBusy(false);
    }
  };

  const handleStatusChange = async (e) => {
    setBusy(true);
    try {
      await onUpdate(task.id, { status: e.target.value });
    } finally {
      setBusy(false);
    }
  };

  const handleCancel = () => {
    setTitle(task.title);
    setDescription(task.description);
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-3 space-y-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-2 py-1 text-sm rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          className="w-full px-2 py-1 text-sm rounded border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
        />
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            disabled={busy}
            className="flex-1 px-2 py-1 text-xs bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50"
          >
            {busy ? "Saving..." : "Save"}
          </button>
          <button
            onClick={handleCancel}
            className="flex-1 px-2 py-1 text-xs bg-slate-200 text-slate-700 rounded hover:bg-slate-300"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-white rounded-lg shadow-sm border border-slate-200 border-l-4 ${statusStyles[task.status]} p-3 group`}
    >
      <div className="flex justify-between items-start gap-2">
        <h3
          onClick={() => setEditing(true)}
          className="font-medium text-slate-800 text-sm cursor-pointer hover:text-indigo-600 break-words"
        >
          {task.title}
        </h3>
        <button
          onClick={() => onDelete(task.id)}
          className="text-slate-300 hover:text-red-500 transition-colors text-lg leading-none opacity-0 group-hover:opacity-100"
          title="Delete task"
        >
          ×
        </button>
      </div>
      {task.description && (
        <p className="text-xs text-slate-500 mt-1 break-words">{task.description}</p>
      )}
      <div className="flex justify-between items-center mt-3">
        <select
          value={task.status}
          onChange={handleStatusChange}
          disabled={busy}
          className="text-xs border border-slate-200 rounded px-1 py-0.5 bg-slate-50 text-slate-600 focus:outline-none"
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <span className="text-[10px] text-slate-400">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;