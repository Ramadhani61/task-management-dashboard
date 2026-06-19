import { Task } from "@/type/task";
import Link from "next/link";
import { StatusBadge, PriorityIndicator } from "./TaskBadge";
import { UserPen,CalendarDays  } from 'lucide-react';

interface TaskCardProps {
  task: Task;
}

export default function TaskCard({ task }: TaskCardProps) {
  return (
    <div className="bg-[#1c2029] rounded-xl border border-gray-700 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono text-gray-400">{task.id}</span>
          <div className="flex gap-1.5">
            <PriorityIndicator priority={task.priority} />
            <StatusBadge status={task.status} />
          </div>
        </div>
        <h3 className="font-semibold text-gray-100 text-lg line-clamp-1 mb-1">
          {task.title}
        </h3>
        <p className="text-sm text-gray-400 line-clamp-2 mb-4">
          {task.description}
        </p>
      </div>

      <div className="pt-4 border-t border-gray-700 flex items-center justify-between text-xs text-gray-500">
        <div className="text-left flex items-end gap-2">
          <p className="text-[11px] text-gray-400"> <UserPen color="#5c73e6" size={20} /></p>
          <p className="font-medium text-gray-100">{task.assignee}</p>
        </div>
        <div className="text-right flex items-end gap-2">
          <p className="text-[11px] text-gray-400"> <CalendarDays color="#5c73e6" size={20} /></p>
          <p className="font-medium text-gray-100">{task.dueDate}</p>
        </div>
      </div>
      <Link
        href={`/tasks/${task.id}`}
        className="mt-4 text-center block w-full bg-[#00bcff] hover:bg-slate-100 text-slate-700 font-medium py-2 rounded-lg text-sm transition-colors border border-slate-500"
      >
        Lihat Detail
      </Link>
    </div>
  );
}
