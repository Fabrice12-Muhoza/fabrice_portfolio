import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-28 text-center">
      <p className="font-mono text-cyan">404 · route not found</p>
      <h1 className="mt-3 text-4xl font-semibold">This page isn&apos;t on the network</h1>
      <Link href="/" className="btn btn-primary mt-8">Return home</Link>
    </div>
  );
}
