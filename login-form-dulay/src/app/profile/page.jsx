"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-100 p-6">
      <Image
        className="rounded-full"
        src="/profile.jpg"
        alt="Profile"
        width={160}
        height={160}
      />
      <p className="text-2xl font-semibold text-slate-800">Welcome to your profile!</p>
      <button
        className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        type="button"
        onClick={() => router.back()}
      >
        Back to Login
      </button>
    </main>
  );
}
