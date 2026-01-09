"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="p-4 flex gap-4 bg-gray-100 text-lg text-violet-100 dark:bg-gray-900  justify-between">
      <h1>Notes App</h1>
      <Link href="/login">Login</Link>
    </nav>
  );
}
