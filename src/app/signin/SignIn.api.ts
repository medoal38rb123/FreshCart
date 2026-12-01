"use server";

import type { SignInFormType, SignInResponseType } from "./SignIn.interface";

export async function SignInUser(data: SignInFormType): Promise<SignInResponseType> {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/signin`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = (await response.json()) as SignInResponseType;
  if (!response.ok || result.statusMsg === "fail") {
    throw new Error(result.message || "Unable to sign in. Please check your details and try again.");
  }

  return result;
}
