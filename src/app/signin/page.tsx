"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import type { SignInFormType } from "./SignIn.interface";
import { signInSchema } from "./SignIn.zod";
import AuthRouteGuard from "../../components/AuthRouteGuard/AuthRouteGuard";
import { signIn } from "next-auth/react";

function GroceryCartIllustration() {
  return (
    <svg viewBox="0 0 640 420" role="img" aria-label="A shopping cart full of fresh groceries" className="h-full w-full">
      <defs>
        <linearGradient id="produce-bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#f6fff8" />
          <stop offset="1" stopColor="#fff2e9" />
        </linearGradient>
        <linearGradient id="basket" x1="0" x2="0.9" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#eaf3f5" />
        </linearGradient>
        <filter id="cart-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="12" stdDeviation="11" floodColor="#30443a" floodOpacity=".14" />
        </filter>
      </defs>
      <rect width="640" height="420" rx="22" fill="url(#produce-bg)" />
      <circle cx="540" cy="82" r="46" fill="#e2f7e9" />
      <path d="M510 122c15-37 47-58 91-62-12 39-42 61-91 62Zm-2 7c-1-37-19-61-51-73 0 39 17 64 51 73Z" fill="#71c66d" opacity=".8" />
      <ellipse cx="326" cy="351" rx="190" ry="20" fill="#dfeee6" />

      {/* Fresh produce */}
      <path d="M218 172c-21-39-30-68-16-88 23 18 31 44 16 88Zm30-8c-1-43 13-70 39-82 3 31-9 59-39 82Zm-48 13c-37-19-53-41-47-67 32 10 49 31 47 67Z" fill="#53b957" />
      <path d="M244 183c-4-43 4-71 24-83 13 31 7 59-24 83Z" fill="#86c943" />
      <path d="M293 143c-7-48 6-80 39-93 12 38 1 70-39 93Z" fill="#61bd4c" />
      <path d="M316 147c7-45 27-70 60-74 0 37-18 62-60 74Z" fill="#3cae50" />
      <path d="M382 161c0-40 14-65 42-74 4 33-9 58-42 74Z" fill="#58b652" />
      <path d="M405 168c19-38 42-56 71-51-12 33-34 51-71 51Z" fill="#77c449" />
      <ellipse cx="262" cy="205" rx="34" ry="40" fill="#f34239" />
      <path d="M261 168c-5-10-3-18 4-23 7 7 7 14 2 23Zm-4-9c-10-7-18-7-24-1 8 8 15 9 24 1Z" fill="#3da84e" />
      <ellipse cx="348" cy="203" rx="39" ry="44" fill="#ef453a" />
      <path d="M345 161c-4-9-2-16 5-22 7 8 7 15 1 22Zm4-7c10-8 18-8 24-2-7 9-15 10-24 2Z" fill="#45aa46" />
      <path d="M215 201c0-26 19-45 42-43 20 2 33 22 29 44-3 22-18 39-38 38-20-1-33-17-33-39Z" fill="#f5a623" />
      <path d="M306 176c-25-5-42 10-41 34 1 24 16 39 39 36 22-3 36-22 29-44-4-13-13-22-27-26Z" fill="#f8bd2c" />
      <ellipse cx="400" cy="208" rx="35" ry="39" fill="#8e55b9" />
      <path d="m395 167 8-18 8 19" fill="#44a94c" />
      <ellipse cx="465" cy="207" rx="34" ry="39" fill="#f04b3c" />
      <path d="m460 166 8-18 8 19" fill="#43a94b" />
      <path d="M284 222c-16 7-21 21-15 37 8 20 28 29 46 20 19-10 21-32 5-47-10-10-23-14-36-10Z" fill="#f18b24" />
      <ellipse cx="378" cy="243" rx="29" ry="26" fill="#f8bd2c" />
      <ellipse cx="436" cy="244" rx="31" ry="25" fill="#ed4d37" />

      {/* Cart handle and basket frame */}
      <g filter="url(#cart-shadow)" fill="none" stroke="#b9d1d9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M117 111h34l31 174c3 17 17 29 34 29h240" strokeWidth="13" />
        <path d="M165 151h366l-39 125c-5 16-19 27-36 27H193" strokeWidth="11" />
        <path d="m190 164 15 120m55-120 3 126m67-126-8 126m78-126-17 126m82-126-26 116M179 202h342m-331 42h317" strokeWidth="5" />
        <path d="M149 111h-33" stroke="#fa6647" strokeWidth="16" />
        <path d="M234 314 213 361m238-42 28 42" strokeWidth="10" />
      </g>
      <circle cx="214" cy="365" r="18" fill="#35485a" />
      <circle cx="214" cy="365" r="7" fill="#d8e5e8" />
      <circle cx="480" cy="365" r="18" fill="#35485a" />
      <circle cx="480" cy="365" r="7" fill="#d8e5e8" />
    </svg>
  );
}

function MailIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
}

function LockIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.8"><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>;
}

function PasswordVisibilityIcon({ visible }: { visible: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {!visible && <path d="m4 4 16 16" />}
    </svg>
  );
}

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormType>({
    defaultValues: { email: "", password: "" },
    resolver: zodResolver(signInSchema),
    mode: "all",
  });

  async function handleSignIn(data: SignInFormType) {
    const requestedDestination = new URLSearchParams(window.location.search).get("callbackUrl");
    const redirectTo = requestedDestination?.startsWith("/") && !requestedDestination.startsWith("//")
      ? requestedDestination
      : "/";
    const result = await signIn("credentials", { ...data, redirect: false, redirectTo });
    if (result?.error) {
      toast.error("Unable to sign in. Check your email and password and try again.");
      return;
    }
    window.dispatchEvent(new Event("account:changed"));
    window.dispatchEvent(new Event("wishlist:auth-changed"));
    window.dispatchEvent(new Event("cart:auth-changed"));
    router.push(result?.url ?? redirectTo);
  }

  return (
    <AuthRouteGuard mode="guest-only">
    <div className="mx-auto grid w-[calc(100%-32px)] max-w-310 items-center gap-9 py-10 sm:w-[calc(100%-48px)] sm:py-14 lg:min-h-190 lg:grid-cols-[1.05fr_.95fr] lg:gap-12 lg:py-16">
      <section className="mx-auto w-full max-w-147.5 text-center">
        <div className="overflow-hidden rounded-2xl bg-white shadow-[0_8px_24px_rgb(20_36_56/14%)]">
          <GroceryCartIllustration />
        </div>
        <h2 className="mx-auto mt-5 max-w-142.5 text-2xl font-bold leading-tight text-[#18273a] sm:text-3xl">FreshCart - Your One-Stop Shop for Fresh Products</h2>
        <p className="mx-auto mt-4 max-w-140 text-sm leading-6 text-[#697586] sm:text-base">Join thousands of happy customers who trust FreshCart for their daily grocery needs</p>
        <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-[#748092]">
          <span className="inline-flex items-center gap-2"><span className="text-[#10a957]">▣</span>Free Delivery</span>
          <span className="inline-flex items-center gap-2"><span className="text-[#10a957]">◈</span>Secure Payment</span>
          <span className="inline-flex items-center gap-2"><span className="text-[#10a957]">◷</span>24/7 Support</span>
        </div>
      </section>

      <section className="mx-auto w-full max-w-145 rounded-2xl bg-white px-6 py-8 shadow-[0_8px_24px_rgb(20_36_56/14%)] sm:px-10 sm:py-10">
        <header className="text-center">
          <Link href="/" className="text-3xl font-extrabold tracking-tight text-[#18273a]"><span className="text-[#10a957]">Fresh</span>Cart</Link>
          <h1 className="mt-4 text-2xl font-bold text-[#18273a]">Welcome Back!</h1>
          <p className="mt-2 text-sm text-[#697586]">Sign in to continue your fresh shopping experience</p>
        </header>

        <div className="mt-7 grid gap-3">
          <button type="button" className="flex cursor-pointer h-12 items-center justify-center gap-3 rounded-lg border border-[#dfe4e8] text-sm font-medium text-[#354255] transition-colors hover:bg-[#f8fafb]">
            <span className="text-lg font-bold text-[#e94235]">G</span>Continue with Google
          </button>
          <button type="button" className="flex cursor-pointer h-12 items-center justify-center gap-3 rounded-lg border border-[#dfe4e8] text-sm font-medium text-[#354255] transition-colors hover:bg-[#f8fafb]">
            <span className="grid h-4.5 w-4.5 place-items-center rounded-full bg-[#1877f2] text-xs font-bold text-white">f</span>Continue with Facebook
          </button>
        </div>

        <div className="my-6 flex items-center gap-3 text-[11px] font-medium text-[#8490a0]">
          <span className="h-px flex-1 bg-[#e8ebee]" />OR CONTINUE WITH EMAIL<span className="h-px flex-1 bg-[#e8ebee]" />
        </div>

        <form noValidate onSubmit={handleSubmit(handleSignIn)} className="space-y-5">
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#354255]">Email Address</label>
            <div className={`flex h-12 items-center gap-3 rounded-lg border px-4 text-[#9aa4b1] focus-within:border-[#10ae58] ${errors.email ? "border-[#ef4444]" : "border-[#dfe4e8]"}`}>
              <MailIcon />
              <input id="email" {...register("email")} type="email" autoComplete="email" placeholder="Enter your email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "signin-email-error" : undefined} className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7]" />
            </div>
            {errors.email?.message && <p id="signin-email-error" role="alert" className="mt-1 text-xs text-[#dc2626]">{errors.email.message}</p>}
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between gap-3">
              <label htmlFor="password" className="text-sm font-semibold text-[#354255]">Password</label>
              <Link href="/forgot-password" className="text-xs font-semibold text-[#0da957] hover:underline">Forgot Password?</Link>
            </div>
            <div className={`flex h-12 items-center gap-3 rounded-lg border px-4 text-[#9aa4b1] focus-within:border-[#10ae58] ${errors.password ? "border-[#ef4444]" : "border-[#dfe4e8]"}`}>
              <LockIcon />
              <input id="password" {...register("password")} type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "signin-password-error" : undefined} className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7]" />
              <button type="button" aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)} className="grid h-8 w-8 shrink-0 place-items-center rounded text-[#8490a0] hover:text-[#29384a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10ae58]">
                <PasswordVisibilityIcon visible={showPassword} />
              </button>
            </div>
            {errors.password?.message && <p id="signin-password-error" role="alert" className="mt-1 text-xs text-[#dc2626]">{errors.password.message}</p>}
          </div>
          <label className="flex items-center gap-2 text-xs text-[#566273]"><input type="checkbox" name="remember" className="h-4 w-4 accent-[#10ae58]" />Keep me signed in</label>
          <button type="submit" disabled={isSubmitting} className="h-12 w-full rounded-lg bg-[#10a957] text-sm font-bold text-white shadow-[0_4px_10px_rgb(16_169_87/20%)] transition-colors hover:bg-[#078e47] disabled:cursor-wait disabled:opacity-70">{isSubmitting ? "Signing In..." : "Sign In"}</button>
        </form>

        <p className="mt-6 border-t border-[#edf0f2] pt-6 text-center text-sm text-[#697586]">New to FreshCart? <Link href="/signup" className="font-semibold text-[#0da957] hover:underline">Create an account</Link></p>
        <div className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[10px] text-[#8490a0]">
          <span>♙ SSL Secured</span><span>♟ 50K+ Users</span><span>★ 4.9 Rating</span>
        </div>
      </section>
    </div>
    </AuthRouteGuard>
  );
}
