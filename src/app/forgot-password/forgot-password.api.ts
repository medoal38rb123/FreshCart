"use server";

import type {
  ForgotPasswordResponseType,
  ResetCodeRequestType,
  ResetPasswordRequestType,
  SendResetCodeRequestType,
} from "./forgot-password.interface";

async function requestAuth<T>(
  endpoint: string,
  data: SendResetCodeRequestType | ResetCodeRequestType | ResetPasswordRequestType,
  fallbackMessage: string,
  method: "POST" | "PUT" = "POST",
): Promise<T> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  if (!baseUrl) {
    throw new Error("Authentication service is not configured.");
  }

  const response = await fetch(`${baseUrl}/api/v1/auth/${endpoint}`, {
    method,
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = (await response.json()) as T & ForgotPasswordResponseType;

  if (!response.ok || result.statusMsg === "fail") {
    throw new Error(result.message || fallbackMessage);
  }

  return result;
}

export async function SendResetCode(data: SendResetCodeRequestType) {
  return await requestAuth<ForgotPasswordResponseType>(
    "forgotPasswords",
    data,
    "Unable to send a reset code. Please try again.",
  );
}

export async function VerifyResetCode(data: ResetCodeRequestType) {
  return await requestAuth<ForgotPasswordResponseType>(
    "verifyResetCode",
    data,
    "That reset code is invalid or has expired.",
  );
}

export async function ResetPassword(data: ResetPasswordRequestType) {
  return await requestAuth<ForgotPasswordResponseType>(
    "resetPassword",
    data,
    "Unable to reset your password. Please try again.",
    "PUT",
  );
}
