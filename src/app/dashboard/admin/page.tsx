"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, CheckCircle2, Settings, AlertTriangle, ChevronRight, LayoutDashboard, FileCheck } from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const stats = [
    { label: "Total Tiket", value: 5, icon: Clock, color: "text-slate-600" },
    { label: "Menunggu", value: 2, icon: Clock, color: "text-amber-500" },
    { label: "Diproses", value: 2, icon: Settings, color: "text-sky-500" },
    { label: "Selesai", value: 1, icon: CheckCircle2, color: "text-emerald-500" },
  ];

  const verificationList = [
    { id: "SPK-2505-001", title: "AC Ruang Rawat Inap Bocor", location: "Rawat Inap Lt. 3 - Kamar 301", priority: "tinggi", status: "Menunggu" },
    { id: "SPK-2505-004", title: "Tempat Tidur Pasien Rusak", location: "Rawat Inap Lt. 1 - Kamar 12", priority: "darurat", status: "Menunggu" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        <section className="bg-sky-100 p-6 rounded-xl border border-sky-200">
          <h1 className="text-2xl font-bold text-sky-900">Selamat Siang, (name)! 👋</h1>
          <p className="text-sky-700">Berikut ringkasan pelaporan kerusakan fasilitas hari ini.</p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <Card key={i}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-rose-50 border-rose-200">
           <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-rose-500 p-2 rounded-full text-white">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-rose-900 font-bold text-sm">Prioritas Tinggi!</p>
                  <p className="text-rose-700 text-xs">2 laporan memerlukan perhatian segera</p>
                </div>
              </div>
              <Button size="sm" className="bg-rose-600 hover:bg-rose-700">Lihat Detail</Button>
           </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h2 className="font-bold text-slate-800">Aksi Cepat</h2>
            <Link href="/tickets/verify">
              <Card className="hover:bg-slate-100 cursor-pointer transition-colors group mb-3">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-sky-100 p-3 rounded-lg text-sky-600 group-hover:bg-sky-200">
                      <FileCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Verifikasi Tiket</p>
                      <p className="text-xs text-slate-500">2 tiket menunggu verifikasi</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </CardContent>
              </Card>
            </Link>
            <Link href="/analytics">
              <Card className="hover:bg-slate-100 cursor-pointer transition-colors group">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-sky-100 p-3 rounded-lg text-sky-600 group-hover:bg-sky-200">
                      <LayoutDashboard className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">Dashboard Monitoring</p>
                      <p className="text-xs text-slate-500">Lihat semua laporan</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </CardContent>
              </Card>
            </Link>
          </div>

          <div className="space-y-4">
            <h2 className="font-bold text-slate-800">Laporan Terbaru</h2>
            {verificationList.map((report) => (
              <Card key={report.id}>
                <CardContent className="p-4 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">{report.title}</h3>
                    <p className="text-xs text-slate-500">{report.id} • {report.location}</p>
                    <div className="flex items-center gap-2 mt-2">
                       <div className="w-2 h-2 rounded-full bg-amber-500" />
                       <span className="text-xs font-medium text-slate-600">{report.status}</span>
                    </div>
                  </div>
                  <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded ${
                    report.priority === 'Darurat' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                  }`}>
                    {report.priority}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
