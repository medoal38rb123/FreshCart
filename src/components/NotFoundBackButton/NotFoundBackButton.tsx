"use client";

import { ArrowLeft2 } from "iconsax-reactjs";
import { useRouter } from "next/navigation";

export default function NotFoundBackButton() {
  const router = useRouter();
  return <button type="button" onClick={() => window.history.length > 1 ? router.back() : router.push("/")} className="inline-flex h-13 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 font-semibold text-[#29384a] shadow-sm transition hover:border-slate-300 hover:bg-slate-50"><ArrowLeft2 size={20} />Go Back</button>;
}
