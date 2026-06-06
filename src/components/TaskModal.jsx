import { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";

const PRIORITIES = ["low", "medium", "high"];

const TaskModal = ({ isOpen, onClose, onSubmit, initialData, loading }) => {
  const [form, setForm] = useState({ title: "", description: "", priority: "medium" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({ title: initialData.title, description: initialData.description || "", priority: initialData.priority || "medium" });
    } else {
      setForm({ title: "", description: "", priority: "medium" });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    else if (form.title.trim().length < 2) errs.title = "Title must be at least 2 characters";
    if (form.description.length > 500) errs.description = "Max 500 characters";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSubmit(form);
  };

  if (!isOpen) return null;

  const priorityColors = { low: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30", medium: "bg-amber-500/20 text-amber-400 border-amber-500/30", high: "bg-rose-500/20 text-rose-400 border-rose-500/30" };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl shadow-2xl animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-800">
          <h2 className="text-xl font-bold text-white">{initialData ? "Edit Task" : "New Task"}</h2>
          <button onClick={onClose} className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Title *</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Task title..."
              className={`w-full px-4 py-3 bg-gray-800 border rounded-xl text-white placeholder-gray-500 outline-none transition-colors focus:border-teal-500 ${errors.title ? "border-rose-500" : "border-gray-700"}`}
            />
            {errors.title && <p className="mt-1 text-xs text-rose-400">{errors.title}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Task description (optional)..."
              rows={3}
              className={`w-full px-4 py-3 bg-gray-800 border rounded-xl text-white placeholder-gray-500 outline-none transition-colors resize-none focus:border-teal-500 ${errors.description ? "border-rose-500" : "border-gray-700"}`}
            />
            <div className="flex justify-between mt-1">
              {errors.description ? <p className="text-xs text-rose-400">{errors.description}</p> : <span />}
              <p className="text-xs text-gray-500">{form.description.length}/500</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Priority</label>
            <div className="flex gap-2">
              {PRIORITIES.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setForm({ ...form, priority: p })}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium border capitalize transition-all ${form.priority === p ? priorityColors[p] : "bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-600"}`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-3 px-4 rounded-xl border border-gray-700 text-gray-300 hover:bg-gray-800 transition-colors font-medium">
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 px-4 rounded-xl bg-teal-500 hover:bg-teal-400 disabled:opacity-50 disabled:cursor-not-allowed text-gray-950 font-bold transition-colors flex items-center justify-center gap-2"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {initialData ? "Update" : "Create"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
