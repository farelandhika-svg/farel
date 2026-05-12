"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Wrench,
  CheckCircle2,
  Clock,
  AlertCircle,
  PlayCircle,
  ChevronRight,
  User,
  MapPin
} from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function TeknisiDashboard() {
  const { data: session } = useSession();

  const stats = [
    { label: "Tugas Baru", value: 2, icon: AlertCircle, color: "text-rose-500", bg: "bg-rose-50" },
    { label: "Dalam Pengerjaan", value: 3, icon: Clock, color: "text-sky-500", bg: "bg-sky-50" },
    { label: "Selesai", value: 8, icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50" },
  ];

  const myTasks = [
    { id: "SPK-014", title: "Kursi Roda Rusak", location: "IGD", priority: "tinggi", status: "Sedang Diproses" },
    { id: "SPK-011", title: "Atap Bocor", location: "Bangsal C", priority: "mendesak", status: "Sedang Diproses" },
    { id: "SPK-007", title: "Pintu Macet", location: "Pintu Utama", priority: "tinggi", status: "Sedang Diproses" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-7xl mx-auto p-6 space-y-8">
        <header className="bg-sky-900 text-white p-8 rounded-3xl shadow-xl shadow-sky-900/20 flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-sky-500 p-2 rounded-lg">
                <Wrench className="w-5 h-5" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-sky-200">Panel Teknisi</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight">Halo, {session?.user?.name || "Teknisi"}! 🛠️</h1>
            <p className="text-sky-300 font-medium opacity-80 mt-1">Kamu memiliki {myTasks.length} tugas aktif hari ini.</p>
          </div>
          <div className="relative z-10 flex gap-3">
             <Link href="/performance">
               <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 font-bold">
                 STATISTIK SAYA
               </Button>
             </Link>
          </div>
          <div className="absolute right-[-30px] bottom-[-30px] w-64 h-64 bg-sky-500 rounded-full opacity-10 blur-3xl"></div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <Card key={i} className="border-none shadow-sm overflow-hidden hover:shadow-md transition-all">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                  <p className="text-4xl font-black mt-1 text-slate-800">{stat.value}</p>
                </div>
                <div className={`p-4 rounded-2xl ${stat.bg}`}>
                  <stat.icon className={`w-8 h-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-black text-slate-900 text-sm uppercase tracking-widest">Daftar Tugas Sedang Dikerjakan</h2>
              <Link href="/tickets" className="text-[10px] font-black text-sky-600 hover:underline">LIHAT SEMUA TUGAS</Link>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {myTasks.map((task) => (
                <Card key={task.id} className="border-none shadow-sm hover:shadow-lg transition-all group active:scale-[0.99] cursor-pointer">
                  <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-5">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-sm shadow-sm ${
                        task.priority === 'mendesak' ? 'bg-rose-600 text-white' : 'bg-white border-2 border-slate-100 text-slate-800'
                      }`}>
                        {task.id.split('-')[1]}
                      </div>
                      <div>
                        <h3 className="font-black text-slate-900 text-lg leading-tight">{task.title}</h3>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                          <span className="text-[11px] font-black text-slate-400 uppercase tracking-tight">{task.id}</span>
                          <span className="flex items-center gap-1 text-[11px] font-bold text-slate-500">
                            <MapPin className="w-3 h-3" /> {task.location}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Link href={`/tickets/${task.id}`} className="w-full sm:w-auto">
                        <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold h-11 px-6 shadow-lg shadow-slate-200">
                          DETAIL TUGAS
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <section className="space-y-4">
              <h2 className="font-black text-slate-900 text-sm uppercase tracking-widest">Tugas Baru Tersedia</h2>
              <Card className="border-none shadow-sm p-6 bg-emerald-50 border-emerald-100">
                 <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
                      <AlertCircle className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-black text-emerald-600 uppercase">2 Tersedia</span>
                 </div>
                 <p className="font-bold text-slate-800">Ada 2 tugas baru yang menunggu disposisi atau dapat diambil.</p>
                 <Button variant="outline" className="w-full mt-4 font-bold border-2 border-emerald-200 text-emerald-700 hover:bg-emerald-100">
                    LIHAT DAFTAR TUGAS
                 </Button>
              </Card>
            </section>

            <section className="space-y-4">
              <h2 className="font-black text-slate-900 text-sm uppercase tracking-widest">Log Aktivitas</h2>
              <Card className="border-none shadow-sm p-0 overflow-hidden">
                <div className="p-4 bg-slate-100 text-[10px] font-black uppercase text-slate-500">Paling Baru</div>
                <div className="p-4 space-y-4">
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5" />
                    <div>
                      <p className="text-xs font-bold text-slate-800">Tugas SPK-001 Selesai</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">2 jam yang lalu</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5" />
                    <div>
                      <p className="text-xs font-bold text-slate-800">Mulai Pengerjaan SPK-014</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">3 jam yang lalu</p>
                    </div>
                  </div>
                </div>
              </Card>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
