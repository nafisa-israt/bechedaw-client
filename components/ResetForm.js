"use client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import PasswordInput from "./PasswordInput";

export default function ResetForm({ token }) {
  const router = useRouter();
  async function submit(e) {
    e.preventDefault();
    const newPassword = new FormData(e.currentTarget).get("newPassword");
    const { error } = await authClient.resetPassword({ newPassword, token });
    if (error) return toast.error(error.message || "Link is invalid or expired");
    toast.success("Password changed");
    router.push("/login");
  }
  return (
    <form onSubmit={submit} className="page space-y-4">
      <h1>New password</h1>
      <PasswordInput name="newPassword" placeholder="New password" />
      <button className="btn btn-fill">Save password</button>
    </form>
  );
}