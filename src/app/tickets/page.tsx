"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, ChevronRight, Clock, CheckCircle2, Settings, XCircle } from "lucide-react";
import { getTickets } from "@/lib/actions/tickets";
import Link from "next/link";

export default function TicketListPage() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getTickets().then(setTickets);
  }, []);

  const filteredTickets = tickets.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.spkNumber.toLowerCase().includes(search.toLowerCase()) ||
    t.location.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Menunggu": return <Clock className="w-4 h-4 text-amber-500" />;
      case "Diproses": return <Settings className="w-4 h-4 text-sky-500" />;
      case "Selesai": return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
      case "Ditolak": return <XCircle className="w-4 h-4 text-rose-500" />;
      default: return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-7xl mx-auto p-6 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <h1 className="text-2xl font-bold text-slate-900">Riwayat Pelaporan</h1>
          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Cari ID, Judul, atau Lokasi..."
                className="pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon">
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          {filteredTickets.map((ticket) => (
            <Link key={ticket.id} href={`/tickets/${ticket.id}`}>
              <Card className="hover:bg-slate-50 cursor-pointer transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded">
                          {ticket.spkNumber}
                        </span>
                        <h3 className="font-bold text-slate-900">{ticket.title}</h3>
                      </div>
                      <p className="text-sm text-slate-500">{ticket.location} • {ticket.category}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1">
                          {getStatusIcon(ticket.status)}
                          <span className="text-xs font-medium text-slate-600">{ticket.status}</span>
                        </div>
                        <span className="text-[10px] text-slate-400">
                          {ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString('id-ID') : '-'}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded ${
                        ticket.priority === 'Darurat' ? 'bg-rose-100 text-rose-600' :
                        ticket.priority === 'Tinggi' ? 'bg-amber-100 text-amber-600' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {ticket.priority}
                      </span>
                      <ChevronRight className="w-5 h-5 text-slate-300" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
