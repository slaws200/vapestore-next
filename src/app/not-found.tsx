import Link from "next/link";
import React from "react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-zinc-300 font-bold">Not Found</h1>
        <Link href="/" className="text-blue-600">
          &larr; Вернуться на главную
        </Link>
      </div>
    </div>
  );
}
