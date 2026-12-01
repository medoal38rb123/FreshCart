"use client";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import type { RegisterFormType } from "./SignUp.interface";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "./SignUp.zod";
import { SignUpUser } from "./SignUp.api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import AuthRouteGuard from "../../components/AuthRouteGuard/AuthRouteGuard";

const benefits = [
  {
    icon: "★",
    title: "Premium Quality",
    description: "Premium quality products sourced from trusted suppliers.",
  },
  {
    icon: "▣",
    title: "Fast Delivery",
    description: "Same-day delivery available in most areas",
  },
  {
    icon: "◈",
    title: "Secure Shopping",
    description: "Your data and payments are completely secure",
  },
];

type Strength = {
  label: "Weak" | "Good" | "Strong";
  score: number;
};

function getStrength(password: string): Strength {
  const score = [
    password.length >= 8,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^a-zA-Z0-9]/.test(password),
  ].filter(Boolean).length;

  if (score >= 4) return { label: "Strong", score };
  if (score >= 2) return { label: "Good", score };
  return { label: "Weak", score };
}

const strengthColors: Record<Strength["label"], string> = {
  Weak: "bg-[#ef4444]",
  Good: "bg-[#f59e0b]",
  Strong: "bg-[#10a957]",
};

function PasswordVisibilityIcon({ visible }: { visible: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
      {!visible && <path d="m4 4 16 16" />}
    </svg>
  );
}

export default function SignUpPage() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const strength = getStrength(password);
  const [isLoading, setIsLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterFormType>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    resolver: zodResolver(registerSchema),
    mode: "all"
  });

  const router = useRouter()

