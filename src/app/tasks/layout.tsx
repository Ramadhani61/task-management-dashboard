// src/app/tasks/layout.tsx
import { Suspense } from "react";

export default function TasksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense 
      fallback={
        <div className="flex items-center justify-center min-h-[400px]">
          <p className="text-sm text-gray-500 animate-pulse">Memuat dashboard...</p>
        </div>
      }
    >
      {children}
    </Suspense>
  );
}