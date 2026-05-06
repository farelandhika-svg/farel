"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Lock, Bell, HelpCircle } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <main className="max-w-4xl mx-auto p-6 space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Pengaturan</h1>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
           <div className="space-y-2">
              <Button variant="ghost" className="w-full justify-start gap-3 bg-white border border-slate-200">
                <User className="w-4 h-4 text-sky-500" /> Profil
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3">
                <Lock className="w-4 h-4 text-slate-400" /> Keamanan
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3">
                <Bell className="w-4 h-4 text-slate-400" /> Notifikasi
              </Button>
              <Button variant="ghost" className="w-full justify-start gap-3">
                <HelpCircle className="w-4 h-4 text-slate-400" /> Bantuan
              </Button>
           </div>

           <div className="md:col-span-3">
              <Card>
                <CardHeader>
                  <CardTitle>Profil Pengguna</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                   <div className="flex items-center gap-6">
                      <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center text-slate-400">
                        <User className="w-10 h-10" />
                      </div>
                      <Button variant="outline">Ubah Foto</Button>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-slate-400 uppercase">Nama Lengkap</p>
                        <p className="font-medium text-slate-900">User SIPEKAL</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-slate-400 uppercase">Email</p>
                        <p className="font-medium text-slate-900">user@test.com</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-slate-400 uppercase">Jabatan</p>
                        <p className="font-medium text-slate-900">Staf IPSRS</p>
                      </div>
                   </div>

                   <div className="pt-4 border-t">
                      <Button className="bg-sky-600 hover:bg-sky-700">Simpan Perubahan</Button>
                   </div>
                </CardContent>
              </Card>
           </div>
        </div>
      </main>
    </div>
  );
}
