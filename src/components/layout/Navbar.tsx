"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  CheckSquare,
  BarChart3,
  LogOut,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const { data: session } = useSession();
  const role = (session?.user as any)?.role;

  const getDashboardLink = () => {
    if (role === "ADMIN") return "/dashboard/admin";
    if (role === "STAF_UNIT") return "/dashboard/staf";
    if (role === "TEKNISI") return "/dashboard/teknisi";
    return "/";
  };

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href={getDashboardLink()} className="font-bold text-xl text-sky-600 tracking-tight">
            SIPEKAL-ALL<span className="text-slate-800">.</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <NavLink href={getDashboardLink()} icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard" />
            <NavLink href="/tickets" icon={<FileText className="w-4 h-4" />} label="Riwayat" />

            {role === "STAF_UNIT" && (
              <NavLink href="/tickets/new" icon={<PlusCircle className="w-4 h-4" />} label="Buat Laporan" />
            )}

            {role === "ADMIN" && (
              <>
                <NavLink href="/tickets/verify" icon={<CheckSquare className="w-4 h-4" />} label="Verifikasi" />
                <NavLink href="/analytics" icon={<BarChart3 className="w-4 h-4" />} label="Monitoring" />
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/settings">
            <Button variant="ghost" size="icon" className="text-slate-500">
              <Settings className="w-5 h-5" />
            </Button>
          </Link>
          <div className="h-8 w-px bg-slate-200 mx-1" />
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-slate-900 leading-none">{(session?.user as any)?.name || "Guest"}</p>
              <p className="text-[10px] text-slate-500 uppercase mt-1">{role?.replace("_", " ") || "User"}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-rose-500 hover:text-rose-600 hover:bg-rose-50"
              onClick={() => signOut({ callbackUrl: "/login" })}
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-600 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors"
    >
      {icon}
      {label}
    </Link>
  );
}
