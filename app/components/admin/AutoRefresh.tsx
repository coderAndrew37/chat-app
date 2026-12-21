"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function AutoRefresh({
  intervalMs = 8000,
  children,
}: {
  intervalMs?: number;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [lastUpdate, setLastUpdate] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = setInterval(() => {
      router.refresh();
      setLastUpdate(new Date());
    }, intervalMs);
    return () => clearInterval(id);
  }, [router, intervalMs]);

  return (
    <>
      <div className="pointer-events-none fixed bottom-4 right-4 z-50 rounded-full border border-border-brand bg-background/95 px-3 py-1.5 text-xs font-medium text-foreground-muted shadow-lg backdrop-blur">
        <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
        Live · updated{" "}
        {lastUpdate.toLocaleTimeString("en-KE", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })}
      </div>
      {children}
    </>
  );
}
