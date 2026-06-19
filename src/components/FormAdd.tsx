import { useState } from "react";
import { TaskFormInput, TaskPriority } from "@/type/task";

interface TaskFormProps {
  onSubmitSuccess: (data: TaskFormInput) => void;
}

export default function TaskForm({ onSubmitSuccess }: TaskFormProps) {
  const [formData, setFormData] = useState<TaskFormInput>({
    title: "",
    description: "",
    assignee: "",
    priority: "Medium",
    dueDate: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof TaskFormInput, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof TaskFormInput]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<Record<keyof TaskFormInput, string>> = {};

    if (!formData.title.trim()) newErrors.title = "Judul wajib diisi.";
    if (!formData.assignee.trim()) newErrors.assignee = "Nama assignee wajib diisi.";
    if (!formData.dueDate) newErrors.dueDate = "Tenggat waktu wajib diisi.";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmitSuccess(formData);
  };

  const priorities: TaskPriority[] = ["Low", "Medium", "High", "Critical"];

  return (
    <form onSubmit={handleSubmit} className="bg-[#1c2029] p-6 rounded-xl border border-gray-700 shadow-sm space-y-4 max-w-2xl text-slate-900">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Judul Task *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={` text-white w-full text-sm border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-100 ${errors.title ? 'border-rose-500' : 'border-gray-700'}`}
        />
        {errors.title && <p className="text-xs text-rose-500 mt-1">{errors.title}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Deskripsi</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          className="text-white w-full text-sm border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-100"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Assignee *</label>
          <input
            type="text"
            name="assignee"
            value={formData.assignee}
            onChange={handleChange}
            className={`text-white w-full text-sm border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-100 ${errors.assignee ? 'border-rose-500' : 'border-gray-700'}`}
          />
          {errors.assignee && <p className="text-xs text-rose-500 mt-1">{errors.assignee}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-1">Prioritas</label>
          <select
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            className="text-white w-full text-sm border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-100 bg-[#1c2029] text-white"
          >
            {priorities.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-1">Due Date *</label>
        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          className={`text-white w-full text-sm border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500 ${errors.dueDate ? 'border-rose-500' : 'border-gray-700'}`}
        />
        {errors.dueDate && <p className="text-xs text-rose-500 mt-1">{errors.dueDate}</p>}
      </div>

      <button
        type="submit"
        className="w-full cursor-pointer bg-[#00bcff] hover:bg-[#00a0e0] text-white font-medium py-2.5 rounded-lg text-sm transition-colors shadow-sm"
      >
        Tambah Task
      </button>
    </form>
  );
}