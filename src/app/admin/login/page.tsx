"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;

    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { data, error: authError } = await supabase.auth.signInWithPassword(
        { email, password }
      );

      if (authError) {
        setError(authError.message);
        return;
      }

      if (data.user?.app_metadata?.role !== "admin") {
        await supabase.auth.signOut();
        setError("Access denied. This account is not authorized as an admin.");
        return;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Unable to sign in. Please check your configuration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-ivory flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md bg-surface border border-sand p-8 sm:p-10 shadow-sm space-y-8">
        <div className="flex flex-col items-center text-center space-y-3">
          <Logo variant="full" />
          <h1 className="font-serif text-2xl sm:text-3xl font-medium text-wood-dark pt-2">
            Admin Portal
          </h1>
          <p className="text-xs uppercase tracking-[0.2em] text-wood-medium">
            Enquiry Management Sign In
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="p-3 bg-red-50 border border-red-200 text-red-800 text-sm"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1">
            <label
              htmlFor="admin-email"
              className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
            >
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@hotelashutosh.com"
              className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="admin-password"
              className="text-xs uppercase tracking-widest text-wood-medium font-semibold"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-ivory border border-sand px-3 py-2.5 text-sm text-wood-dark focus:outline-none focus:border-gold"
            />
          </div>

          <Button
            type="submit"
            size="md"
            className="w-full"
            disabled={loading}
          >
            {loading ? "Signing In..." : "Sign In"}
          </Button>
        </form>
      </div>
    </main>
  );
}
