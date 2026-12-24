"use client";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function PasswordInput({ name = "password", placeholder = "Password" }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input name={name} type={show ? "text" : "password"} required minLength={6} placeholder={placeholder} className="w-full rounded-lg border border-black/15 bg-white px-3 py-2 pr-11" />
      <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-3 top-2.5 opacity-60">
        {show ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </div>
  );
}