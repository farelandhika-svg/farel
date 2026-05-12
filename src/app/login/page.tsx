"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { SelectSimple } from "@/components/ui/select";
import { ShieldCheck, User, Wrench, AlertCircle } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!role) {
      setError("Silakan pilih peran terlebih dahulu.");
      setLoading(false);
      return;
    }

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.ok) {
        // Redirection based on role specified in form (verified by session role on dashboard)
        if (role === "ADMIN") router.push("/dashboard/admin");
        else if (role === "STAF_UNIT") router.push("/dashboard/staf");
        else if (role === "TEKNISI") router.push("/dashboard/teknisi");
        else router.push("/");
      } else {
        setError("Email atau password salah.");
      }
    } catch (err) {
      setError("Terjadi kesalahan sistem.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 p-4">
      <Card className="w-full max-w-md shadow-xl border-t-4 border-t-sky-600">
        <CardHeader className="text-center space-y-2 pb-8">
          <div className="flex justify-center mb-2">
            <div className="w-16 h-16 bg-sky-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
              <ShieldCheck size={32} />
            </div>
          </div>
          <CardTitle className="text-3xl font-bold tracking-tight text-slate-800 uppercase">SIPEKAL-ALL</CardTitle>
          <CardDescription className="text-base font-medium text-slate-500">
            Sistem Pelaporan Kerusakan Fasilitas & Monitoring
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 rounded-lg border border-red-100">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="role" className="text-sm font-semibold text-slate-700">Pilih Peran Login</Label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setRole("ADMIN")}
                  className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${role === "ADMIN" ? "border-sky-600 bg-sky-50 text-sky-700" : "border-slate-200 hover:border-slate-300 text-slate-500"}`}
                >
                  <ShieldCheck size={20} />
                  <span className="text-[10px] font-bold mt-1 uppercase">Admin</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("STAF_UNIT")}
                  className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${role === "STAF_UNIT" ? "border-sky-600 bg-sky-50 text-sky-700" : "border-slate-200 hover:border-slate-300 text-slate-500"}`}
                >
                  <User size={20} />
                  <span className="text-[10px] font-bold mt-1 uppercase">Staf</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRole("TEKNISI")}
                  className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all ${role === "TEKNISI" ? "border-sky-600 bg-sky-50 text-sky-700" : "border-slate-200 hover:border-slate-300 text-slate-500"}`}
                >
                  <Wrench size={20} />
                  <span className="text-[10px] font-bold mt-1 uppercase">Teknisi</span>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-slate-700">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="email@test.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-semibold text-slate-700">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 bg-sky-600 hover:bg-sky-700 text-white font-bold shadow-md transition-all active:scale-[0.98]"
            >
              {loading ? "Menghubungkan..." : "MASUK KE DASHBOARD"}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4 pt-4">
          <div className="w-full h-px bg-slate-100" />
          <p className="text-center text-[11px] text-slate-400 font-medium">
            &copy; {new Date().getFullYear()} SIPEKAL-ALL • VERSI 2.0.0
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
