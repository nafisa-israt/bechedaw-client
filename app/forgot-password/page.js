"use client";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function Page() {
  async function submit(e) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    const { error } = await authClient.requestPasswordReset({ email, redirectTo: "/reset-password" });
    error ? toast.error(error.message || "Could not send email") : toast.success("If this email exists, a reset link was sent");
  }
  return (
    <form onSubmit={submit} className="page space-y-4">
      <h1>Forgot password</h1>
      <input name="email" type="email" required placeholder="Your email" className="w-full rounded-lg border bg-white px-3 py-2" />
      <button className="btn btn-fill">Send reset link</button>
    </form>
  );
}