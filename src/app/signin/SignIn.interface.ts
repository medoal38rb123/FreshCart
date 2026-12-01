import * as zod from "zod";
import { signInSchema } from "./SignIn.zod";

export type SignInFormType = zod.infer<typeof signInSchema>;

export interface SignInResponseType {
  message: string;
  statusMsg?: string;
  token?: string;
  user?: {
    name: string;
    email: string;
    role: string;
    id?: string;
    _id?: string;
  };
  data?: {
    token?: string;
    user?: {
      name: string;
      email: string;
      role: string;
      id?: string;
      _id?: string;
    };
  };
}
