import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Bell, ChevronDown, Settings, LogOut, User } from "lucide-react";
import { Input } from "@/Components/ui/input";
import { Button } from "@/Components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";
import StatusBadge from "./StatusBadge";

const notifications = [
  { id: 1, text: "47 records auto-healed in batch #892", type: "success", time: "2m" },
  { id: 2, text: "Review required: Duplicate detection", type: "warning", time: "8m" },
  { id: 3, text: "Enrichment completed for Provider #1023", type: "ai", time: "15m" },
];

export default function TopBar() {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
      {/* Search */}
      <div className="relative w-96">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <Input
          placeholder="Search records, providers, batches..."
          className="pl-10 bg-slate-50 border-slate-200 focus:bg-white"
        />
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="relative"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Bell className="h-5 w-5 text-slate-600" />
            <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-violet-500 text-[10px] font-medium text-white">
              3
            </span>
          </Button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute right-0 top-12 w-80 rounded-xl border border-slate-200 bg-white p-2 shadow-lg z-50"
              >
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="text-sm font-semibold text-slate-700">Notifications</span>
                  <Button variant="ghost" size="sm" className="text-xs text-violet-600">
                    Mark all read
                  </Button>
                </div>
                <div className="space-y-1">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className="flex items-start gap-3 rounded-lg p-3 hover:bg-slate-50 cursor-pointer"
                    >
                      <StatusBadge status={notif.type} pulse />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-600">{notif.text}</p>
                        <p className="text-xs text-slate-400 mt-1">{notif.time} ago</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-3 px-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-violet-500 text-white font-medium text-sm">
                DA
              </div>
              <div className="text-left hidden md:block">
                <p className="text-sm font-medium text-slate-700">Dr. Admin</p>
                <p className="text-xs text-slate-500">Data Administrator</p>
              </div>
              <ChevronDown className="h-4 w-4 text-slate-400" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">
              <LogOut className="mr-2 h-4 w-4" />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}