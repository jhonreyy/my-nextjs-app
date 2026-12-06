"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const validUsername = "Jhonrey Dulay";
const validPassword = "123456789";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  function handleLogin() {
    if (!username || !password) {
      setError("Please enter both username and password.");
      return;
    }

    if (username !== validUsername) {
      setError("Incorrect username.");
      return;
    }

    if (password !== validPassword) {
      setError("Incorrect password.");
      return;
    }

    setError("");
    router.push("/profile");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <section className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-2xl font-bold text-slate-800">
          Login
        </h1>

        <div className="space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Username
            <input
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Password
            <input
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>

          <label className="flex items-center gap-2 text-sm text-slate-600">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={(event) => setShowPassword(event.target.checked)}
            />
            Show Password
          </label>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
            type="button"
            onClick={handleLogin}
          >
            Login
          </button>
        </div>
      </section>
    </main>
  );
}
