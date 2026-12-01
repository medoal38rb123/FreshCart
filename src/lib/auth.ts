import { getSession } from "next-auth/react";

export async function getBackendToken(): Promise<string | null> {
  const session = await getSession();
  return session?.user?.backendToken ?? null;
}