async function handleRegister(data: RegisterFormType) {
  setIsLoading(true);

  try {
    await toast.promise(SignUpUser(data), {
      loading: "Creating your account...",
      success: (res) => {
        reset();
        router.push("/signin");
        return res;
      },
      error: (error) => error instanceof Error ? error.message : "Failed to create account.",
    });
  } catch {
    // The promise toast displays the API error message.
  } finally {
    setIsLoading(false);
  }
}

  const passwordRegistration = register("password");
  const confirmPasswordRegistration = register("rePassword");
  return (
    <AuthRouteGuard mode="guest-only">
    <div className="mx-auto grid w-[calc(100%-32px)] max-w-297.5 items-start gap-9 py-10 sm:w-[calc(100%-48px)] sm:py-14 lg:min-h-225 lg:grid-cols-[1.05fr_.95fr] lg:gap-10 lg:py-12">
      <section className="pt-2 lg:pt-0">
        <h1 className="text-3xl font-bold tracking-tight text-[#26384b] sm:text-4xl">
          Welcome to <span className="text-[#10a957]">FreshCart</span>
        </h1>
        <p className="mt-2 max-w-xl text-base leading-6 text-[#354255] sm:text-lg">
          Join thousands of happy customers who enjoy fresh groceries delivered
          right to their doorstep.
        </p>

        <ul className="mt-7 space-y-5 sm:mt-8 sm:space-y-6">
          {benefits.map((benefit) => (
            <li key={benefit.title} className="flex items-center gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#dff8e9] text-lg font-bold text-[#10a957]">
                {benefit.icon}
              </span>
              <span>
                <strong className="block text-sm font-semibold text-[#29384a] sm:text-base">
                  {benefit.title}
                </strong>
                <span className="mt-1 block text-xs leading-5 text-[#697586] sm:text-sm">
                  {benefit.description}
                </span>
              </span>
            </li>
          ))}
        </ul>

        <figure className="mt-8 rounded-lg border border-[#edf0f2] bg-white p-4 shadow-[0_2px_6px_rgb(20_36_56/6%)] sm:mt-9 sm:p-5">
          <figcaption className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid h-10 w-10 place-items-center rounded-full bg-[#dff5d8] text-xl"
            >
              👩🏻
            </span>
            <span>
              <span className="block text-sm font-medium text-[#354255]">
                Sarah Johnson
              </span>
              <span
                aria-label="5 out of 5 stars"
                className="text-lg leading-5 text-[#ffc107]"
              >
                ★★★★★
              </span>
            </span>
          </figcaption>
          <blockquote className="mt-3 text-sm italic leading-6 text-[#566273]">
            “FreshCart has transformed my shopping experience. The quality of
            the products is outstanding, and the delivery is always on time.
            Highly recommend!”
          </blockquote>
        </figure>
      </section>

      <section className="mx-auto w-full max-w-140 rounded-2xl bg-white px-5 py-7 shadow-[0_8px_24px_rgb(20_36_56/12%)] sm:px-8 sm:py-8 lg:px-6 xl:px-8">
        <header className="text-center">
          <h2 className="text-2xl font-bold text-[#26384b] sm:text-3xl">
            Create Your Account
          </h2>
          <p className="mt-1 text-sm text-[#697586]">
            Start your fresh journey with us today
          </p>
        </header>

        <div className="mt-7 grid grid-cols-2 gap-2">
          <button
            type="button"
            className="flex h-10 items-center justify-center gap-2 rounded-md border border-[#dfe4e8] text-sm font-semibold text-[#354255] transition-colors hover:bg-[#f8fafb]"
          >
            <span className="text-base font-bold text-[#e94235]">G</span>Google
          </button>
          <button
            type="button"
            className="flex h-10 items-center justify-center gap-2 rounded-md border border-[#dfe4e8] text-sm font-semibold text-[#354255] transition-colors hover:bg-[#f8fafb]"
          >
            <span className="grid h-4 w-4 place-items-center rounded-full bg-[#1877f2] text-[10px] font-bold text-white">
              f
            </span>
            Facebook
          </button>
        </div>

        <div className="my-6 flex items-center gap-3 text-xs text-[#697586]">
          <span className="h-px flex-1 bg-[#e8ebee]" />
          or
          <span className="h-px flex-1 bg-[#e8ebee]" />
        </div>

        <form noValidate onSubmit={handleSubmit(handleRegister)} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-[#354255]"
            >
              Name<span className="text-[#10a957]">*</span>
            </label>
            <input
              id="name"
              {...register("name")}
              type="text"
              autoComplete="name"
              placeholder="Ali"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={`h-10 w-full rounded-md border px-3 text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7] focus:border-[#10ae58] ${errors.name ? "border-[#ef4444]" : "border-[#dfe4e8]"}`}
            />
            {errors.name?.message && <p id="name-error" role="alert" className="mt-1 text-xs text-[#dc2626]">{errors.name.message}</p>}
          </div>
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-[#354255]"
            >
              Email<span className="text-[#10a957]">*</span>
            </label>
            <input
              id="email"
              {...register("email")}
              type="email"
              autoComplete="email"
              placeholder="ali@example.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={`h-10 w-full rounded-md border px-3 text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7] focus:border-[#10ae58] ${errors.email ? "border-[#ef4444]" : "border-[#dfe4e8]"}`}
            />
            {errors.email?.message && <p id="email-error" role="alert" className="mt-1 text-xs text-[#dc2626]">{errors.email.message}</p>}
          </div>
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-[#354255]"
            >
              Password<span className="text-[#10a957]">*</span>
            </label>
            <div className={`flex h-10 items-center rounded-md border pr-3 focus-within:border-[#10ae58] ${errors.password ? "border-[#ef4444]" : "border-[#dfe4e8]"}`}>
              <input
                id="password"
                {...passwordRegistration}
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                minLength={8}
                placeholder="create a strong password"
                aria-invalid={Boolean(errors.password)}
                aria-describedby={`password-strength password-requirement${errors.password ? " password-error" : ""}`}
                onChange={(event) => {
                  passwordRegistration.onChange(event);
                  setPassword(event.target.value);
                }}
                className="h-full min-w-0 flex-1 rounded-md bg-transparent px-3 text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7]"
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((visible) => !visible)}
                className="grid h-8 w-8 shrink-0 place-items-center rounded text-[#8490a0] hover:text-[#29384a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10ae58]"
              >
                <PasswordVisibilityIcon visible={showPassword} />
              </button>
            </div>
            <div
              id="password-strength"
              aria-live="polite"
              className="mt-2 flex items-center gap-2"
            >
              <span
                className="flex flex-1 gap-1"
                role="meter"
                aria-label="Password strength"
                aria-valuemin={0}
                aria-valuemax={4}
                aria-valuenow={strength.score}
              >
                {[0, 1, 2, 3].map((segment) => (
                  <span
                    key={segment}
                    className={`h-0.75 flex-1 rounded-full transition-colors ${password.length > 0 && segment < Math.max(strength.score, 1) ? strengthColors[strength.label] : "bg-[#e2e6e9]"}`}
                  />
                ))}
              </span>
              <span className="min-w-10 text-right text-xs text-[#697586]">
                {strength.label}
              </span>
            </div>
            <p
              id="password-requirement"
              className="mt-1 text-[11px] text-[#7b8794]"
            >
              Use at least 8 characters with uppercase and lowercase letters, a
              number, and a symbol.
            </p>
            {errors.password?.message && <p id="password-error" role="alert" className="mt-1 text-xs text-[#dc2626]">{errors.password.message}</p>}
          </div>
          <div>
            <label
              htmlFor="confirm-password"
              className="mb-2 block text-sm font-medium text-[#354255]"
            >
              Confirm Password<span className="text-[#10a957]">*</span>
            </label>
            <div className={`flex h-10 items-center rounded-md border pr-3 focus-within:border-[#10ae58] ${errors.rePassword ? "border-[#ef4444]" : "border-[#dfe4e8]"}`}>
              <input
                id="confirm-password"
                {...confirmPasswordRegistration}
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                minLength={8}
                placeholder="confirm your password"
                aria-invalid={Boolean(errors.rePassword)}
                aria-describedby={errors.rePassword ? "confirm-password-error" : undefined}
                className="h-full min-w-0 flex-1 rounded-md bg-transparent px-3 text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7]"
              />
              <button
                type="button"
                aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                aria-pressed={showConfirmPassword}
                onClick={() => setShowConfirmPassword((visible) => !visible)}
                className="grid h-8 w-8 shrink-0 place-items-center rounded text-[#8490a0] hover:text-[#29384a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10ae58]"
              >
                <PasswordVisibilityIcon visible={showConfirmPassword} />
              </button>
            </div>
            {errors.rePassword?.message && <p id="confirm-password-error" role="alert" className="mt-1 text-xs text-[#dc2626]">{errors.rePassword.message}</p>}
          </div>
          <div>
            <label
              htmlFor="phone"
              className="mb-2 block text-sm font-medium text-[#354255]"
            >
              Phone Number<span className="text-[#10a957]">*</span>
            </label>
            <input
              id="phone"
              {...register("phone")}
              type="tel"
              autoComplete="tel"
              placeholder="+20 101 234 5678"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              className={`h-10 w-full rounded-md border px-3 text-sm text-[#29384a] outline-none placeholder:text-[#a2abb7] focus:border-[#10ae58] ${errors.phone ? "border-[#ef4444]" : "border-[#dfe4e8]"}`}
            />
            {errors.phone?.message && <p id="phone-error" role="alert" className="mt-1 text-xs text-[#dc2626]">{errors.phone.message}</p>}
          </div>
          <label className="flex items-start gap-2 text-xs leading-5 text-[#354255]">
            <input
              type="checkbox"
              name="terms"
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#10ae58]"
            />
            <span>
              I agree to the{" "}
              <Link
                href="/support"
                className="font-medium text-[#0da957] hover:underline"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/support"
                className="font-medium text-[#0da957] hover:underline"
              >
                Privacy Policy
              </Link>{" "}
              <span className="text-[#10a957]">*</span>
            </span>
          </label>
          <button
          disabled={isLoading}
            type="submit"
            className="flex cursor-pointer h-11 w-full items-center justify-center gap-2 rounded-md bg-[#10a957] text-sm font-bold text-white transition-colors hover:bg-[#078e47]"
          >
            <span aria-hidden="true">♟</span>{isLoading ? "Creating account..." : "Create account"}
          </button>
        </form>

        <p className="mt-7 text-center text-sm text-[#697586]">
          Already have an account?{" "}
          <Link
            href="/signin"
            className="font-semibold text-[#0da957] hover:underline"
          >
            Sign In
          </Link>
        </p>
      </section>
    </div>
    </AuthRouteGuard>
  );
}
