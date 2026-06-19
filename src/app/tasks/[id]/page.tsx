"use client";

import { useParams } from "next/navigation";
import { tasks } from "@/data/dummysData";
import Link from "next/link";
import { StatusBadge, PriorityIndicator } from "@/components/TaskBadge";
import { UserPen, CalendarDays, Clock } from "lucide-react";

export default function TaskDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return (
      <div className="max-w-md mx-auto mt-12 bg-[#1c2029] rounded-xl border border-gray-200 p-8 shadow-sm text-center text-slate-900">
        <div className="text-red-500 text-4xl mb-3">⚠️</div>
        <h2 className="text-xl font-bold mb-2">Task tidak ditemukan</h2>
        <p className="text-sm text-gray-500 mb-6">
          ID tugas &quot;{id}&quot; tidak valid atau telah dihapus.
        </p>
        <Link
          href="/tasks"
          className="text-sm bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Kembali ke Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto bg-[#1c2029] rounded-xl border border-gray-700 shadow-sm overflow-hidden text-slate-900">
      <div className="p-6 border-b border-gray-700 bg-[#1c2029] flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <span className="text-xs font-mono text-gray-400 block mb-1">
            {task.id}
          </span>
          <h1 className="text-2xl font-bold text-white">{task.title}</h1>
        </div>
        <div className="flex gap-2 self-start sm:self-center">
          <PriorityIndicator priority={task.priority} />
          <StatusBadge status={task.status} />
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <h3 className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
            Deskripsi Pekerjaan
          </h3>
          <p className="text-white text-sm leading-relaxed whitespace-pre-wrap">
            {task.description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-gray-700 text-sm">
          <div className="flex items-center gap-2">
            <p className="text-xs text-gray-400 mb-1">
              <UserPen color="#5c73e6" size={20} />
            </p>
            <div className="flex flex-col">
              <p className="text-xs text-gray-400">Assigneed</p>
              <p className="font-semibold text-gray-100">{task.assignee}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-xs text-gray-400 mb-1">
              <CalendarDays color="#5c73e6" size={20} />
            </p>
            <div className="flex flex-col">
              <p className="text-xs text-gray-400">Created At</p>
              <p className="font-medium text-gray-100">{task.createdAt}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-xs text-gray-400 mb-1">
              <Clock color="#5c73e6" size={20} />
            </p>
            <div className="flex flex-col">
              <p className="text-xs text-gray-400">Due Date</p>
              <p className="font-medium text-gray-100">{task.dueDate}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 bg-[#1c2029] border-t border-gray-700 flex justify-end">
        <Link
          href="/tasks"
          className="text-sm text-white hover:text-slate-500 font-medium px-4 py-2 rounded-lg transition-colors"
        >
          ← Kembali ke Daftar Task
        </Link>
      </div>
    </div>
  );
}
