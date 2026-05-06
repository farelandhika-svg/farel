import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getTicketById } from "@/lib/actions/tickets";
import { Clock, MapPin, Tag, User, Calendar, MessageSquare, History } from "lucide-react";
import { notFound } from "next/navigation";

export default async function TicketDetailPage({ params }: { params: { id: string } }) {
  const ticket = await getTicketById(params.id);

  if (!ticket) {
    notFound();
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Menunggu": return "bg-amber-100 text-amber-700";
      case "Diproses": return "bg-sky-100 text-sky-700";
      case "Selesai": return "bg-emerald-100 text-emerald-700";
      case "Ditolak": return "bg-rose-100 text-rose-700";
      default: return "bg-slate-100 text-slate-700";
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-4xl mx-auto p-6 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-sky-600 border-sky-200">{ticket.spkNumber}</Badge>
              <Badge className={getStatusColor(ticket.status)}>{ticket.status}</Badge>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">{ticket.title}</h1>
          </div>
          <Badge variant="secondary" className="uppercase text-[10px] py-1 px-3">
            Prioritas: {ticket.priority}
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-bold">Deskripsi Kerusakan</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-600 leading-relaxed pt-0">
                {ticket.description}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2 font-bold">
                  <History className="w-5 h-5" /> Riwayat Perubahan
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-slate-100">
                  {ticket.history.map((h: any, i: number) => (
                    <div key={i} className="p-4 flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-2 h-2 rounded-full bg-sky-500 mt-2" />
                        {i < ticket.history.length - 1 && <div className="w-0.5 h-full bg-slate-100 mt-1" />}
                      </div>
                      <div className="pb-2">
                        <p className="text-sm font-bold text-slate-800">{h.action}</p>
                        <p className="text-xs text-slate-500">{h.note}</p>
                        <p className="text-[10px] text-slate-400 mt-1">
                          {h.createdAt ? new Date(h.createdAt).toLocaleString() : '-'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-bold uppercase text-slate-400">Informasi Laporan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-0">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Lokasi</p>
                    <p className="text-sm font-medium">{ticket.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                    <Tag className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Kategori</p>
                    <p className="text-sm font-medium">{ticket.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-slate-100 rounded-lg text-slate-500">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Tanggal Dibuat</p>
                    <p className="text-sm font-medium">{ticket.createdAt ? new Date(ticket.createdAt).toLocaleDateString() : '-'}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
