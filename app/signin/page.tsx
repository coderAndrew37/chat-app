// app/signin/page.tsx — minimal
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserClient } from "@supabase/ssr";

const supabase = createBrowserClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
);

export default function SigninPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      setErr(error.message);
      return;
    }
    router.push("/admin/orders");
    router.refresh();
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-sm items-center px-4">
      <form
        onSubmit={onSubmit}
        className="w-full space-y-4 rounded-2xl border border-border bg-white p-6"
      >
        <h1 className="text-xl font-bold">Sign in</h1>
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-xl border px-3 py-2"
        />
        <input
          required
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full rounded-xl border px-3 py-2"
        />
        {err && <p className="text-sm text-red-600">{err}</p>}
        <button
          type="submit"
          className="w-full rounded-full bg-brand px-4 py-2 font-semibold text-white"
        >
          Sign in
        </button>
      </form>
    </main>
  );
}
