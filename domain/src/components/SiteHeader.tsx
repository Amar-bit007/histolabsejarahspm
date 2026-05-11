import { Link, useNavigate } from "@tanstack/react-router";
import { BookOpen, LogOut, Shield, User as UserIcon } from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useIsAdmin } from "@/hooks/use-role";

export function SiteHeader() {
  const { user, signOut, loading } = useAuth();
  const { data: isAdmin } = useIsAdmin();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate({ to: "/" });
  };

  return (
    <header className="sticky top-0 z-40 border-b-2 border-foreground/10 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-primary-foreground border-2 border-foreground shadow-[0_3px_0_0_oklch(0.18_0.03_270)] group-hover:translate-y-[-1px] transition-transform">
            <BookOpen className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <div className="font-display text-xl font-bold">HistoLab</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">SPM Sejarah · Form 4 & 5</div>
          </div>
        </Link>
        <nav className="flex items-center gap-1">
          <Link to="/" className="hidden rounded-full px-3 py-1.5 text-sm font-medium hover:bg-muted sm:inline-block">Topik</Link>
          {isAdmin && (
            <Link to="/admin" className="hidden items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium hover:bg-muted sm:inline-flex">
              <Shield className="h-3.5 w-3.5" /> Admin
            </Link>
          )}
          {!loading && (
            user ? (
              <div className="flex items-center gap-2">
                <span className="hidden items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-sm font-medium sm:inline-flex">
                  <UserIcon className="h-3.5 w-3.5" />
                  {user.user_metadata?.display_name || user.email?.split("@")[0]}
                </span>
                <button
                  onClick={handleSignOut}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-foreground/15 px-3 py-1.5 text-sm font-semibold hover:bg-muted"
                >
                  <LogOut className="h-3.5 w-3.5" /> Keluar
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="chunky-btn bg-primary px-4 py-1.5 text-sm font-semibold text-primary-foreground"
              >
                Log Masuk
              </Link>
            )
          )}
        </nav>
      </div>
    </header>
  );
}
