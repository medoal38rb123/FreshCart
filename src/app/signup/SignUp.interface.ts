import * as zod from "zod"
import { registerSchema } from "./SignUp.zod"

export type RegisterFormType = zod.infer<typeof registerSchema>

export interface RegisterResponseType {
  message: string
  statusMsg?: "fail"
  user: User
  token: string
}

export interface User {
  name: string
  email: string
  role: string
}
