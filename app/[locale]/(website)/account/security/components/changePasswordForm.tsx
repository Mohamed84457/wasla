"use client";

//types
import {
  changePasswordSchema,
  changePasswordData,
} from "@/app/validation/auth.schema";

// store
import { changePassword } from "@/app/features/auth/auththunks";
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";

import { useState } from "react";
import { LockKeyhole, CheckCircle2, AlertCircle, KeyRound } from "lucide-react";
import showToast from "@/app/utils/showToast";
import { Spinner } from "@/components/ui/spinner";
import PasswordInput from "./passwordInput";
// translator
import { useTranslations } from "next-intl";

export default function ChangePasswordForm() {
  // translator
    const t = useTranslations("Account.security.form");
   
  // store
  const dispatch = useAppDispatch();

  const { changingPassword, changePasswordError } = useAppSelector(
    (state) => state.auth,
  );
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

  const handleChange = (field: keyof changePasswordData, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors({
      currentPasswordError: "",
      confirmPasswordError: "",
      newPasswordError: "",
    });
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

    try {
      await dispatch(
        changePassword({
          currentPassword: form.currentPassword,
          newPassword: form.newPassword,
        }),
      ).unwrap();
      showToast({
        title: t("toast.title"),
        description: t("toast.successDescription"),
        type: "success",
      });
    } catch (error) {
      showToast({
        title: t("toast.title"),
        description: changePasswordError ?? t("toast.faildDescription"),
        type: "error",
      });
    }
  };

  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary-color">
          <LockKeyhole size={22} />
        </div>

        <div>
          <h2 className="font-bold text-primary-text">{t("title")}</h2>
          <p className="mt-1 text-sm text-secondary-text">
            {t("description")}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <PasswordInput
            label={t("CurrentPassword")}
            value={form.currentPassword}
            visible={showPasswords.current}
            onToggle={() => togglePassword("current")}
            onChange={(value) => handleChange("currentPassword", value)}
            placeholder={t("CurrentPasswordPlaceholder")}
          />
          {errors.currentPasswordError && (
            <label className="text-error-color ">
              {errors.currentPasswordError}
            </label>
          )}
        </div>

        <div className="space-y-3">
          <PasswordInput
            label={t("NewPassword")}
            value={form.newPassword}
            visible={showPasswords.new}
            onToggle={() => togglePassword("new")}
            onChange={(value) => handleChange("newPassword", value)}
            placeholder={t("NewPasswordPlaceholder")}
          />

          {errors.newPasswordError && (
            <label className="text-error-color ">
              {errors.newPasswordError}
            </label>
          )}
        </div>

        <div>
          <PasswordInput
            label={t("ConfirmNewPassword")}
            value={form.confirmPassword}
            visible={showPasswords.confirm}
            onToggle={() => togglePassword("confirm")}
            onChange={(value) => handleChange("confirmPassword", value)}
            placeholder={t("ConfirmNewPasswordPlaceholder")}
          />
          {errors.confirmPasswordError && (
            <label className="text-error-color ">
              {errors.confirmPasswordError}
            </label>
          )}
        </div>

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
              ? t("PasswordsMatch")
              : t("PasswordsNotMatch")}
          </p>
        )}

        <div className="flex justify-end border-t border-border pt-5">
          <button
            type="submit"
            disabled={changingPassword}
            className="flex items-center justify-center gap-2 rounded-xl bg-primary-color px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {changingPassword ? <Spinner /> : <KeyRound size={17} />}

            {changingPassword && t("UpdatePasswordButton")}
          </button>
        </div>
      </form>
    </section>
  );
}
