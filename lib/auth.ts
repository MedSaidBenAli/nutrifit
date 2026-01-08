import { PrismaAdapter } from "@next-auth/prisma-adapter";
import type { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import prisma from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "database",
  },
  providers: [
    Credentials({
      name: "Demo",
      credentials: {
        email: { label: "Email", type: "email", value: "demo@nutrifit.ai" },
        password: { label: "Code", type: "password", placeholder: "demo" },
      },
      async authorize(credentials) {
        const email = credentials?.email?.toString().toLowerCase();
        const password = credentials?.password;
        if (!email || !password) return null;
        // Demo auth only; replace with Supabase/NextAuth email or OAuth providers in production.
        if (email !== "demo@nutrifit.ai" || password !== "demo") return null;

        const user = await prisma.user.upsert({
          where: { email },
          update: {},
          create: {
            email,
            name: "Demo User",
            role: "demo",
            id: "user_demo",
          },
        });
        return user;
      },
    }),
  ],
  pages: {
    signIn: "/auth/signin",
  },
};
