import { Task } from "@/type/task";
import { ClipboardList,Timer,Loader,CheckCircle,XCircle } from 'lucide-react';

interface TaskSummaryProps {
  tasks: Task[];
}

export default function TaskSummary({ tasks }: TaskSummaryProps) {
  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === "Pending").length;
  const inProgress = tasks.filter((t) => t.status === "In Progress").length;
  const completed = tasks.filter((t) => t.status === "Completed").length;
  const rejected = tasks.filter((t) => t.status === "Rejected").length;

  const stats = [
    {
      label: "Total Tasks",
      count: total,
      icon: <ClipboardList size={24} color="#5c73e6" />,
      color: "border-slate-500 bg-[#1c2029] text-white",
    },
    {
      label: "Pending",
      count: pending,
      icon: <Timer size={24} color="#F59E0B" />,
      color: "border-amber-500 bg-[#1c2029] text-white",
    },
    {
      label: "In Progress",
      count: inProgress,
      icon: <Loader size={24} color="#8B5CF6" />,
      color: "border-blue-500 bg-[#1c2029] text-white",
    },
    {
      label: "Completed",
      count: completed,
      icon: <CheckCircle size={24} color="#22C55E" />,
      color: "border-emerald-500 bg-[#1c2029] text-white",
    },
    {
      label: "Rejected",
      count: rejected,
      icon: <XCircle size={24} color="#EF4444" />,
      color: "border-rose-500 bg-[#1c2029] text-white",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className={`p-4 rounded-xl border-l-6 shadow-sm bg-[#1c2029] ${stat.color}`}
        >
          <div className="flex flex-row items-center gap-2">
            <div>
              <p className="text-xs font-medium text-gray-300 uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-bold mt-1">{stat.count}</p>
            </div>
            <p className="text-2xl font-bold mt-1 ml-auto"> {stat.icon}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
