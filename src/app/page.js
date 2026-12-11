"use client";

import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("Hello World!");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-pink-600">
      <h1 className="text-3xl font-bold text-black">
        {message}
      </h1>

      <button
        onClick={() => setMessage("Welcome to Next.js!")}
        className="mt-5 bg-pink-600 text-black px-5 py-2 rounded"
      >
        Click Me
      </button>
    </div>
  );
}