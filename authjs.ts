import { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { RegisterResponseType } from "./src/app/signup/SignUp.interface";

declare module "next-auth" {
  interface User {
    backendToken?: string;
  }

  interface Session {
    user: {
      backendToken?: string;
    } & NonNullable<DefaultSession["user"]>;
  }
}

import type { DefaultSession } from "next-auth";

export const authConfig: NextAuthConfig = {
  providers: [
    Credentials({
      name: "Medo",
      credentials: {
        email: {type: 'email'},
        password: {type: 'password'},
      },
      authorize: async function (credential) {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_URL}/api/v1/auth/signin`,
          {
            method: "post",
            headers: {
              "content-type": "application/json",
            },
            body: JSON.stringify(credential),
          },
        );
        const res: RegisterResponseType = await response.json();
        if (response.ok && res.token && res.user) {
          return { ...res.user, id: res.user.email, backendToken: res.token };
        }
        return null
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.backendToken = (user as typeof user & { backendToken?: string }).backendToken;
        token.name = user.name;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.backendToken = token.backendToken as string | undefined;
      return session;
    },
  },
  pages: {
    signIn: '/signin'
  }
};
