"use client";
export default function Error({ reset }: { reset: () => void }) {
  return <div className="wrap py-28 text-center"><h1 className="text-3xl font-semibold">Something went wrong</h1><button className="btn mt-6" onClick={reset}>Try again</button></div>;
}
