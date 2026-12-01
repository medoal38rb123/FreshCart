"use server";

interface ProfileResponse {
  message?: string;
  statusMsg?: string;
  user?: Record<string, unknown>;
  data?: { user?: Record<string, unknown> };
}

async function updateAccount(token: string, endpoint: string, payload: Record<string, string>) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (!baseUrl) throw new Error("User service is not configured.");
  if (!token) throw new Error("Please sign in to update your account.");

  const response = await fetch(`${baseUrl}/api/v1/users/${endpoint}`, {
    method: "PUT",
    headers: { "content-type": "application/json", token, Authorization: `Bearer ${token}` },
    body: JSON.stringify(payload),
  });
  const result = await response.json() as ProfileResponse;
  if (!response.ok || result.statusMsg === "fail") {
    throw new Error(result.message || "Unable to update your account. Please try again.");
  }
  return result;
}

export async function updateMyProfile(token: string, payload: { name: string; email: string; phone: string }) {
  return updateAccount(token, "updateMe/", payload);
}

export async function changeMyPassword(token: string, payload: { currentPassword: string; password: string; rePassword: string }) {
  return updateAccount(token, "changeMyPassword", payload);
}
