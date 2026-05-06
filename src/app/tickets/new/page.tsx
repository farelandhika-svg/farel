"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SelectSimple } from "@/components/ui/select";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { createTicket } from "@/lib/actions/tickets";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";

export default function NewTicketPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      category: formData.get("category") as string,
      location: formData.get("location") as string,
      priority: formData.get("priority") as any,
      reporterId: parseInt((session?.user as any)?.id || "0"),
    };

    const result = await createTicket(data);
    setLoading(false);

    if (result.success) {
      setSuccess(true);
      setTimeout(() => router.push("/dashboard/perawat"), 2000);
    } else {
      setError(result.error || "Terjadi kesalahan");
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <main className="max-w-2xl mx-auto p-6 mt-10 text-center space-y-4">
          <div className="flex justify-center">
            <CheckCircle2 className="w-16 h-16 text-emerald-500" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Laporan Berhasil Dikirim!</h1>
          <p className="text-slate-600">Terima kasih, laporan Anda sedang dalam antrean verifikasi Admin IPSRS.</p>
          <p className="text-sm text-slate-400 italic">Mengarahkan kembali ke dashboard...</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-2xl mx-auto p-6 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl font-bold text-sky-900">Buat Laporan Kerusakan</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="bg-rose-50 text-rose-600 p-3 rounded-lg flex items-center gap-2 text-sm border border-rose-100">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Subjek Kerusakan</label>
                <Input name="title" placeholder="Contoh: AC Bocor, Lampu Mati, dll" required />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Kategori</label>
                  <SelectSimple name="category" required>
                    <option value="" disabled selected>Pilih Kategori</option>
                    <option value="Elektronik">Elektronik</option>
                    <option value="Mekanik">Mekanik</option>
                    <option value="Bangunan">Bangunan</option>
                    <option value="Lainnya">Lainnya</option>
                  </SelectSimple>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Lokasi</label>
                  <Input name="location" placeholder="Ruang/Gedung" required />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Tingkat Urgensi</label>
                <SelectSimple name="priority" required>
                  <option value="" disabled selected>Pilih Prioritas</option>
                  <option value="Rendah">Rendah (Normal)</option>
                  <option value="Sedang">Sedang</option>
                  <option value="Tinggi">Tinggi (Segera)</option>
                  <option value="Darurat">Darurat (Berbahaya)</option>
                </SelectSimple>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Deskripsi Detail</label>
                <Textarea
                  name="description"
                  placeholder="Jelaskan detail kerusakan yang terjadi..."
                  className="min-h-[120px]"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => router.back()}
                >
                  Batal
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-sky-600 hover:bg-sky-700"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Mengirim...
                    </>
                  ) : "Kirim Laporan"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
