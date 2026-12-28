"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon, EyeIcon, EyeOffIcon } from "./Icons";

type Role = "resident" | "operator";

interface FormErrors {
  email?: string;
  password?: string;
}

export function LoginForm() {
  const [role, setRole] = useState<Role>("resident");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      next.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      next.email = "Please enter a valid email address.";
    }

    if (!password) {
      next.password = "Password is required.";
    } else if (password.length < 6) {
      next.password = "Password must be at least 6 characters.";
    }

    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedMessage(null);
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmittedMessage(
      `Form validated for ${role === "resident" ? "Resident" : "Hostel Operator"} login (${email.trim()}). Backend authentication API is not connected yet.`
    );
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Role Toggle */}
      <fieldset>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Account Type
        </legend>
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-stone-200 bg-stone-50 p-1">
          {(["resident", "operator"] as const).map((option) => {
            const active = role === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => setRole(option)}
                className={`rounded-lg py-2 text-sm font-semibold transition-all ${
                  active
                    ? "bg-white text-blue-800 shadow-xs ring-1 ring-stone-200"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {option === "resident" ? "Resident" : "Hostel Operator"}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Email Field */}
      <div>
        <label
          htmlFor="login-email"
          className="block text-sm font-medium text-slate-800"
        >
          Email address
        </label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          placeholder="you@hostel.edu"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "login-email-error" : undefined}
          className={`mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 ${
            errors.email ? "border-red-400 focus:border-red-500 focus:ring-red-500/20" : "border-stone-300"
          }`}
        />
        {errors.email && (
          <p id="login-email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
            {errors.email}
          </p>
        )}
      </div>

      {/* Password Field */}
      <div>
        <div className="flex items-center justify-between">
          <label
            htmlFor="login-password"
            className="block text-sm font-medium text-slate-800"
          >
            Password
          </label>
          <span className="text-xs text-slate-500">Min. 6 characters</span>
        </div>
        <div className="relative mt-1.5">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            placeholder="Enter your password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "login-password-error" : undefined}
            className={`block w-full rounded-xl border bg-white py-2.5 pl-3.5 pr-11 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 ${
              errors.password ? "border-red-400 focus:border-red-500 focus:ring-red-500/20" : "border-stone-300"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-xl text-slate-500 transition-colors hover:text-slate-800"
          >
            {showPassword ? (
              <EyeOffIcon className="h-4 w-4" />
            ) : (
              <EyeIcon className="h-4 w-4" />
            )}
          </button>
        </div>
        {errors.password && (
          <p id="login-password-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
            {errors.password}
          </p>
        )}
      </div>

      {/* Remember Me */}
      <div className="flex items-center justify-between">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-600">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="h-4 w-4 rounded border-stone-300 accent-blue-700"
          />
          <span>Remember me</span>
        </label>
        <Link
          href="/signup"
          className="text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800 hover:underline"
        >
          Need an account?
        </Link>
      </div>

      {/* Success / Preview Banner */}
      {submittedMessage && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50 p-3.5 text-xs leading-relaxed text-blue-900"
        >
          <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
          <span>{submittedMessage}</span>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-900/15 transition-all hover:bg-blue-800 active:scale-[0.99]"
      >
        Login as {role === "resident" ? "Resident" : "Operator"}
        <ArrowRightIcon className="h-4 w-4" />
      </button>
    </form>
  );
}
