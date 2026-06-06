import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Search, LogOut, CheckSquare, Filter, X, ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import toast from "react-hot-toast";
import { fetchTasks, fetchStats, createTask, updateTask, deleteTask, toggleTask } from "../api/tasks";
import { useAuth } from "../context/AuthContext";
import TaskCard from "../components/TaskCard";
import TaskModal from "../components/TaskModal";
import StatsGrid from "../components/StatsGrid";

const LIMIT = 8;

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: LIMIT };
      if (search) params.search = search;
      if (status) params.status = status;
      if (priority) params.priority = priority;
      const { data } = await fetchTasks(params);
      setTasks(data.tasks);
      setPagination(data.pagination);
    } catch {
      toast.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, [page, search, status, priority]);

  const loadStats = useCallback(async () => {
    try {
      const { data } = await fetchStats();
      setStats(data.stats);
    } catch {}
  }, []);

  useEffect(() => { loadTasks(); }, [loadTasks]);
  useEffect(() => { loadStats(); }, [loadStats]);

  useEffect(() => {
    const timer = setTimeout(() => { setSearch(searchInput); setPage(1); }, 400);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const handleCreate = async (form) => {
    setModalLoading(true);
    try {
      await createTask(form);
      toast.success("Task created!");
      setModalOpen(false);
      loadTasks();
      loadStats();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create task");
    } finally {
      setModalLoading(false);
    }
  };

  const handleUpdate = async (form) => {
    setModalLoading(true);
    try {
      await updateTask(editTask._id, form);
      toast.success("Task updated!");
      setEditTask(null);
      loadTasks();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update task");
    } finally {
      setModalLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      toast.success("Task deleted");
      loadTasks();
      loadStats();
    } catch {
      toast.error("Failed to delete task");
    }
  };

  const handleToggle = async (id) => {
    try {
      const { data } = await toggleTask(id);
      setTasks((prev) => prev.map((t) => (t._id === id ? data.task : t)));
      loadStats();
    } catch {
      toast.error("Failed to update task");
    }
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged out");
    navigate("/login");
  };

  const clearFilters = () => { setStatus(""); setPriority(""); setSearchInput(""); setPage(1); };
  const hasFilters = status || priority || searchInput;

  const filterBtn = (val, current, setter, label, activeColor) => (
    <button
      onClick={() => { setter(current === val ? "" : val); setPage(1); }}
      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all whitespace-nowrap ${current === val ? activeColor : "bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-600"}`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-950">
      <header className="sticky top-0 z-40 bg-gray-950/90 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-teal-500/15 rounded-lg border border-teal-500/30 flex items-center justify-center">
              <CheckSquare size={17} className="text-teal-400" />
            </div>
            <span className="font-bold text-white text-lg">TaskFlow</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-sm">
              <div className="w-8 h-8 rounded-full bg-teal-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400 font-bold text-xs">
                {user?.name?.[0]?.toUpperCase()}
              </div>
              <span className="text-gray-300 font-medium">{user?.name}</span>
            </div>
            <button onClick={handleLogout} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 transition-all text-sm font-medium">
              <LogOut size={15} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6 space-y-6">
        <div className="animate-slide-up">
          <h2 className="text-2xl font-bold text-white">
            Good {new Date().getHours() < 12 ? "morning" : new Date().getHours() < 17 ? "afternoon" : "evening"},{" "}
            <span className="text-teal-400">{user?.name?.split(" ")[0]}</span> 👋
          </h2>
          <p className="text-gray-500 text-sm mt-1">Here's your task overview</p>
        </div>

        <StatsGrid stats={stats} />

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 space-y-3 animate-slide-up">
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search tasks..."
                className="w-full pl-9 pr-4 py-2.5 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 text-sm outline-none focus:border-teal-500 transition-colors"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`px-3 py-2.5 rounded-xl border text-sm font-medium flex items-center gap-1.5 transition-all ${showFilters || hasFilters ? "bg-teal-500/15 border-teal-500/30 text-teal-400" : "bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600"}`}
            >
              <SlidersHorizontal size={15} />
              <span className="hidden sm:inline">Filter</span>
            </button>
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-teal-500 hover:bg-teal-400 rounded-xl text-gray-950 font-bold text-sm transition-colors"
            >
              <Plus size={16} />
              <span>Add Task</span>
            </button>
          </div>

          {showFilters && (
            <div className="flex items-center gap-2 flex-wrap pt-1 border-t border-gray-800">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs text-gray-500 flex items-center gap-1"><Filter size={11} />Status:</span>
                {filterBtn("pending", status, setStatus, "Pending", "bg-amber-500/20 text-amber-400 border-amber-500/30")}
                {filterBtn("completed", status, setStatus, "Completed", "bg-teal-500/20 text-teal-400 border-teal-500/30")}
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-xs text-gray-500">Priority:</span>
                {filterBtn("high", priority, setPriority, "High", "bg-rose-500/20 text-rose-400 border-rose-500/30")}
                {filterBtn("medium", priority, setPriority, "Medium", "bg-amber-500/20 text-amber-400 border-amber-500/30")}
                {filterBtn("low", priority, setPriority, "Low", "bg-emerald-500/20 text-emerald-400 border-emerald-500/30")}
              </div>
              {hasFilters && (
                <button onClick={clearFilters} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-gray-400 hover:text-white border border-gray-700 hover:border-gray-600 transition-colors ml-auto">
                  <X size={11} />Clear
                </button>
              )}
            </div>
          )}
        </div>

        <div className="space-y-3">
          {loading ? (
            <div className="flex justify-center py-16">
              <div className="w-10 h-10 rounded-full border-4 border-teal-500 border-t-transparent animate-spin" />
            </div>
          ) : tasks.length === 0 ? (
            <div className="text-center py-20 animate-fade-in">
              <div className="w-16 h-16 bg-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <CheckSquare size={28} className="text-gray-600" />
              </div>
              <h3 className="text-gray-400 font-semibold text-lg mb-2">
                {hasFilters ? "No tasks match your filters" : "No tasks yet"}
              </h3>
              <p className="text-gray-600 text-sm mb-6">
                {hasFilters ? "Try adjusting your search or filters" : "Create your first task to get started"}
              </p>
              {!hasFilters && (
                <button onClick={() => setModalOpen(true)} className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-500 hover:bg-teal-400 rounded-xl text-gray-950 font-bold text-sm transition-colors">
                  <Plus size={16} />Add your first task
                </button>
              )}
            </div>
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onToggle={handleToggle}
                onEdit={(t) => setEditTask(t)}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>

        {pagination.pages > 1 && (
          <div className="flex items-center justify-between pt-2">
            <p className="text-xs text-gray-500">
              Showing {(pagination.page - 1) * LIMIT + 1}–{Math.min(pagination.page * LIMIT, pagination.total)} of {pagination.total}
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 rounded-lg border border-gray-700 text-gray-400 hover:text-white hover:border-gray-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-sm text-gray-400 px-2">
                {page} / {pagination.pages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(pagination.pages, p + 1))}
                disabled={page === pagination.pages}
                className="p-2 rounded-lg border border-gray-700 text-gray-400 hover:text-white hover:border-gray-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </main>

      <TaskModal isOpen={modalOpen} onClose={() => setModalOpen(false)} onSubmit={handleCreate} loading={modalLoading} />
      <TaskModal isOpen={!!editTask} onClose={() => setEditTask(null)} onSubmit={handleUpdate} initialData={editTask} loading={modalLoading} />
    </div>
  );
};

export default Dashboard;
