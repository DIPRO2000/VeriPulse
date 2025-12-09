import Sidebar from "@/Components/Sidebar";
import TopBar from "@/Components/TopBar";
import { Outlet } from "react-router-dom";

export default function Layout({ children, currentPageName }) {
  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <Sidebar currentPage={currentPageName} />

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-auto">
          <div className="mx-auto max-w-7xl p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}