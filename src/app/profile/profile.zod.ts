import * as zod from "zod";

export const profileSchema = zod.object({
  name: zod.string().trim().min(1, "Please enter your full name."),
  email: zod.email({ error: "Please enter a valid email address." }),
  phone: zod.string(),
});

export const changePasswordSchema = zod.object({
  currentPassword: zod.string().min(1, "Please enter your current password."),
  password: zod.string().min(6, "New password must be at least 6 characters."),
  passwordConfirm: zod.string().min(1, "Please confirm your new password."),
}).superRefine((values, context) => {
  if (values.password !== values.passwordConfirm) {
    context.addIssue({ code: "custom", path: ["passwordConfirm"], message: "Passwords do not match." });
  }
  if (values.password === values.currentPassword) {
    context.addIssue({ code: "custom", path: ["password"], message: "Choose a password different from your current password." });
  }
});

export type ProfileFormErrors = Partial<Record<"name" | "email" | "phone", string>>;
export type PasswordFormErrors = Partial<Record<"currentPassword" | "password" | "passwordConfirm", string>>;
