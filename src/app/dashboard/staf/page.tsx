"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Search, Clock, CheckCircle2, Settings, AlertTriangle, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useSession } from "next-auth/react";

export default function StafUnitDashboard() {
  const { data: session } = useSession();
  const stats = [
    { label: "Total Tiket", value: 15, icon: Clock, color: "text-slate-600" },
    { label: "Menunggu", value: 7, icon: Clock, color: "text-amber-500" },
    { label: "Diproses", value: 5, icon: Settings, color: "text-sky-500" },
    { label: "Selesai", value: 3, icon: CheckCircle2, color: "text-emerald-500" },
  ];

  const recentReports = [
    { id: "SPK-015", title: "Oksigen Bocor", location: "Kamar 305", priority: "mendesak", status: "Menunggu" },
    { id: "SPK-013", title: "CCTV Mati", location: "Parkiran", priority: "tinggi", status: "Menunggu" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        <section className="bg-sky-600 p-8 rounded-2xl text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-3xl font-bold">Selamat Datang, {session?.user?.name || "Staf Unit"}! 👋</h1>
            <p className="text-sky-100 mt-2 opacity-90">Monitor dan laporkan kerusakan fasilitas unit Anda secara real-time.</p>
          </div>
          <div className="absolute right-[-20px] top-[-20px] w-64 h-64 bg-sky-500 rounded-full opacity-20 blur-3xl"></div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <Card key={i} className="border-none shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <CardContent className="p-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">{stat.label}</p>
                  <p className="text-3xl font-black mt-1 text-slate-800">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-xl ${stat.color.replace('text', 'bg')}/10`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-amber-50 border-amber-200 shadow-sm">
           <CardContent className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="bg-amber-500 p-3 rounded-full text-white shadow-inner">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-amber-900 font-black text-sm uppercase tracking-tight">Perlu Tindakan!</p>
                  <p className="text-amber-700 text-xs font-medium">Ada 7 laporan berstatus "Menunggu" yang belum diverifikasi Admin.</p>
                </div>
              </div>
              <Button size="sm" className="bg-amber-600 hover:bg-amber-700 font-bold shadow-sm whitespace-nowrap">CEK STATUS</Button>
           </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-4">
            <h2 className="font-black text-slate-800 text-sm uppercase tracking-widest">Aksi Cepat</h2>
            <Link href="/tickets/new">
              <Card className="hover:border-sky-300 cursor-pointer transition-all group mb-3 shadow-sm active:scale-[0.98]">
                <CardContent className="p-5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-sky-100 p-3 rounded-xl text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                      <PlusCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Lapor Kerusakan</p>
                      <p className="text-xs text-slate-500">Input data kerusakan baru</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-sky-500 transition-colors" />
                </CardContent>
              </Card>
            </Link>
            <Link href="/tickets">
              <Card className="hover:border-sky-300 cursor-pointer transition-all group shadow-sm active:scale-[0.98]">
                <CardContent className="p-5 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-sky-100 p-3 rounded-xl text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                      <Search className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Monitoring Unit</p>
                      <p className="text-xs text-slate-500">Pantau progres perbaikan</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-sky-500 transition-colors" />
                </CardContent>
              </Card>
            </Link>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="font-black text-slate-800 text-sm uppercase tracking-widest">Laporan Terbaru Unit Anda</h2>
              <Link href="/tickets" className="text-xs font-bold text-sky-600 hover:underline uppercase">Lihat Semua</Link>
            </div>
            <div className="space-y-3">
              {recentReports.map((report) => (
                <Card key={report.id} className="border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xs ${
                        report.priority === 'mendesak' ? 'bg-rose-100 text-rose-600' : 'bg-sky-100 text-sky-600'
                      }`}>
                        {report.id.split('-')[1]}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{report.title}</h3>
                        <p className="text-xs text-slate-500 font-medium">{report.id} • {report.location}</p>
                        <div className="flex items-center gap-2 mt-2">
                           <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                           <span className="text-[10px] font-black uppercase tracking-tighter text-slate-400">{report.status}</span>
                        </div>
                      </div>
                    </div>
                    <span className={`text-[10px] uppercase font-black px-2 py-1 rounded-md tracking-tighter ${
                      report.priority === 'mendesak' ? 'bg-rose-600 text-white shadow-sm' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {report.priority}
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
