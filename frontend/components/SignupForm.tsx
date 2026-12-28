"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRightIcon,
  BuildingIcon,
  CheckCircleIcon,
  EyeIcon,
  EyeOffIcon,
  UsersIcon,
} from "./Icons";

type Role = "resident" | "operator";

interface FormValues {
  // Resident
  fullName: string;
  email: string;
  mobileNumber: string;
  // Hostel Operator
  operatorName: string;
  hostelName: string;
  hostelEmail: string;
  hostelContactNumber: string;
  address: string;
  // Shared
  password: string;
  confirmPassword: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: "",
  email: "",
  mobileNumber: "",
  operatorName: "",
  hostelName: "",
  hostelEmail: "",
  hostelContactNumber: "",
  address: "",
  password: "",
  confirmPassword: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function SignupForm() {
  const searchParams = useSearchParams();
  const roleParam = searchParams.get("role");
  const initialRole: Role | null =
    roleParam === "resident" || roleParam === "operator" ? roleParam : null;

  const [role, setRole] = useState<Role | null>(initialRole);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedMessage) {
      setSubmittedMessage(null);
    }
  };

  const selectRole = (selected: Role) => {
    setRole(selected);
    setErrors({});
    setSubmittedMessage(null);
  };

  const validate = (selectedRole: Role): FormErrors => {
    const next: FormErrors = {};

    if (selectedRole === "resident") {
      if (!values.fullName.trim()) {
        next.fullName = "Full name is required.";
      }

      if (!values.email.trim()) {
        next.email = "Email address is required.";
      } else if (!EMAIL_RE.test(values.email.trim())) {
        next.email = "Please enter a valid email address.";
      }

      if (!values.mobileNumber.trim()) {
        next.mobileNumber = "Mobile number is required.";
      } else if (!isValidPhone(values.mobileNumber)) {
        next.mobileNumber = "Enter a valid mobile number (10–15 digits).";
      }
    } else {
      if (!values.operatorName.trim()) {
        next.operatorName = "Operator name is required.";
      }

      if (!values.hostelName.trim()) {
        next.hostelName = "Hostel name is required.";
      }

      if (!values.hostelEmail.trim()) {
        next.hostelEmail = "Hostel email is required.";
      } else if (!EMAIL_RE.test(values.hostelEmail.trim())) {
        next.hostelEmail = "Please enter a valid email address.";
      }

      if (!values.hostelContactNumber.trim()) {
        next.hostelContactNumber = "Hostel contact number is required.";
      } else if (!isValidPhone(values.hostelContactNumber)) {
        next.hostelContactNumber = "Enter a valid contact number (10–15 digits).";
      }

      if (!values.address.trim()) {
        next.address = "Hostel address is required.";
      } else if (values.address.trim().length < 8) {
        next.address = "Please enter a complete hostel address.";
      }
    }

    if (!values.password) {
      next.password = "Password is required.";
    } else if (values.password.length < 8) {
      next.password = "Password must be at least 8 characters.";
    }

    if (!values.confirmPassword) {
      next.confirmPassword = "Please confirm your password.";
    } else if (values.confirmPassword !== values.password) {
      next.confirmPassword = "Passwords do not match.";
    }

    return next;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!role) return;

    setSubmittedMessage(null);
    const nextErrors = validate(role);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (role === "resident") {
      setSubmittedMessage(
        `Resident account validated for ${values.fullName.trim()} (${values.email.trim()}). Backend signup API is not connected yet.`
      );
    } else {
      setSubmittedMessage(
        `Hostel Operator account validated for ${values.operatorName.trim()} — ${values.hostelName.trim()} (${values.hostelEmail.trim()}). Backend signup API is not connected yet.`
      );
    }
  };

  const inputClass = (hasError: boolean) =>
    `mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
        : "border-stone-300"
    }`;

  // Step 1: Role Selection
  if (!role) {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-700 text-[11px] font-bold text-white">
            1
          </span>
          <span>Step 1 of 2 · Select your role</span>
        </div>

        <div className="grid gap-3.5 pt-1">
          <button
            type="button"
            onClick={() => selectRole("resident")}
            className="group flex w-full items-start gap-4 rounded-2xl border border-stone-200 bg-white/90 p-5 text-left shadow-xs transition-all hover:border-blue-500 hover:bg-blue-50/60 hover:shadow-md hover:shadow-blue-900/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
              <UsersIcon className="h-6 w-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2">
                <span className="text-base font-bold text-slate-900">
                  Resident
                </span>
                <ArrowRightIcon className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700" />
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-slate-600">
                Submit room maintenance complaints and track live repair status
                from Open to Resolved.
              </span>
              <span className="mt-2.5 block font-mono text-[11px] text-slate-500">
                Full name · Email · Mobile number · Password
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => selectRole("operator")}
            className="group flex w-full items-start gap-4 rounded-2xl border border-stone-200 bg-white/90 p-5 text-left shadow-xs transition-all hover:border-blue-500 hover:bg-blue-50/60 hover:shadow-md hover:shadow-blue-900/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0a122a] text-blue-300 transition-colors group-hover:bg-blue-700 group-hover:text-white">
              <BuildingIcon className="h-6 w-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2">
                <span className="text-base font-bold text-slate-900">
                  Hostel Operator
                </span>
                <ArrowRightIcon className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700" />
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-slate-600">
                Register your hostel, review incoming resident complaints, and
                update repair statuses.
              </span>
              <span className="mt-2.5 block font-mono text-[11px] text-slate-500">
                Operator &amp; Hostel details · Contact · Address · Password
              </span>
            </span>
          </button>
        </div>
      </div>
    );
  }

  const isResident = role === "resident";

  // Step 2: Role-Specific Registration Form
  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Step Header & Change Role */}
      <div className="flex items-center justify-between gap-3 border-b border-stone-200 pb-3.5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-700 text-[11px] font-bold text-white">
            2
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-800">
            {isResident ? "Resident Details" : "Hostel Operator Details"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setRole(null);
            setErrors({});
            setSubmittedMessage(null);
          }}
          className="text-xs font-semibold text-blue-700 transition-colors hover:text-blue-800 hover:underline"
        >
          ← Change role
        </button>
      </div>

      {isResident ? (
        <>
          {/* Resident: Full Name */}
          <div>
            <label
              htmlFor="resident-full-name"
              className="block text-sm font-medium text-slate-800"
            >
              Full name
            </label>
            <input
              id="resident-full-name"
              name="fullName"
              type="text"
              autoComplete="name"
              value={values.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              placeholder="e.g., Ananya Rao"
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "resident-full-name-error" : undefined}
              className={inputClass(Boolean(errors.fullName))}
            />
            {errors.fullName && (
              <p
                id="resident-full-name-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Resident: Email & Mobile Number */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="resident-email"
                className="block text-sm font-medium text-slate-800"
              >
                Email
              </label>
              <input
                id="resident-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "resident-email-error" : undefined}
                className={inputClass(Boolean(errors.email))}
              />
              {errors.email && (
                <p
                  id="resident-email-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="resident-mobile"
                className="block text-sm font-medium text-slate-800"
              >
                Mobile number
              </label>
              <input
                id="resident-mobile"
                name="mobileNumber"
                type="tel"
                autoComplete="tel"
                value={values.mobileNumber}
                onChange={(e) => updateField("mobileNumber", e.target.value)}
                placeholder="+91 98765 43210"
                aria-invalid={Boolean(errors.mobileNumber)}
                aria-describedby={
                  errors.mobileNumber ? "resident-mobile-error" : undefined
                }
                className={inputClass(Boolean(errors.mobileNumber))}
              />
              {errors.mobileNumber && (
                <p
                  id="resident-mobile-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.mobileNumber}
                </p>
              )}
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Operator: Operator Name & Hostel Name */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="operator-name"
                className="block text-sm font-medium text-slate-800"
              >
                Operator name
              </label>
              <input
                id="operator-name"
                name="operatorName"
                type="text"
                autoComplete="name"
                value={values.operatorName}
                onChange={(e) => updateField("operatorName", e.target.value)}
                placeholder="e.g., Suresh Kumar"
                aria-invalid={Boolean(errors.operatorName)}
                aria-describedby={
                  errors.operatorName ? "operator-name-error" : undefined
                }
                className={inputClass(Boolean(errors.operatorName))}
              />
              {errors.operatorName && (
                <p
                  id="operator-name-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.operatorName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="hostel-name"
                className="block text-sm font-medium text-slate-800"
              >
                Hostel name
              </label>
              <input
                id="hostel-name"
                name="hostelName"
                type="text"
                autoComplete="organization"
                value={values.hostelName}
                onChange={(e) => updateField("hostelName", e.target.value)}
                placeholder="e.g., Greenfield Boys Hostel"
                aria-invalid={Boolean(errors.hostelName)}
                aria-describedby={
                  errors.hostelName ? "hostel-name-error" : undefined
                }
                className={inputClass(Boolean(errors.hostelName))}
              />
              {errors.hostelName && (
                <p
                  id="hostel-name-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.hostelName}
                </p>
              )}
            </div>
          </div>

          {/* Operator: Hostel Email & Hostel Contact Number */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="hostel-email"
                className="block text-sm font-medium text-slate-800"
              >
                Hostel email
              </label>
              <input
                id="hostel-email"
                name="hostelEmail"
                type="email"
                autoComplete="email"
                value={values.hostelEmail}
                onChange={(e) => updateField("hostelEmail", e.target.value)}
                placeholder="office@hostel.com"
                aria-invalid={Boolean(errors.hostelEmail)}
                aria-describedby={
                  errors.hostelEmail ? "hostel-email-error" : undefined
                }
                className={inputClass(Boolean(errors.hostelEmail))}
              />
              {errors.hostelEmail && (
                <p
                  id="hostel-email-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.hostelEmail}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="hostel-contact"
                className="block text-sm font-medium text-slate-800"
              >
                Hostel contact number
              </label>
              <input
                id="hostel-contact"
                name="hostelContactNumber"
                type="tel"
                autoComplete="tel"
                value={values.hostelContactNumber}
                onChange={(e) =>
                  updateField("hostelContactNumber", e.target.value)
                }
                placeholder="+91 98765 00000"
                aria-invalid={Boolean(errors.hostelContactNumber)}
                aria-describedby={
                  errors.hostelContactNumber
                    ? "hostel-contact-error"
                    : undefined
                }
                className={inputClass(Boolean(errors.hostelContactNumber))}
              />
              {errors.hostelContactNumber && (
                <p
                  id="hostel-contact-error"
                  role="alert"
                  className="mt-1.5 text-xs font-medium text-red-600"
                >
                  {errors.hostelContactNumber}
                </p>
              )}
            </div>
          </div>

          {/* Operator: Address */}
          <div>
            <label
              htmlFor="hostel-address"
              className="block text-sm font-medium text-slate-800"
            >
              Address
            </label>
            <textarea
              id="hostel-address"
              name="address"
              rows={2}
              autoComplete="street-address"
              value={values.address}
              onChange={(e) => updateField("address", e.target.value)}
              placeholder="Street, area, city, state, and PIN code"
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? "hostel-address-error" : undefined}
              className={`${inputClass(Boolean(errors.address))} resize-none`}
            />
            {errors.address && (
              <p
                id="hostel-address-error"
                role="alert"
                className="mt-1.5 text-xs font-medium text-red-600"
              >
                {errors.address}
              </p>
            )}
          </div>
        </>
      )}

      {/* Shared: Password & Confirm Password */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="signup-password"
            className="block text-sm font-medium text-slate-800"
          >
            Password
          </label>
          <div className="relative mt-1.5">
            <input
              id="signup-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              value={values.password}
              onChange={(e) => updateField("password", e.target.value)}
              placeholder="Min. 8 characters"
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "signup-password-error" : undefined
              }
              className={`block w-full rounded-xl border bg-white py-2.5 pl-3.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 ${
                errors.password
                  ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                  : "border-stone-300"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex w-9 items-center justify-center rounded-r-xl text-slate-500 transition-colors hover:text-slate-800"
            >
              {showPassword ? (
                <EyeOffIcon className="h-4 w-4" />
              ) : (
                <EyeIcon className="h-4 w-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p
              id="signup-password-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.password}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="signup-confirm-password"
            className="block text-sm font-medium text-slate-800"
          >
            Confirm password
          </label>
          <div className="relative mt-1.5">
            <input
              id="signup-confirm-password"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              value={values.confirmPassword}
              onChange={(e) => updateField("confirmPassword", e.target.value)}
              placeholder="Re-enter password"
              aria-invalid={Boolean(errors.confirmPassword)}
              aria-describedby={
                errors.confirmPassword
                  ? "signup-confirm-password-error"
                  : undefined
              }
              className={`block w-full rounded-xl border bg-white py-2.5 pl-3.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 ${
                errors.confirmPassword
                  ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
                  : "border-stone-300"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              aria-label={
                showConfirmPassword
                  ? "Hide confirm password"
                  : "Show confirm password"
              }
              className="absolute inset-y-0 right-0 flex w-9 items-center justify-center rounded-r-xl text-slate-500 transition-colors hover:text-slate-800"
            >
              {showConfirmPassword ? (
                <EyeOffIcon className="h-4 w-4" />
              ) : (
                <EyeIcon className="h-4 w-4" />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <p
              id="signup-confirm-password-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.confirmPassword}
            </p>
          )}
        </div>
      </div>

      {/* Validation Success Banner */}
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
        Create {isResident ? "Resident" : "Hostel Operator"} Account
        <ArrowRightIcon className="h-4 w-4" />
      </button>
    </form>
  );
}
