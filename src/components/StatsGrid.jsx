import { CheckCircle2, Clock, ListTodo, Zap } from "lucide-react";

const StatCard = ({ icon: Icon, label, value, color, bg }) => (
  <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${bg}`}>
      <Icon size={22} className={color} />
    </div>
    <div>
      <p className="text-2xl font-bold text-white">{value ?? "—"}</p>
      <p className="text-xs text-gray-500 mt-0.5">{label}</p>
    </div>
  </div>
);

const StatsGrid = ({ stats }) => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
    <StatCard icon={ListTodo} label="Total Tasks" value={stats?.total} color="text-blue-400" bg="bg-blue-500/10" />
    <StatCard icon={CheckCircle2} label="Completed" value={stats?.completed} color="text-teal-400" bg="bg-teal-500/10" />
    <StatCard icon={Clock} label="Pending" value={stats?.pending} color="text-amber-400" bg="bg-amber-500/10" />
    <StatCard icon={Zap} label="High Priority" value={stats?.high} color="text-rose-400" bg="bg-rose-500/10" />
  </div>
);

export default StatsGrid;
