"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import toast from "react-hot-toast";
import { ResetPassword, SendResetCode, VerifyResetCode } from "./forgot-password.api";

type RecoveryStep = "email" | "code" | "password" | "done";

function RecoveryIllustration() {
  return (
    <div className="relative grid aspect-[1.47] place-items-center overflow-hidden rounded-2xl bg-[#effcf4]">
      <span className="absolute left-[5%] top-[8%] h-24 w-24 rounded-full bg-[#e2f9eb]" />
      <span className="absolute right-[13%] top-[17%] h-16 w-16 rounded-full bg-[#e2f9eb]" />
      <span className="absolute bottom-[11%] right-[7%] h-32 w-32 rounded-full bg-[#e2f9eb]" />
      <div className="relative flex items-center gap-3 sm:gap-5">
        <div className="grid h-14 w-14 -rotate-12 place-items-center rounded-xl bg-white text-[#16a34a] shadow-lg sm:h-16 sm:w-16">
          <MailIcon className="h-6 w-6" />
        </div>
        <div className="grid h-28 w-28 place-items-center rounded-4xl bg-white shadow-[0_12px_24px_rgb(26_74_48/12%)] sm:h-32 sm:w-32">
          <div className="grid h-20 w-20 place-items-center rounded-3xl bg-[#dcfce7] text-[#16a34a] sm:h-24 sm:w-24">
            <LockIcon className="h-10 w-10" />
          </div>
        </div>
        <div className="grid h-14 w-14 rotate-12 place-items-center rounded-xl bg-white text-[#16a34a] shadow-lg sm:h-16 sm:w-16">
          <ShieldIcon className="h-6 w-6" />
        </div>
      </div>
      <div className="absolute bottom-[23%] flex gap-2" aria-hidden="true">
        <span className="h-3 w-3 rounded-full bg-[#4ade80]" />
        <span className="h-3 w-3 rounded-full bg-[#22c55e]" />
        <span className="h-3 w-3 rounded-full bg-[#16a34a]" />
      </div>
    </div>
  );
}

function MailIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
}

function LockIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>;
}

function PasswordVisibilityIcon({ visible }: { visible: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" />{!visible && <path d="m4 4 16 16" />}</svg>;
}

function ShieldIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></svg>;
}

