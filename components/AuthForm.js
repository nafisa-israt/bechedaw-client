"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import PasswordInput from "./PasswordInput";

const field = "w-full rounded-lg border border-black/15 bg-white px-3 py-2";

export default function AuthForm({ mode }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const isRegister = mode === "register";

  async function handleSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setLoading(true);
    const { error } = isRegister
      ? await authClient.signUp.email(data)
      : await authClient.signIn.email(data);
    setLoading(false);
    if (error) return toast.error(error.message || "Something went wrong");
    toast.success(isRegister ? "Account created" : "Logged in");
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
window.location.href = "/";
    window.location.href = "/";
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-12 max-w-md space-y-4 px-4">
      <h1 className="text-3xl font-bold">{isRegister ? "Create account" : "Login"}</h1>
      {isRegister && (
        <>
          <input name="name" required placeholder="Full name" className={field} />
          <input name="image" type="url" required placeholder="Profile image URL" className={field} />
        </>
      )}
      <input name="email" type="email" required placeholder="Email" className={field} />
      <PasswordInput />
{!isRegister && <Link href="/forgot-password" className="block text-right text-sm text-brand">Forgot password?</Link>}
      {isRegister && (
        <select name="role" className={field}>
          <option value="user">I want to Buy</option>
          <option value="seller">I want to Sell</option>
        </select>
      )}
      <button disabled={loading} className="w-full rounded-lg bg-brand py-2.5 text-white disabled:opacity-60">
        {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
      </button>
      <Link href={isRegister ? "/login" : "/register"} className="block text-center text-sm text-brand">
        {isRegister ? "Already have an account? Login" : "New here? Register"}
      </Link>
    </form>
  );
}