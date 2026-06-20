"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ClipboardList,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Users,
  Settings,
  ChevronRight,
  TrendingUp,
  MapPin
} from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function AdminDashboard() {
  const { data: session } = useSession();

  const stats = [
    { label: "Tiket Baru", value: 7, icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-50" },
    { label: "Sedang Diproses", value: 5, icon: Settings, color: "text-sky-500", bg: "bg-sky-50" },
    { label: "Selesai", value: 3, icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50" },
    { label: "Total Bulan Ini", value: 15, icon: ClipboardList, color: "text-slate-600", bg: "bg-slate-50" },
  ];

  const pendingTickets = [
    { id: "SPK-015", title: "Oksigen Bocor", location: "Kamar 305", priority: "mendesak", reporter: "Staf Unit" },
    { id: "SPK-013", title: "CCTV Mati", location: "Parkiran", priority: "tinggi", reporter: "Staf Unit" },
    { id: "SPK-009", title: "Lantai Retak", location: "Lobby", priority: "rendah", reporter: "Staf Unit" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-7xl mx-auto p-6 space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">ADMIN DASHBOARD</h1>
            <p className="text-slate-500 font-medium">Selamat datang kembali, {session?.user?.name || "Administrator"}</p>
          </div>
          <div className="flex gap-2">
            <Link href="/analytics">
              <Button variant="outline" className="font-bold border-2">
                <TrendingUp className="w-4 h-4 mr-2" />
                ANALITIK
              </Button>
            </Link>
            <Link href="/tickets/verify">
              <Button className="bg-sky-600 hover:bg-sky-700 font-bold shadow-md shadow-sky-200">
                DISPOSISI TIKET
              </Button>
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <Card key={i} className="border-none shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                    <p className="text-3xl font-black mt-1 text-slate-800">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-2xl ${stat.bg}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-black text-slate-900 text-sm uppercase tracking-widest">Antrean Verifikasi & Disposisi</h2>
              <Link href="/tickets/verify" className="text-[10px] font-black text-sky-600 hover:underline">LIHAT SEMUA</Link>
            </div>
            <div className="space-y-3">
              {pendingTickets.map((ticket) => (
                <Card key={ticket.id} className="border-none shadow-sm hover:shadow-md transition-all group active:scale-[0.99] cursor-pointer">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-2 h-12 rounded-full ${
                        ticket.priority === 'mendesak' ? 'bg-rose-500' :
                        ticket.priority === 'tinggi' ? 'bg-amber-500' : 'bg-slate-300'
                      }`} />
                      <div>
                        <h3 className="font-bold text-slate-900">{ticket.title}</h3>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-[11px] font-black text-slate-400 uppercase tracking-tight">{ticket.id}</span>
                          <span className="flex items-center gap-1 text-[11px] font-bold text-slate-500">
                            <MapPin className="w-3 h-3" /> {ticket.location}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right hidden sm:block">
                        <p className="text-[10px] font-black text-slate-400 uppercase">Pelapor</p>
                        <p className="text-xs font-bold text-slate-700">{ticket.reporter}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-200 group-hover:text-sky-500 transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <section className="space-y-4">
              <h2 className="font-black text-slate-900 text-sm uppercase tracking-widest">Statistik Teknisi</h2>
              <Card className="border-none shadow-sm bg-sky-900 text-white p-6 relative overflow-hidden">
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-sky-800 rounded-xl flex items-center justify-center">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-sky-300 uppercase">Teknisi Aktif</p>
                      <p className="text-xl font-black leading-none mt-1">1 Tersedia</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black uppercase">
                      <span>Beban Kerja</span>
                      <span>85%</span>
                    </div>
                    <div className="w-full h-2 bg-sky-800 rounded-full overflow-hidden">
                      <div className="w-[85%] h-full bg-sky-400" />
                    </div>
                  </div>
                </div>
                <div className="absolute right-[-10px] bottom-[-10px] opacity-10">
                   <Users className="w-24 h-24" />
                </div>
              </Card>
            </section>

            <section className="space-y-4">
              <h2 className="font-black text-slate-900 text-sm uppercase tracking-widest">Sistem</h2>
              <div className="grid grid-cols-2 gap-3">
                <Card className="border-none shadow-sm p-4 hover:bg-slate-100 transition-colors cursor-pointer">
                  <Settings className="w-5 h-5 text-slate-400 mb-2" />
                  <p className="text-[10px] font-black text-slate-900 uppercase">Master Data</p>
                </Card>
                <Card className="border-none shadow-sm p-4 hover:bg-slate-100 transition-colors cursor-pointer">
                  <Users className="w-5 h-5 text-slate-400 mb-2" />
                  <p className="text-[10px] font-black text-slate-900 uppercase">Manajemen User</p>
                </Card>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
