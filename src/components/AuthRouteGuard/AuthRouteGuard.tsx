"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { getBackendToken } from "@/src/lib/auth";

type AuthRouteGuardProps = { children: ReactNode; mode: "protected" | "guest-only" };

export default function AuthRouteGuard({ children, mode }: AuthRouteGuardProps) {
  const router = useRouter();
  const [canRender, setCanRender] = useState(false);

  useEffect(() => {
    let active = true;
    void getBackendToken().then((token) => {
      if (!active) return;
      const authenticated = Boolean(token);
      if (mode === "protected" && !authenticated) {
        router.replace("/signin");
        return;
      }
      if (mode === "guest-only" && authenticated) {
        router.replace("/");
        return;
      }
      setCanRender(true);
    });
    return () => { active = false; };
  }, [mode, router]);

  return canRender ? children : null;
}
