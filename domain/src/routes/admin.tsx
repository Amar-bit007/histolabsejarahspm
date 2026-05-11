import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Loader2, ShieldAlert, Users } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { useIsAdmin } from "@/hooks/use-role";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — HistoLab" },
      { name: "description", content: "Panel admin untuk melihat senarai pengguna HistoLab." },
    ],
  }),
  component: AdminPage,
});

interface UserRow {
  user_id: string;
  display_name: string | null;
  created_at: string;
  topik_count: number;
  flashcard_count: number;
  essay_count: number;
}

function AdminPage() {
  const { user, loading: authLoading } = useAuth();
  const { data: isAdmin, isLoading: roleLoading } = useIsAdmin();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && !user) navigate({ to: "/auth" });
  }, [user, authLoading, navigate]);

  const { data: users, isLoading } = useQuery({
    queryKey: ["admin-users"],
    enabled: !!isAdmin,
    queryFn: async (): Promise<UserRow[]> => {
      const [profilesRes, progressRes, masteryRes, essaysRes] = await Promise.all([
        supabase.from("profiles").select("user_id, display_name, created_at"),
        supabase.from("topic_progress").select("user_id"),
        supabase.from("flashcard_mastery").select("user_id"),
        supabase.from("essay_answers").select("user_id"),
      ]);

      const count = (rows: { user_id: string }[] | null, id: string) =>
        (rows ?? []).filter((r) => r.user_id === id).length;

      return (profilesRes.data ?? [])
        .map((p) => ({
          user_id: p.user_id as string,
          display_name: p.display_name as string | null,
          created_at: p.created_at as string,
          topik_count: count(progressRes.data as { user_id: string }[] | null, p.user_id as string),
          flashcard_count: count(masteryRes.data as { user_id: string }[] | null, p.user_id as string),
          essay_count: count(essaysRes.data as { user_id: string }[] | null, p.user_id as string),
        }))
        .sort((a, b) => b.created_at.localeCompare(a.created_at));
    },
  });

  if (authLoading || roleLoading) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen">
        <SiteHeader />
        <main className="mx-auto max-w-md px-4 py-16">
          <div className="chunky-card bg-card p-6 text-center">
            <ShieldAlert className="mx-auto h-10 w-10 text-destructive" />
            <h1 className="mt-3 font-display text-2xl">Akses Ditolak</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Anda tidak mempunyai kebenaran untuk melihat halaman ini.
            </p>
            <Link to="/" className="chunky-btn mt-5 inline-flex bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
              Kembali ke Laman Utama
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Kembali
        </Link>

        <div className="mt-4 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground border-2 border-foreground shadow-[0_3px_0_0_oklch(0.18_0.03_270)]">
            <Users className="h-6 w-6" />
          </span>
          <div>
            <h1 className="font-display text-3xl">Panel Admin</h1>
            <p className="text-sm text-muted-foreground">Senarai pengguna berdaftar dan kemajuan mereka.</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <StatCard label="Jumlah Pengguna" value={users?.length ?? 0} />
          <StatCard label="Topik Dilawati" value={users?.reduce((s, u) => s + u.topik_count, 0) ?? 0} />
          <StatCard label="Flashcard Mastered" value={users?.reduce((s, u) => s + u.flashcard_count, 0) ?? 0} />
          <StatCard label="Esei Dijawab" value={users?.reduce((s, u) => s + u.essay_count, 0) ?? 0} />
        </div>

        <div className="chunky-card mt-6 overflow-hidden bg-card">
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            </div>
          ) : !users || users.length === 0 ? (
            <div className="py-12 text-center text-sm text-muted-foreground">Tiada pengguna lagi.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b-2 border-foreground/10 bg-muted/50">
                  <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="px-4 py-3 font-bold">Nama</th>
                    <th className="px-4 py-3 font-bold">Tarikh Daftar</th>
                    <th className="px-4 py-3 text-center font-bold">Topik</th>
                    <th className="px-4 py-3 text-center font-bold">Flashcard</th>
                    <th className="px-4 py-3 text-center font-bold">Esei</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.user_id} className="border-b border-foreground/5 hover:bg-muted/30">
                      <td className="px-4 py-3 font-semibold">{u.display_name || "—"}</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {new Date(u.created_at).toLocaleDateString("ms-MY", { day: "numeric", month: "short", year: "numeric" })}
                      </td>
                      <td className="px-4 py-3 text-center">{u.topik_count}</td>
                      <td className="px-4 py-3 text-center">{u.flashcard_count}</td>
                      <td className="px-4 py-3 text-center">{u.essay_count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="chunky-card bg-card p-4">
      <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
      <div className="mt-1 font-display text-2xl">{value}</div>
    </div>
  );
}
