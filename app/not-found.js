import Link from "next/link";

export default function NotFound() {
  return <div className="page text-center"><h1>404: Page not found</h1><Link href="/" className="btn">Home</Link></div>;
}
