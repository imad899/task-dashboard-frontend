import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { getDueDateInfo } from "../utils/dueDate";
import { priorityStyles } from "../utils/priority";
import SubtaskList from "./SubtaskList";

const statusStyles = {
  todo: "border-l-slate-400 dark:border-l-slate-500",
  "in-progress": "border-l-amber-400 dark:border-l-amber-500",
  done: "border-l-emerald-400 dark:border-l-emerald-500",
};

const dueColorStyles = {
  green: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-700",
  yellow: "bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-700",
  red: "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border-red-200 dark:border-red-700",
};

const TaskCard = ({ task, onUpdate, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [dueDate, setDueDate] = useState(task.dueDate ? new Date(task.dueDate) : null);
  const [priority, setPriority] = useState(task.priority || "medium");
  const [busy, setBusy] = useState(false);

  const taskPriority = task.priority || "medium";
  const dueInfo = getDueDateInfo(task.dueDate);

  const handleSave = async () => {
    if (!title.trim()) return;
    setBusy(true);
    try {
      await onUpdate(task.id, {
        title: title.trim(),
        description: description.trim(),
        priority,
        dueDate: dueDate ? dueDate.toISOString() : null,
      });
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
    setDueDate(task.dueDate ? new Date(task.dueDate) : null);
    setPriority(task.priority || "medium");
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 p-3 space-y-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-2 py-1 text-sm rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          className="w-full px-2 py-1 text-sm rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
        />
        <DatePicker
          selected={dueDate}
          onChange={(date) => setDueDate(date)}
          placeholderText="Due date"
          dateFormat="MMM d, yyyy"
          isClearable
          className="w-full px-2 py-1 text-sm rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="w-full px-2 py-1 text-sm rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="high">High priority</option>
          <option value="medium">Medium priority</option>
          <option value="low">Low priority</option>
        </select>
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
            className="flex-1 px-2 py-1 text-xs bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded hover:bg-slate-300 dark:hover:bg-slate-600"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 border-l-4 ${statusStyles[task.status]} p-3 group`}
    >
      <div className="flex justify-between items-start gap-2">
        <h3
          onClick={() => setEditing(true)}
          className="font-medium text-slate-800 dark:text-slate-100 text-sm cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 break-words"
        >
          {task.title}
        </h3>
        <button
          onClick={() => onDelete(task.id)}
          className="text-slate-300 dark:text-slate-600 hover:text-red-500 dark:hover:text-red-400 transition-colors text-lg leading-none opacity-0 group-hover:opacity-100"
          title="Delete task"
        >
          ×
        </button>
      </div>

      {task.description && (
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 break-words">{task.description}</p>
      )}

      <div className="flex items-center gap-2 mt-2 flex-wrap">
        <span
          className={`text-[11px] px-2 py-0.5 rounded-full border inline-flex items-center gap-1 ${priorityStyles[taskPriority].badge}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${priorityStyles[taskPriority].dot}`} />
          {priorityStyles[taskPriority].label}
        </span>

        {dueInfo && (
          <span
            className={`text-[11px] px-2 py-0.5 rounded border ${dueColorStyles[dueInfo.color]}`}
          >
            Due {dueInfo.label}
          </span>
        )}

        {dueInfo?.isOverdue && (
          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-red-600 text-white uppercase tracking-wide">
            Overdue
          </span>
        )}
      </div>

      <SubtaskList
        taskId={task.id}
        subtasks={task.subtasks || []}
        onTaskUpdate={(updated) => onUpdate(task.id, { subtasks: updated.subtasks })}
      />

      <div className="flex justify-between items-center mt-3">
        <select
          value={task.status}
          onChange={handleStatusChange}
          disabled={busy}
          className="text-xs border border-slate-200 dark:border-slate-600 rounded px-1 py-0.5 bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 focus:outline-none"
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <span className="text-[10px] text-slate-400 dark:text-slate-500">
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default TaskCard;
