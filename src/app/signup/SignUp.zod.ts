import * as zod from "zod";

const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

export const registerSchema = zod
  .object({
    name: zod
      .string()
      .trim()
      .min(2, "Please enter your name (at least 2 characters).")
      .regex(
        /^[\p{L}][\p{L} '.-]*$/u,
        "Use letters, spaces, apostrophes, periods, or hyphens in your name.",
      ),
    email: zod.email({ error: "Please enter a valid email address." }),
    password: zod
      .string()
      .min(8, "Password must be at least 8 characters long.")
      .regex(
        passwordPattern,
        "Use uppercase and lowercase letters, a number, and a special character (!@#$%^&*).",
      ),
    rePassword: zod.string().min(1, "Please confirm your password."),
    phone: zod
      .string()
      .regex(
        /^(?:\+20|0)?1[0125]\d{8}$/,
        "Enter a valid Egyptian mobile number, such as 01012345678.",
      ),
  })
  .superRefine(({ password, rePassword }, context) => {
    if (rePassword && password !== rePassword) {
      context.addIssue({
        code: "custom",
        path: ["rePassword"],
        message: "Passwords do not match.",
      });
    }
  });
