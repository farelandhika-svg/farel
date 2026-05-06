"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getTickets, updateTicketStatus } from "@/lib/actions/tickets";
import { useSession } from "next-auth/react";
import { Clock, AlertCircle, Check, X, User } from "lucide-react";

export default function VerifyTicketsPage() {
  const { data: session } = useSession();
  const [tickets, setTickets] = useState<any[]>([]);

  useEffect(() => {
    getTickets({ status: "Menunggu" }).then(setTickets);
  }, []);

  async function handleVerify(id: number, approve: boolean) {
    if (!session?.user) return;
    const userId = parseInt((session.user as any).id);
    const status = approve ? "Diproses" : "Ditolak";
    const result = await updateTicketStatus(id, status, userId);
    if (result.success) {
      setTickets(tickets.filter(t => t.id !== id));
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">Verifikasi Laporan</h1>
          <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full">
            {tickets.length} Perlu Verifikasi
          </span>
        </div>

        <div className="space-y-4">
          {tickets.map((ticket) => (
            <Card key={ticket.id}>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  <div className="space-y-3 flex-1">
                    <div className="flex items-center gap-2">
                       <span className="text-xs font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded">{ticket.spkNumber}</span>
                       <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                        ticket.priority === 'Darurat' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                       }`}>
                        {ticket.priority}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-slate-900">{ticket.title}</h2>
                    <p className="text-sm text-slate-600">{ticket.description}</p>
                    <div className="grid grid-cols-2 gap-4 text-xs text-slate-500">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        {ticket.createdAt ? new Date(ticket.createdAt).toLocaleString() : '-'}
                      </div>
                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-3 h-3" />
                        {ticket.location}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 min-w-[200px]">
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 mb-2">
                       <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">Pelapor</p>
                       <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-sky-100 flex items-center justify-center text-sky-600">
                            <User className="w-3 h-3" />
                          </div>
                          <span className="text-xs font-medium text-slate-700">Perawat Lt. 3</span>
                       </div>
                    </div>
                    <Button
                      className="bg-emerald-600 hover:bg-emerald-700"
                      onClick={() => handleVerify(ticket.id, true)}
                    >
                      <Check className="w-4 h-4 mr-2" /> Terima & Tugaskan
                    </Button>
                    <Button
                      variant="outline"
                      className="text-rose-600 border-rose-200 hover:bg-rose-50"
                      onClick={() => handleVerify(ticket.id, false)}
                    >
                      <X className="w-4 h-4 mr-2" /> Tolak Laporan
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {tickets.length === 0 && (
            <div className="text-center py-20 bg-white rounded-xl border border-dashed">
              <Check className="w-12 h-12 text-emerald-500 mx-auto mb-4" />
              <h3 className="font-bold text-slate-900">Semua Beres!</h3>
              <p className="text-slate-500 text-sm">Tidak ada laporan yang menunggu verifikasi saat ini.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
