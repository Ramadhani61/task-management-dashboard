// src/app/tasks/page.tsx
"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { tasks as initialTasks } from "@/data/dummysData";
import TaskSummary from "@/components/Summary";
import TaskControls from "@/components/Filter";
import TaskCard from "@/components/Card";
import { filterAndSortTasks } from "@/utils/taskUtils";
import { useDebounce } from "@/hooks/useDebounce";
import Link from "next/link";
import { Search } from "lucide-react";

export default function TasksPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const initialSearch = searchParams?.get("search") || "";
  const initialStatus = searchParams?.get("status") || "All";
  const initialSortBy = searchParams?.get("sortBy") || "dueDateAsc";

  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState(initialStatus);
  const [sortBy, setSortBy] = useState(initialSortBy);

  // Tambahan state khusus untuk menangani transisi loading select dropdown (status & sortBy)
  const [isFilterLoading, setIsFilterLoading] = useState(false);

  const debouncedSearch = useDebounce(search, 300);

  // --- HAPUS EFFECT YANG ERROR SEBELUMNYA DAN GANTI DENGAN LOGIKA INI ---

  // 1. Loading otomatis AKTIF jika teks yang diketik berbeda dengan hasil debounce ATAU dropdown sedang berubah
  const isLoading = search !== debouncedSearch || isFilterLoading;

  // 2. Gunakan fungsi pembungkus (wrapper) untuk handle perubahan filter dropdown
  const handleStatusChange = (val: string) => {
    setIsFilterLoading(true);
    setStatus(val);
  };

  const handleSortByChange = (val: string) => {
    setIsFilterLoading(true);
    setSortBy(val);
  };

  // 3. Efek untuk sinkronisasi State ke URL Parameter
  useEffect(() => {
    const params = new URLSearchParams();

    if (debouncedSearch) params.set("search", debouncedSearch);
    if (status !== "All") params.set("status", status);
    if (sortBy !== "dueDateAsc") params.set("sortBy", sortBy);

    const query = params.toString();
    const url = query ? `${pathname}?${query}` : pathname;

    if (pathname) {
      router.push(url);
    }

    // Matikan loading filter setelah URL berhasil sinkron
    const timer = setTimeout(() => {
      setIsFilterLoading(false);
    }, 150);

    return () => clearTimeout(timer);
  }, [debouncedSearch, status, sortBy, pathname, router]);

  const processedTasks = useMemo(() => {
    return filterAndSortTasks(initialTasks, debouncedSearch, status, sortBy);
  }, [debouncedSearch, status, sortBy]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Dashboard Tugas
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Kelola dan pantau seluruh alur kerja tim Anda di sini.
          </p>
        </div>
        <Link
          href="/tasks/new"
          className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-sm"
        >
          + Buat Task Baru
        </Link>
      </div>

      <TaskSummary tasks={initialTasks} />

      {/* Oper fungsi pembungkus baru ke komponen kontrol */}
      <TaskControls
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={handleStatusChange}
        sortBy={sortBy}
        onSortByChange={handleSortByChange}
      />

      {/* Kondisi Loading State / Konten Utama */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
          {[...Array(3)].map((_, index) => (
            <div
              key={index}
              className="bg-[#1c2029] rounded-xl border border-gray-700 p-5 h-[230px] flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between mb-3">
                  <div className="h-4 bg-gray-700 rounded w-16" />
                  <div className="h-4 bg-gray-700 rounded w-24" />
                </div>
                <div className="h-6 bg-gray-700 rounded w-3/4 mb-2" />
                <div className="h-4 bg-gray-700 rounded w-full mb-1" />
                <div className="h-4 bg-gray-700 rounded w-5/6" />
              </div>
              <div className="h-8 bg-gray-700 rounded w-full mt-4" />
            </div>
          ))}
        </div>
      ) : processedTasks.length === 0 ? (
        <div className="bg-[#1c2029] rounded-xl border border border-gray-700 p-12 text-center">
          <Search color="#5c73e6" size={48} className="mx-auto mb-4" />
          <p className="text-gray-300 font-medium text-sm">
            Tidak ada task yang sesuai dengan filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {processedTasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}
