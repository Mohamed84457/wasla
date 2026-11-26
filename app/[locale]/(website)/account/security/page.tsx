"use client";

//types
import {
  changePasswordSchema,
  changePasswordData,
} from "@/app/validation/auth.schema";

import { useState } from "react";
import {
  ShieldCheck,
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Loader2,
} from "lucide-react";

export default function SecurityPage() {
  const [form, setForm] = useState<changePasswordData>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<{
    currentPasswordError?: string;
    newPasswordError?: string;
    confirmPasswordError?: string;
  }>({
    currentPasswordError: "",
    newPasswordError: "",
    confirmPasswordError: "",
  });

  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleChange = (field: keyof changePasswordData, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    // setError("");
    setSuccess("");
  };

  const togglePassword = (field: keyof typeof showPasswords) => {
    setShowPasswords((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({
      confirmPasswordError: "",
      currentPasswordError: "",
      newPasswordError: "",
    });
    const passwordValidation = changePasswordSchema.safeParse(form);

    if (!passwordValidation.success) {
      const validationErrors: {
        currentPasswordError?: string;
        newPasswordError?: string;
        confirmPasswordError?: string;
      } = {};
      passwordValidation.error.issues.forEach((issue) => {
        if (issue.path[0] === "currentPassword")
          validationErrors.currentPasswordError = issue.message;
        if (issue.path[0] === "newPassword")
          validationErrors.newPasswordError = issue.message;
        if (issue.path[0] === "confirmPassword")
          validationErrors.confirmPasswordError = issue.message;
      });
      setErrors(validationErrors);
      return;
    }

    // setError("");
    setSuccess("");

    if (!form.currentPassword) {
      // setError("Please enter your current password.");
      return;
    }

    if (form.newPassword !== form.confirmPassword) {
      // setError("New password and confirmation do not match.");
      return;
    }

    if (form.currentPassword === form.newPassword) {
      // setError(
      //   "Your new password must be different from your current password.",
      // );
      return;
    }

    try {
      setIsLoading(true);

      // TODO: Connect your change password Redux thunk.
      // await dispatch(changePassword({
      //   currentPassword: form.currentPassword,
      //   newPassword: form.newPassword,
      // })).unwrap();

      setSuccess("Your password has been changed successfully.");

      setForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      // setError("Unable to change your password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-primary-text">
          Security & Privacy
        </h1>
        <p className="mt-2 text-sm text-secondary-text">
          Protect your Wasla account and manage your security settings.
        </p>
      </div>

      {/* Security Overview */}
      <div className="flex items-start gap-4 rounded-2xl border border-green-200 bg-green-50 p-5 dark:border-green-900 dark:bg-green-950/20">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-600 dark:bg-green-900/40">
          <ShieldCheck size={25} />
        </div>

        <div>
          <h2 className="font-semibold text-green-800 dark:text-green-400">
            Keep your account secure
          </h2>
          <p className="mt-1 text-sm leading-6 text-green-700 dark:text-green-500">
            Use a strong, unique password and never share your login credentials
            with anyone.
          </p>
        </div>
      </div>

      {/* Change Password */}
      <section className="rounded-2xl border border-border bg-card p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary-color">
            <LockKeyhole size={22} />
          </div>

          <div>
            <h2 className="font-bold text-primary-text">Change Password</h2>
            <p className="mt-1 text-sm text-secondary-text">
              Update your password to keep your account safe.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <PasswordInput
            label="Current Password"
            value={form.currentPassword}
            visible={showPasswords.current}
            onToggle={() => togglePassword("current")}
            onChange={(value) => handleChange("currentPassword", value)}
            placeholder="Enter your current password"
          />

          <div className="space-y-3">
            <PasswordInput
              label="New Password"
              value={form.newPassword}
              visible={showPasswords.new}
              onToggle={() => togglePassword("new")}
              onChange={(value) => handleChange("newPassword", value)}
              placeholder="Enter your new password"
            />
          </div>

          <PasswordInput
            label="Confirm New Password"
            value={form.confirmPassword}
            visible={showPasswords.confirm}
            onToggle={() => togglePassword("confirm")}
            onChange={(value) => handleChange("confirmPassword", value)}
            placeholder="Confirm your new password"
          />

          {form.confirmPassword.length > 0 && (
            <p
              className={`flex items-center gap-2 text-xs ${
                form.confirmPassword === form.newPassword
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            >
              {form.confirmPassword === form.newPassword ? (
                <CheckCircle2 size={14} />
              ) : (
                <AlertCircle size={14} />
              )}
              {form.confirmPassword === form.newPassword
                ? "Passwords match"
                : "Passwords do not match"}
            </p>
          )}

          {/* Feedback */}
          {/* {error && (
            <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400">
              {error}
            </div>
          )} */}

          {success && (
            <div className="rounded-xl bg-green-50 p-3 text-sm text-green-600 dark:bg-green-950/30 dark:text-green-400">
              {success}
            </div>
          )}

          <div className="flex justify-end border-t border-border pt-5">
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center justify-center gap-2 rounded-xl bg-primary-color px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isLoading ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <KeyRound size={17} />
              )}

              {isLoading ? "Updating..." : "Update Password"}
            </button>
          </div>
        </form>
      </section>

      {/* Additional Security */}
      <section className="rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary-color">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h2 className="font-bold text-primary-text">Account Protection</h2>
            <p className="mt-1 text-sm text-secondary-text">
              Security recommendations for your account.
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          <SecurityItem
            title="Use a unique password"
            description="Avoid using the same password across multiple platforms."
          />

          <SecurityItem
            title="Protect your credentials"
            description="Never share your password or verification codes."
          />

          <SecurityItem
            title="Keep your email secure"
            description="Make sure your registered email account is protected."
          />
        </div>
      </section>
    </div>
  );
}

/* Password Input */

function PasswordInput({
  label,
  value,
  visible,
  onToggle,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  visible: boolean;
  onToggle: () => void;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-primary-text">{label}</label>

      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete="current-password"
          className="w-full rounded-xl border border-border bg-background px-4 py-3 pr-12 text-sm text-primary-text outline-none transition placeholder:text-secondary-text/60 focus:border-primary-color focus:ring-2 focus:ring-primary-color/10"
        />

        <button
          type="button"
          onClick={onToggle}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-text hover:text-primary-color"
        >
          {visible ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>
    </div>
  );
}

/* Security Item */

function SecurityItem({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-green-500" />

      <div>
        <h3 className="text-sm font-medium text-primary-text">{title}</h3>
        <p className="mt-1 text-xs leading-5 text-secondary-text">
          {description}
        </p>
      </div>
    </div>
  );
}
