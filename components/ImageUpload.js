"use client";
import { useState } from "react";
import toast from "react-hot-toast";

export default function ImageUpload({ name, initial = [], multiple = false }) {
  const [urls, setUrls] = useState(initial);
  const [busy, setBusy] = useState(false);

  async function upload(e) {
    const files = [...e.target.files];
    setBusy(true);
    try {
      const added = [];
      for (const file of files) {
        const body = new FormData();
        body.append("image", file);
        const res = await fetch("/api/upload", { method: "POST", body });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message);
        added.push(data.url);
      }
      setUrls((old) => (multiple ? [...old, ...added] : added));
    } catch (error) {
      toast.error(error.message);
    }
    setBusy(false);
  }

  return (
    <div className="space-y-2">
      <input type="file" accept="image/*" multiple={multiple} onChange={upload} className="w-full rounded-lg border bg-white p-2 text-sm" />
      {busy && <p className="animate-pulse text-sm">Uploading...</p>}
      <div className="flex flex-wrap gap-2">
        {urls.map((url) => <button type="button" key={url} title="Remove" onClick={() => setUrls(urls.filter((u) => u !== url))}><img src={url} alt="Uploaded" className="h-20 w-20 rounded object-cover" /></button>)}
      </div>
      <input type="hidden" name={name} value={urls.join(",")} />
    </div>
  );
}