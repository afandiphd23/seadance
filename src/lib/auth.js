import { PrismaAdapter } from "@next-auth/prisma-adapter";
import GoogleProvider from "next-auth/providers/google";
import { prisma } from "./prisma";
import config from "./config";

export const authOptions = {
  adapter: PrismaAdapter(prisma),
  secret: config.auth.secret || "fallback_secret_for_dev_only",
  session: {
    strategy: "jwt",
  },
  providers: [
    GoogleProvider({
      clientId: config.auth.google.clientId || "",
      clientSecret: config.auth.google.clientSecret || "",
      allowDangerousEmailAccountLinking: true,
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.credits = user.credits;
      }

      // Always fetch fresh credits from DB on every session check
      if (token?.id) {
        const freshUser = await prisma.user.findUnique({
          where: { id: token.id },
          select: { credits: true }
        });
        if (freshUser) {
          token.credits = freshUser.credits;
        }
      }

      return token;
    },


    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.user.credits = token.credits;
      }
      return session;
    },
  },
  debug: process.env.NODE_ENV === "development",
};



