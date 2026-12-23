import type { ReactNode } from "react";

import Sidebar from "./sidebar";
import Topbar from "./top-bar";

interface DashboardShellProps {
  children: ReactNode;
  user: {
    name: string;
    email: string;
  };
}

export default function DashboardShell({
  children,
  user,
}: DashboardShellProps) {
  return (
    <div className="min-h-screen bg-[#faf8f7] lg:flex">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar user={user} />

        <main className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}