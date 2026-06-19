"use client";

import { useState } from "react";
import TaskForm from "@/components/FormAdd";
import { TaskFormInput } from "@/type/task";
import Link from "next/link";
import { PriorityIndicator } from "@/components/TaskBadge";

export default function NewTaskPage() {
  const [submittedData, setSubmittedData] = useState<TaskFormInput | null>(null);

  const handleFormSubmit = (data: TaskFormInput) => {
    setSubmittedData(data);
  };

  return (
    <div className="max-w-4xl mx-auto text-slate-900">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Tambah Task Baru</h1>
          <p className="text-sm text-gray-400 mt-0.5">Isi detail di bawah untuk membuat tugas penugasan baru.</p>
        </div>
        <Link href="/tasks" className="text-sm text-slate-100 hover:text-slate-300 font-medium">
          Kembali
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Form Container */}
        <TaskForm onSubmitSuccess={handleFormSubmit} />

        {/* Realtime Submission Preview State */}
        <div>
          {submittedData ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 shadow-sm animate-fade-in">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-base mb-4">
                <span>✅</span> Task Berhasil Ditambahkan (Simulasi) 
              </div>
              
              <div className="space-y-4 text-sm text-slate-800">
                <div>
                  <span className="block text-xs font-medium text-emerald-700">Judul Tugas:</span>
                  <p className="font-semibold text-slate-900">{submittedData.title}</p> 
                </div>
                <div>
                  <span className="block text-xs font-medium text-emerald-700">Deskripsi:</span>
                  <p className="text-gray-600">{submittedData.description || "-"}</p> 
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="block text-xs font-medium text-emerald-700">Assignee:</span>
                    <p className="font-medium">{submittedData.assignee}</p> 
                  </div>
                  <div>
                    <span className="block text-xs font-medium text-emerald-700">Prioritas:</span>
                    <div className="mt-0.5">
                      <PriorityIndicator priority={submittedData.priority} /> 
                    </div>
                  </div>
                </div>
                <div>
                  <span className="block text-xs font-medium text-emerald-700">Tenggat Waktu (Due Date):</span>
                  <p className="font-medium">{submittedData.dueDate}</p> 
                </div>
              </div>
            </div>
          ) : (
            <div className="border border-dashed border-gray-300 rounded-xl p-6 text-center text-white text-sm bg-[#1c2029] h-48 flex items-center justify-center">
              Belum ada data yang dikirimkan. Isi form di samping untuk melihat ringkasan input.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}