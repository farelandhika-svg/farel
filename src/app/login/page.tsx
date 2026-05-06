"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { SelectSimple } from "@/components/ui/select";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.ok) {
      if (email.includes("admin")) router.push("/dashboard/admin");
      else if (email.includes("perawat")) router.push("/dashboard/perawat");
      else router.push("/dashboard/teknisi");
    } else {
      alert("Login failed. Try admin@test.com / password123");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50">
      <Card className="w-[400px]">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
             <div className="w-12 h-12 bg-sky-500 rounded-lg flex items-center justify-center text-white font-bold text-2xl">S</div>
          </div>
          <CardTitle className="text-2xl">SIPEKAL</CardTitle>
          <CardDescription>Sistem Pelaporan Kerusakan Fasilitas</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="admin@test.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Pilih Peran</Label>
              <SelectSimple name="role" value={role} onChange={(e: any) => setRole(e.target.value)} required>
                <option value="" disabled>Pilih Peran</option>
                <option value="ADMIN">Admin IPSRS</option>
                <option value="PERAWAT">Perawat</option>
                <option value="TEKNISI">Teknisi</option>
              </SelectSimple>
            </div>
            <Button type="submit" className="w-full bg-sky-600 hover:bg-sky-700">Masuk</Button>
          </form>
        </CardContent>
        <CardFooter className="text-center text-xs text-slate-500">
          © 2025 SIPEKAL - Hospital Facility Management
        </CardFooter>
      </Card>
    </div>
  );
}
