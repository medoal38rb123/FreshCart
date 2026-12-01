import * as zod from "zod";

export const signInSchema = zod.object({
  email: zod.email({ error: "Please enter a valid email address." }),
  password: zod.string().min(1, "Please enter your password."),
});
