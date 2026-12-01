import { authConfig } from "@/authjs";
import NextAuth from "next-auth";

const {handlers:{GET, POST}} = NextAuth(authConfig)
export {GET, POST}