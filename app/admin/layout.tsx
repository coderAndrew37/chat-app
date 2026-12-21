import Link from "next/link";
import { requireAdmin } from "@/lib/admin/guard";
import { AdminNav } from "./AdminNav";
import { SignOutButton } from "./SignOutButton";

export const revalidate = 0;

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireAdmin();

  return (
    <div className="min-h-dvh bg-background-muted text-foreground">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 w-56 border-r border-border-brand bg-background">
        <div className="flex h-16 items-center gap-2 border-b border-border-brand px-4">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-xs font-black text-white">
            LH
          </span>
          <div>
            <p className="font-heading text-sm font-bold leading-none text-foreground">
              LipwaHub
            </p>
            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand">
              Admin
            </p>
          </div>
        </div>
        <AdminNav />
      </aside>

      {/* Topbar */}
      <header className="fixed inset-x-0 top-0 left-56 z-30 flex h-16 items-center justify-between border-b border-border-brand bg-background/95 px-6 backdrop-blur">
        <p className="text-sm text-foreground-muted">
          Signed in as{" "}
          <span className="font-semibold text-foreground">{user.email}</span>
        </p>
        <div className="flex items-center gap-3">
          <Link
            href="/"
            target="_blank"
            className="text-sm font-medium text-brand hover:underline"
          >
            View site ↗
          </Link>
          <SignOutButton />
        </div>
      </header>

      {/* Content */}
      <main className="ml-56 pt-16">
        <div className="mx-auto max-w-7xl px-6 py-8">{children}</div>
      </main>
    </div>
  );
}
