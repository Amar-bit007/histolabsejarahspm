import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Log Masuk / Daftar — HistoLab" },
      { name: "description", content: "Log masuk atau daftar akaun HistoLab untuk menyimpan kemajuan pembelajaran SPM Sejarah anda." },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const { session, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && session) navigate({ to: "/" });
  }, [session, authLoading, navigate]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setBusy(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: { display_name: displayName || email.split("@")[0] },
          },
        });
        if (error) throw error;
        setInfo("Akaun dicipta! Anda akan dialihkan...");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Ralat tidak diketahui";
      if (msg.toLowerCase().includes("invalid login")) {
        setError("Emel atau kata laluan salah.");
      } else if (msg.toLowerCase().includes("already registered") || msg.toLowerCase().includes("user already")) {
        setError("Emel ini sudah berdaftar. Sila log masuk.");
      } else {
        setError(msg);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto flex max-w-md flex-col px-4 py-10">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Kembali ke laman utama
        </Link>

        <div className="chunky-card mt-6 bg-card p-6">
          <div className="mb-6 flex gap-2 rounded-full border-2 border-foreground/10 bg-muted p-1">
            <button
              onClick={() => { setMode("login"); setError(null); setInfo(null); }}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition ${mode === "login" ? "bg-primary text-primary-foreground" : "hover:bg-background"}`}
            >
              Log Masuk
            </button>
            <button
              onClick={() => { setMode("signup"); setError(null); setInfo(null); }}
              className={`flex-1 rounded-full px-4 py-2 text-sm font-semibold transition ${mode === "signup" ? "bg-primary text-primary-foreground" : "hover:bg-background"}`}
            >
              Daftar
            </button>
          </div>

          <h1 className="font-display text-2xl">
            {mode === "login" ? "Selamat kembali" : "Cipta akaun baharu"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {mode === "login" ? "Log masuk untuk meneruskan pembelajaran." : "Daftar untuk mula belajar SPM Sejarah."}
          </p>

          <form onSubmit={onSubmit} className="mt-5 space-y-4">
            {mode === "signup" && (
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Nama Paparan</label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="cth. Ahmad"
                  className="w-full rounded-lg border-2 border-foreground/15 bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
                />
              </div>
            )}
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Emel</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="anda@contoh.com"
                className="w-full rounded-lg border-2 border-foreground/15 bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted-foreground">Kata Laluan</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Sekurang-kurangnya 6 aksara"
                className="w-full rounded-lg border-2 border-foreground/15 bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-lg border-2 border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </div>
            )}
            {info && (
              <div className="rounded-lg border-2 border-primary/30 bg-primary/10 px-3 py-2 text-sm text-primary">
                {info}
              </div>
            )}

            <button
              type="submit"
              disabled={busy}
              className="chunky-btn flex w-full items-center justify-center gap-2 bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {busy && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === "login" ? "Log Masuk" : "Daftar Sekarang"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