function ProgressSteps({ step }: { step: RecoveryStep }) {
  const current = step === "email" ? 0 : step === "code" ? 1 : 2;
  const icons = [<MailIcon key="email" />, <span key="key" aria-hidden="true">⌕</span>, <LockIcon key="lock" />];

  return (
    <ol aria-label="Password recovery progress" className="mx-auto flex w-full max-w-64 items-center justify-center">
      {icons.map((icon, index) => (
        <li key={index} className="flex flex-1 items-center last:flex-none">
          <span aria-current={index === current ? "step" : undefined} className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${index <= current ? "bg-[#16a34a] text-white ring-4 ring-[#dcfce7]" : "bg-[#f1f3f5] text-[#9aa4b2]"}`}>
            {icon}
          </span>
          {index < icons.length - 1 && <span className={`mx-2 h-px flex-1 ${index < current ? "bg-[#16a34a]" : "bg-[#dfe4e8]"}`} />}
        </li>
      ))}
    </ol>
  );
}

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [step, setStep] = useState<RecoveryStep>("email");
  const [email, setEmail] = useState("");
  const [resetCode, setResetCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function restartRecovery() {
    setStep("email");
    setEmail("");
    setResetCode("");
    setNewPassword("");
    setConfirmPassword("");
    setError("");
    setNotice("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");
    setIsSubmitting(true);

    try {
      if (step === "email") {
        const result = await SendResetCode({ email: email.trim() });
        setNotice(result.message || "If an account exists, a reset code has been sent.");
        toast.success(result.message || "Reset code sent to your email.");
        setStep("code");
      } else if (step === "code") {
        const result = await VerifyResetCode({ resetCode: resetCode.trim() });
        setNotice(result.message || "Your reset code has been verified.");
        setStep("password");
      } else if (step === "password") {
        if (newPassword !== confirmPassword) {
          setError("Your passwords do not match.");
          return;
        }
        if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/.test(newPassword)) {
          setError("Use at least 8 characters with uppercase and lowercase letters, a number, and a special character (!@#$%^&*).");
          return;
        }
        const result = await ResetPassword({ email: email.trim(), newPassword });
        setNotice(result.message || "Your password has been reset successfully.");
        setStep("done");
        toast.success(result.message || "Password changed successfully.");
        router.push("/signin");
      }
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto grid w-[calc(100%-32px)] max-w-285 items-center gap-9 py-10 sm:w-[calc(100%-48px)] sm:py-14 lg:min-h-190 lg:grid-cols-[1.05fr_.95fr] lg:gap-12 lg:py-16">
      <section className="mx-auto w-full max-w-147.5 text-center">
        <RecoveryIllustration />
        <h2 className="mt-5 text-2xl font-bold leading-tight text-[#18273a] sm:text-3xl">Reset Your Password</h2>
        <p className="mx-auto mt-4 max-w-140 text-sm leading-6 text-[#697586] sm:text-base">Don&apos;t worry, it happens to the best of us. We&apos;ll help you get back into your account in no time.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-[#748092]">
          <span className="inline-flex items-center gap-2"><MailIcon className="h-4 w-4 text-[#16a34a]" />Email Verification</span>
          <span className="inline-flex items-center gap-2"><ShieldIcon className="h-4 w-4 text-[#16a34a]" />Secure Reset</span>
          <span className="inline-flex items-center gap-2"><LockIcon className="h-4 w-4 text-[#16a34a]" />Encrypted</span>
        </div>
      </section>

      <section className="mx-auto w-full max-w-145 rounded-2xl bg-white px-6 py-8 shadow-[0_8px_24px_rgb(20_36_56/14%)] sm:px-10 sm:py-10">
        <header className="text-center">
          <Link href="/" className="text-3xl font-extrabold tracking-tight text-[#18273a]"><span className="text-[#10a957]">Fresh</span>Cart</Link>
          <h1 className="mt-4 text-2xl font-bold text-[#18273a]">{step === "done" ? "Password Reset" : step === "password" ? "Create New Password" : "Forgot Password?"}</h1>
          <p className="mt-2 text-sm text-[#697586]">{step === "email" ? "No worries, we’ll send you a reset code" : step === "code" ? "Enter the reset code sent to your email" : step === "password" ? "Choose a strong password for your account" : "Your password has been updated"}</p>
        </header>

        <div className="mt-8"><ProgressSteps step={step} /></div>

        {step !== "done" ? (
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            {step === "email" ? (
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#354255]">Email Address</label>
                <div className={`flex h-12 items-center gap-3 rounded-lg border px-4 text-[#9aa4b1] focus-within:border-[#10ae58] ${error ? "border-[#ef4444]" : "border-[#dfe4e8]"}`}>
                  <MailIcon />
                  <input id="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter your email address" className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7]" />
                </div>
              </div>
            ) : step === "code" ? (
              <div>
                <label htmlFor="resetCode" className="mb-2 block text-sm font-semibold text-[#354255]">Reset Code</label>
                <div className={`flex h-12 items-center gap-3 rounded-lg border px-4 text-[#9aa4b1] focus-within:border-[#10ae58] ${error ? "border-[#ef4444]" : "border-[#dfe4e8]"}`}>
                  <LockIcon />
                  <input id="resetCode" inputMode="numeric" autoComplete="one-time-code" required value={resetCode} onChange={(event) => setResetCode(event.target.value)} placeholder="Enter your reset code" className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7]" />
                </div>
                <p className="mt-2 text-xs text-[#697586]">Sent to {email}</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label htmlFor="newPassword" className="mb-2 block text-sm font-semibold text-[#354255]">New Password</label>
                  <div className={`flex h-12 items-center gap-3 rounded-lg border px-4 text-[#9aa4b1] focus-within:border-[#10ae58] ${error ? "border-[#ef4444]" : "border-[#dfe4e8]"}`}>
                    <LockIcon />
                    <input id="newPassword" type={showPassword ? "text" : "password"} autoComplete="new-password" required value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="Enter a new password" className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7]" />
                    <button type="button" aria-label={showPassword ? "Hide new password" : "Show new password"} aria-pressed={showPassword} onClick={() => setShowPassword((visible) => !visible)} className="grid h-8 w-8 shrink-0 place-items-center rounded text-[#8490a0] hover:text-[#29384a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10ae58]"><PasswordVisibilityIcon visible={showPassword} /></button>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-[#697586]">At least 8 characters, including uppercase and lowercase letters, a number, and a special character.</p>
                </div>
                <div>
                  <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-[#354255]">Confirm New Password</label>
                  <div className={`flex h-12 items-center gap-3 rounded-lg border px-4 text-[#9aa4b1] focus-within:border-[#10ae58] ${error ? "border-[#ef4444]" : "border-[#dfe4e8]"}`}>
                    <LockIcon />
                    <input id="confirmPassword" type={showConfirmPassword ? "text" : "password"} autoComplete="new-password" required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Re-enter your new password" className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7]" />
                    <button type="button" aria-label={showConfirmPassword ? "Hide confirmation password" : "Show confirmation password"} aria-pressed={showConfirmPassword} onClick={() => setShowConfirmPassword((visible) => !visible)} className="grid h-8 w-8 shrink-0 place-items-center rounded text-[#8490a0] hover:text-[#29384a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10ae58]"><PasswordVisibilityIcon visible={showConfirmPassword} /></button>
                  </div>
                </div>
              </div>
            )}
            {error && <p role="alert" className="text-sm text-[#dc2626]">{error}</p>}
            {notice && <p role="status" className="text-sm text-[#16803c]">{notice}</p>}
            <button type="submit" disabled={isSubmitting} className="h-12 w-full rounded-lg bg-[#16a34a] text-sm font-bold text-white shadow-[0_4px_10px_rgb(22_163_74/20%)] transition-colors hover:bg-[#12843d] disabled:cursor-wait disabled:opacity-70">
              {isSubmitting ? "Please wait..." : step === "email" ? "Send Reset Code" : step === "code" ? "Verify Reset Code" : "Reset Password"}
            </button>
            {step !== "email" && <button type="button" onClick={restartRecovery} className="w-full text-sm font-semibold text-[#16a34a] hover:underline">Forgot password? Start again</button>}
          </form>
        ) : (
          <div className="mt-8 text-center">
            <p role="status" className="text-sm leading-6 text-[#16803c]">{notice}</p>
            <p className="mt-3 text-sm text-[#697586]">Continue to sign in and access your account.</p>
            <Link href="/signin" className="mt-5 inline-flex h-12 w-full items-center justify-center rounded-lg bg-[#16a34a] text-sm font-bold text-white shadow-[0_4px_10px_rgb(22_163_74/20%)] transition-colors hover:bg-[#12843d]">Back to Sign In</Link>
          </div>
        )}

        {step !== "done" && <Link href="/signin" className="mt-6 flex items-center justify-center gap-2 text-sm font-semibold text-[#16a34a] hover:underline"><span aria-hidden="true">←</span>Back to Sign In</Link>}
        <p className="mt-8 border-t border-[#edf0f2] pt-6 text-center text-sm text-[#697586]">Remember your password? <Link href="/signin" className="font-semibold text-[#0da957] hover:underline">Sign In</Link></p>
      </section>
    </div>
  );
}
