import { useState } from "react";
import { CheckCircle2, Circle, Pencil, Trash2, Clock, ChevronDown, ChevronUp } from "lucide-react";

const priorityConfig = {
  high: { label: "High", className: "bg-rose-500/15 text-rose-400 border-rose-500/25" },
  medium: { label: "Medium", className: "bg-amber-500/15 text-amber-400 border-amber-500/25" },
  low: { label: "Low", className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25" },
};

const TaskCard = ({ task, onToggle, onEdit, onDelete }) => {
  const [expanded, setExpanded] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    await onDelete(task._id);
    setDeleting(false);
  };

  const isCompleted = task.status === "completed";
  const pc = priorityConfig[task.priority] || priorityConfig.medium;
  const date = new Date(task.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div className={`group relative bg-gray-900 border rounded-xl p-4 transition-all duration-200 hover:border-gray-600 animate-fade-in ${isCompleted ? "border-gray-800 opacity-75" : "border-gray-800"}`}>
      <div className="flex items-start gap-3">
        <button onClick={() => onToggle(task._id)} className="mt-0.5 flex-shrink-0 text-gray-500 hover:text-teal-400 transition-colors">
          {isCompleted ? <CheckCircle2 size={22} className="text-teal-500" /> : <Circle size={22} />}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className={`font-semibold text-base leading-tight ${isCompleted ? "line-through text-gray-500" : "text-white"}`}>
              {task.title}
            </h3>
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
              <button onClick={() => onEdit(task)} className="p-1.5 rounded-lg text-gray-500 hover:text-teal-400 hover:bg-gray-800 transition-colors">
                <Pencil size={14} />
              </button>
              <button onClick={handleDelete} disabled={deleting} className="p-1.5 rounded-lg text-gray-500 hover:text-rose-400 hover:bg-gray-800 transition-colors disabled:opacity-50">
                <Trash2 size={14} />
              </button>
            </div>
          </div>

          {task.description && (
            <div>
              <p className={`text-sm text-gray-400 mt-1 leading-relaxed ${!expanded ? "line-clamp-2" : ""}`}>
                {task.description}
              </p>
              {task.description.length > 80 && (
                <button onClick={() => setExpanded(!expanded)} className="flex items-center gap-0.5 text-xs text-teal-500 hover:text-teal-400 mt-1 transition-colors">
                  {expanded ? <><ChevronUp size={12} />Less</> : <><ChevronDown size={12} />More</>}
                </button>
              )}
            </div>
          )}

          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${pc.className}`}>
              {pc.label}
            </span>
            <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${isCompleted ? "bg-teal-500/15 text-teal-400 border-teal-500/25" : "bg-gray-800 text-gray-400 border-gray-700"}`}>
              {isCompleted ? "Completed" : "Pending"}
            </span>
            <span className="flex items-center gap-1 text-xs text-gray-600 ml-auto">
              <Clock size={10} />
              {date}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
