"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import toast from "react-hot-toast";
import { changeMyPassword, updateMyProfile } from "../../app/profile/profile.api";
import { changePasswordSchema, profileSchema } from "../../app/profile/profile.zod";
import AddressManager from "../AddressManager/AddressManager";
import type { z } from "zod";
import { getSession } from "next-auth/react";
import { getBackendToken } from "@/src/lib/auth";

type Tab = "addresses" | "settings";
type Account = { name: string; email: string; phone: string; id: string; role: string };
const emptyAccount: Account = { name: "", email: "", phone: "", id: "", role: "User" };

function UserIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7"><circle cx="12" cy="8" r="3.5" /><path d="M5 21v-1a7 7 0 0 1 14 0v1H5Z" /></svg>;
}
function LocationIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6"><path d="M12 2a8 8 0 0 0-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" /></svg>;
}
function SettingsIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.2 1-1.5 2.6-1.5-.5a8 8 0 0 1-1.7 1l-.3 1.6h-3l-.3-1.6a8 8 0 0 1-1.7-1l-1.5.5-1.5-2.6 1.2-1a8 8 0 0 1 0-2l-1.2-1 1.5-2.6 1.5.5a8 8 0 0 1 1.7-1l.3-1.6h3l.3 1.6a8 8 0 0 1 1.7 1l1.5-.5 1.5 2.6-1.2 1a8 8 0 0 1 0 2Z" /></svg>;
}
function EyeIcon({ visible }: { visible: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" />{!visible && <path d="m4 4 16 16" />}</svg>;
}
function ProfileDetailIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><circle cx="12" cy="7.5" r="3.5"/><path d="M5 20v-1a7 7 0 0 1 14 0v1H5Z"/></svg>;
}
function LockIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3h-2V7a2 2 0 1 0-4 0v3H8Z"/></svg>;
}
function SaveIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d="M4 3h13l3 3v15H4V3Zm3 2v5h9V5H7Zm1 9v5h8v-5H8Zm1-8h2v3H9V6Z"/></svg>;
}
function PasswordField({ id, label, registration, visible, onToggle, autoComplete, error }: {
  id: string; label: string; registration: UseFormRegisterReturn; visible: boolean; onToggle: () => void; autoComplete: string; error?: string;
}) {
  return <div>
    <label htmlFor={id} className="mb-2 block text-sm font-semibold text-[#354255]">{label}</label>
    <div className="flex h-12 items-center rounded-lg border border-[#e3e8ed] px-4 transition-shadow focus-within:border-[#10ae58] focus-within:shadow-[0_0_0_3px_rgb(16_169_87/10%)]">
      <input id={id} {...registration} type={visible ? "text" : "password"} autoComplete={autoComplete} placeholder={`Enter your ${label.toLowerCase()}`} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7]" />
      <button type="button" aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`} aria-pressed={visible} onClick={onToggle} className="grid h-8 w-8 place-items-center text-[#8490a0] hover:text-[#29384a]"><EyeIcon visible={visible} /></button>
    </div>
    {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-[#dc2626]">{error}</p>}
  </div>;
}

export default function ProfileSettings() {
  const pathname = usePathname();
  const tab: Tab = pathname.endsWith("/settings") ? "settings" : "addresses";
  const [account, setAccount] = useState(emptyAccount);
  const [visible, setVisible] = useState({ current: false, next: false, confirm: false });
  const profileForm = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: "", email: "", phone: "" },
    mode: "onSubmit",
  });
  const passwordForm = useForm<z.infer<typeof changePasswordSchema>>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { currentPassword: "", password: "", passwordConfirm: "" },
    mode: "onSubmit",
  });

  useEffect(() => {
    const syncAccount = () => {
      void getSession().then((session) => {
        const current = { ...emptyAccount, name: session?.user?.name ?? "", email: session?.user?.email ?? "" };
        setAccount(current);
        profileForm.reset({ name: current.name, email: current.email, phone: current.phone });
      });
    };
    syncAccount();
    window.addEventListener("account:changed", syncAccount);
    window.addEventListener("storage", syncAccount);
    return () => {
      window.removeEventListener("account:changed", syncAccount);
      window.removeEventListener("storage", syncAccount);
    };
  }, [profileForm]);

  async function submitProfile(values: z.infer<typeof profileSchema>) {
    try {
      const token = await getBackendToken();
      if (!token) throw new Error("Please sign in to update your account.");
      const result = await updateMyProfile(token, values);
      const updated = result.user ?? result.data?.user ?? {};
      const nextAccount = { ...account, ...values, ...Object.fromEntries(Object.entries(updated).filter(([, value]) => typeof value === "string")) } as Account;
      setAccount(nextAccount);
      profileForm.reset({ name: nextAccount.name, email: nextAccount.email, phone: nextAccount.phone });
      window.dispatchEvent(new Event("account:changed"));
      toast.success("Profile updated successfully.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to update your profile.");
    }
  }

  async function submitPassword(values: z.infer<typeof changePasswordSchema>) {
    try {
      const token = await getBackendToken();
      if (!token) throw new Error("Please sign in to update your account.");
      const result = await changeMyPassword(token, {
        currentPassword: values.currentPassword,
        password: values.password,
        rePassword: values.passwordConfirm,
      });
      passwordForm.reset();
      toast.success(result.message || "Password changed successfully.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to change your password.");
    }
  }

  const inputClass = "h-12 w-full rounded-lg border border-[#e3e8ed] px-4 text-sm text-[#29384a] outline-none transition-shadow placeholder:text-[#a2abb7] focus:border-[#10ae58] focus:shadow-[0_0_0_3px_rgb(16_169_87/10%)]";
  return <>
    <section className="bg-linear-to-r from-[#10a94f] to-[#37d978] text-white">
      <div className="mx-auto w-[calc(100%-32px)] max-w-360 py-8 sm:w-[calc(100%-48px)] sm:py-10">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-white/80 sm:text-sm"><Link href="/" className="hover:text-white">Home</Link><span aria-hidden="true">/</span><span>My Account</span></nav>
        <div className="flex items-center gap-4"><span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/20 shadow-sm"><UserIcon /></span><div><h1 className="text-3xl font-bold sm:text-4xl">My Account</h1><p className="mt-1 text-sm text-white/85 sm:text-base">Manage your addresses and account settings</p></div></div>
      </div>
    </section>
    <section className="mx-auto grid min-h-[55vh] w-[calc(100%-32px)] max-w-360 gap-7 py-8 sm:w-[calc(100%-48px)] sm:py-9 lg:grid-cols-[290px_minmax(0,1fr)] lg:gap-8">
      <aside className="h-fit overflow-hidden rounded-2xl border border-[#e9edf0] bg-white shadow-[0_2px_6px_rgb(20_36_56/6%)]">
        <h2 className="border-b border-[#edf0f2] px-5 py-4 text-base font-bold text-[#263548]">My Account</h2>
        <nav aria-label="Account settings" className="space-y-1 p-2">
          <Link href="/profile/addresses" aria-current={tab === "addresses" ? "page" : undefined} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium ${tab === "addresses" ? "bg-[#effbf3] text-[#15944a]" : "text-[#536174] hover:bg-[#f6f8f9]"}`}><span className={`grid h-9 w-9 place-items-center rounded-lg ${tab === "addresses" ? "bg-[#10b85c] text-white" : "bg-[#f1f3f5] text-[#748092]"}`}><LocationIcon /></span><span className="flex-1">My Addresses</span><span aria-hidden="true">›</span></Link>
          <Link href="/profile/settings" aria-current={tab === "settings" ? "page" : undefined} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium ${tab === "settings" ? "bg-[#effbf3] text-[#15944a]" : "text-[#536174] hover:bg-[#f6f8f9]"}`}><span className={`grid h-9 w-9 place-items-center rounded-lg ${tab === "settings" ? "bg-[#10b85c] text-white" : "bg-[#f1f3f5] text-[#748092]"}`}><SettingsIcon /></span><span className="flex-1">Settings</span><span aria-hidden="true">›</span></Link>
        </nav>
      </aside>

      {tab === "settings" ? <main className="min-w-0 space-y-5">
        <header className="mb-5"><h2 className="text-xl font-bold text-[#263548]">Account Settings</h2><p className="mt-1 text-sm text-[#84909e]">Update your profile information and change your password</p></header>
        <form onSubmit={profileForm.handleSubmit(submitProfile)} className="overflow-hidden rounded-2xl border border-[#edf0f2] bg-white shadow-[0_2px_6px_rgb(20_36_56/6%)]">
          <div className="p-5 sm:p-6 lg:p-7">
          <div className="mb-5 flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#e0fae9] text-[#13a653]"><ProfileDetailIcon /></span><div><h3 className="text-base font-bold text-[#263548]">Profile Information</h3><p className="mt-0.5 text-xs text-[#84909e]">Update your personal details</p></div></div>
          <div className="grid gap-4">
            <label className="text-sm font-medium text-[#354255]">Full Name<input {...profileForm.register("name")} aria-invalid={Boolean(profileForm.formState.errors.name)} aria-describedby={profileForm.formState.errors.name ? "profile-name-error" : undefined} placeholder="Enter your full name" autoComplete="name" className={`${inputClass} mt-2 font-normal ${profileForm.formState.errors.name ? "border-[#dc2626]" : ""}`} />{profileForm.formState.errors.name?.message && <span id="profile-name-error" role="alert" className="mt-1.5 block text-xs text-[#dc2626]">{profileForm.formState.errors.name.message}</span>}</label>
            <label className="text-sm font-medium text-[#354255]">Email Address<input {...profileForm.register("email")} type="email" aria-invalid={Boolean(profileForm.formState.errors.email)} aria-describedby={profileForm.formState.errors.email ? "profile-email-error" : undefined} placeholder="Enter your email" autoComplete="email" className={`${inputClass} mt-2 font-normal ${profileForm.formState.errors.email ? "border-[#dc2626]" : ""}`} />{profileForm.formState.errors.email?.message && <span id="profile-email-error" role="alert" className="mt-1.5 block text-xs text-[#dc2626]">{profileForm.formState.errors.email.message}</span>}</label>
            <label className="text-sm font-medium text-[#354255]">Phone Number<input {...profileForm.register("phone")} aria-invalid={Boolean(profileForm.formState.errors.phone)} aria-describedby={profileForm.formState.errors.phone ? "profile-phone-error" : undefined} placeholder="01xxxxxxxxx" autoComplete="tel" className={`${inputClass} mt-2 font-normal ${profileForm.formState.errors.phone ? "border-[#dc2626]" : ""}`} />{profileForm.formState.errors.phone?.message && <span id="profile-phone-error" role="alert" className="mt-1.5 block text-xs text-[#dc2626]">{profileForm.formState.errors.phone.message}</span>}</label>
          </div>
          <button type="submit" disabled={profileForm.formState.isSubmitting} className="mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-[#10a957] px-5 text-sm font-semibold text-white shadow-[0_5px_12px_rgb(16_169_87/28%)] transition-all hover:-translate-y-0.5 hover:bg-[#078e47] hover:shadow-[0_7px_16px_rgb(16_169_87/34%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10a957] disabled:cursor-wait disabled:opacity-60"><SaveIcon />{profileForm.formState.isSubmitting ? "Saving..." : "Save Changes"}</button>
          </div>
          <section className="border-t border-[#edf0f2] bg-[#f8fafb] px-5 py-5 sm:px-6 lg:px-7">
            <h3 className="text-sm font-bold text-[#263548]">Account Information</h3>
            <div className="mt-4 grid gap-3 text-xs sm:grid-cols-2"><div className="flex min-w-0 items-center justify-between gap-4 sm:col-span-2"><span className="shrink-0 text-[#84909e]">User ID</span><span className="truncate text-right font-medium text-[#647286]">{account.id || "Not available"}</span></div><div className="flex items-center justify-between gap-4 sm:col-span-2"><span className="text-[#84909e]">Role</span><span className="rounded-md bg-[#ddf9e8] px-2.5 py-1 font-semibold capitalize text-[#15944a]">{account.role}</span></div></div>
          </section>
        </form>

        <form onSubmit={passwordForm.handleSubmit(submitPassword)} className="rounded-2xl border border-[#edf0f2] bg-white p-5 shadow-[0_2px_6px_rgb(20_36_56/5%)] sm:p-6">
          <div className="mb-5 flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#fff2c8] text-[#ed9000]"><LockIcon /></span><div><h3 className="text-base font-bold text-[#263548]">Change Password</h3><p className="mt-0.5 text-xs text-[#84909e]">Update your account password</p></div></div>
          <div className="grid gap-4">
            <PasswordField id="currentPassword" label="Current Password" registration={passwordForm.register("currentPassword")} visible={visible.current} onToggle={() => setVisible({ ...visible, current: !visible.current })} autoComplete="current-password" error={passwordForm.formState.errors.currentPassword?.message} />
            <PasswordField id="newPassword" label="New Password" registration={passwordForm.register("password")} visible={visible.next} onToggle={() => setVisible({ ...visible, next: !visible.next })} autoComplete="new-password" error={passwordForm.formState.errors.password?.message} />
            <PasswordField id="confirmNewPassword" label="Confirm New Password" registration={passwordForm.register("passwordConfirm")} visible={visible.confirm} onToggle={() => setVisible({ ...visible, confirm: !visible.confirm })} autoComplete="new-password" error={passwordForm.formState.errors.passwordConfirm?.message} />
          </div>
          <p className="mt-1 text-xs text-[#84909e]">Must be at least 6 characters</p>
          <button type="submit" disabled={passwordForm.formState.isSubmitting} className="mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-[#ed8500] px-5 text-sm font-semibold text-white shadow-[0_5px_12px_rgb(237_133_0/28%)] transition-all hover:-translate-y-0.5 hover:bg-[#d97400] hover:shadow-[0_7px_16px_rgb(237_133_0/34%)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ed8500] disabled:cursor-wait disabled:opacity-60"><LockIcon />{passwordForm.formState.isSubmitting ? "Changing..." : "Change Password"}</button>
        </form>
      </main> : <AddressManager />}
    </section>
  </>;
}
