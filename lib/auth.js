import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { APIError, createAuthMiddleware } from "better-auth/api";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import nodemailer from "nodemailer";

const client = new MongoClient(process.env.MONGODB_URI);
const mailer = nodemailer.createTransport({ service: "gmail", auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS } });

export const auth = betterAuth({
  database: mongodbAdapter(client.db("bechedaw")),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
    sendResetPassword: async ({ user, url }) => {
      await mailer.sendMail({ from: process.env.EMAIL_USER, to: user.email, subject: "Reset your Bechedaw password", text: `Open this link to set a new password:\n${url}` });
    },
  },
  user: {
    modelName: "users",
    additionalFields: {
      role: { type: "string", defaultValue: "user" },
      sellerStatus: { type: "string", required: false, input: false },
    },
  },
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (!["/sign-up/email", "/reset-password", "/change-password"].includes(ctx.path)) return;
      const password = ctx.body?.password || ctx.body?.newPassword || "";
      if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
        throw new APIError("BAD_REQUEST", { message: "Password needs an uppercase and a lowercase letter" });
      }
    }),
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const role = user.role === "seller" ? "seller" : "user";
          return { data: { ...user, role, sellerStatus: role === "seller" ? "pending" : null } };
        },
      },
      update: { before: async (data) => { if ("role" in data) return false; } },
    },
  },
  plugins: [jwt({ jwt: { definePayload: ({ user }) => ({ id: user.id, role: user.role, sellerStatus: user.sellerStatus }) } })],
});