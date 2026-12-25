import Link from "next/link";

export default function Page() {
  return <div className="page text-center"><h1>Unauthorized</h1><p className="mb-4">You do not have access to this page.</p><Link href="/" className="btn">Home</Link></div>;
}
