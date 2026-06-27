import TaskCard from "./TaskCard";

const columns = [
  { key: "todo", label: "To Do", accent: "bg-slate-400" },
  { key: "in-progress", label: "In Progress", accent: "bg-amber-400" },
  { key: "done", label: "Done", accent: "bg-emerald-400" },
];

const TaskList = ({ tasks, onUpdate, onDelete }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      {columns.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.key);
        return (
          <div key={col.key} className="bg-slate-50 rounded-xl border border-slate-200 p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${col.accent}`} />
                <h2 className="font-semibold text-slate-700">{col.label}</h2>
              </div>
              <span className="text-xs font-medium text-slate-400 bg-white px-2 py-0.5 rounded-full border border-slate-200">
                {colTasks.length}
              </span>
            </div>
            <div className="space-y-3 min-h-[100px] max-h-[65vh] overflow-y-auto column-scroll pr-1">
              {colTasks.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-8">No tasks</p>
              ) : (
                colTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onUpdate={onUpdate}
                    onDelete={onDelete}
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskList;