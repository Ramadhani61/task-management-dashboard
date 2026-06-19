import { TaskStatus, TaskPriority } from "@/type/task";

export function StatusBadge({ status }: { status: TaskStatus }) {
  const styles: Record<TaskStatus, string> = {
    Pending: "bg-amber-100 text-amber-800 border-amber-200",
    "In Progress": "bg-blue-100 text-blue-800 border-blue-200",
    Completed: "bg-emerald-100 text-emerald-800 border-emerald-200",
    Rejected: "bg-rose-100 text-rose-800 border-rose-200",
  };

  return (
    <span className={`px-2.5 text-xs font-medium rounded border ${styles[status]}`}>
      {status}
    </span>
  );
}

export function PriorityIndicator({ priority }: { priority: TaskPriority }) {
  const styles: Record<TaskPriority, string> = {
    Critical: "text-rose-600 bg-rose-50 border-rose-300 font-bold",
    High: "text-orange-600 bg-orange-50 border-orange-200",
    Medium: "text-amber-600 bg-amber-50 border-amber-200",
    Low: "text-slate-600 bg-slate-50 border-slate-200",
  };

  return (
    <span className={`px-2 text-[11px] uppercase tracking-wider rounded-full border ${styles[priority]}`}>
      {priority}
    </span>
  );
}