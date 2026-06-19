import { TaskStatus } from "@/type/task";

interface TaskControlsProps {
  search: string;
  onSearchChange: (val: string) => void;
  status: string;
  onStatusChange: (val: string) => void;
  sortBy: string;
  onSortByChange: (val: string) => void;
}

export default function TaskControls({
  search,
  onSearchChange,
  status,
  onStatusChange,
  sortBy,
  onSortByChange,
}: TaskControlsProps) {
  const statuses: ("All" | TaskStatus)[] = ["All", "Pending", "In Progress", "Completed", "Rejected"];

  return (
    <div className="bg-[#1c2029] p-4 rounded-xl border border-gray-700 shadow-sm flex flex-col md:flex-row gap-4 mb-6">
      <div className="flex-1">
        <label className="block text-xs font-medium text-gray-400 mb-1">Cari Tugas</label>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari judul atau nama assignee..."
          className="w-full text-sm border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-800 text-white"
        />
      </div>

      <div className="w-full md:w-48">
        <label className="block text-xs font-medium text-gray-400 mb-1">Filter Status</label>
        <select
          value={status}
          onChange={(e) => onStatusChange(e.target.value)}
          className="w-full text-sm border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400 text-white bg-[#1c2029]"
        >
          {statuses.map((st) => (
            <option key={st} value={st}>{st}</option>
          ))}
        </select>
      </div>

      <div className="w-full md:w-48">
        <label className="block text-xs font-medium text-gray-400 mb-1">Urutkan</label>
        <select
          value={sortBy}
          onChange={(e) => onSortByChange(e.target.value)}
          className="w-full text-sm border border-gray-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500 text-white bg-[#1c2029] "
        >
          <option value="dueDate">Due Date Terdekat</option>
          <option value="createdAt">Created Date Terbaru</option>
          <option value="priority">Priority Tertinggi</option>
        </select>
      </div>
    </div>
  );
}