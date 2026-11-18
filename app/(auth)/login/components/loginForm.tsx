"use client";

import Button from "@/app/components/auth/button";
import InputField from "@/app/components/auth/inputField";
// toast
import showToast from "@/app/utils/showToast";
// store
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import { googleLogin, loginUser } from "@/app/features/auth/auththunks";
// icons
import { ArrowRight, UserRound, ShieldCheck } from "lucide-react";
// "validation"
import { loginSchema } from "@/app/validation/auth.schema";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { googleResponseCredential } from "@/app/types/auth";

const LoginForm = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { isLoading, error } = useAppSelector((state) => state.auth);

  const [loginInputs, setLoginInputs] = useState<{
    email: string;
    password: string;
    remeberMe: boolean;
  }>({
    email: "",
    password: "",
    remeberMe: false,
  });

  //   handle change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginInputs((pre) => ({ ...pre, [name]: value }));
  };

  //   validation error
  const [loginInputsError, setLoginInputsError] = useState<{
    emailError?: string;
    passwordError?: string;
  }>({
    emailError: "",
    passwordError: "",
  });

  // login service
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validInput = loginSchema.safeParse({
      email: loginInputs.email,
      password: loginInputs.password,
    });
    if (!validInput.success) {
      const fieldErrors: { emailError?: string; passwordError?: string } = {};
      validInput.error.issues.forEach((issue) => {
        if (issue.path[0] === "email") fieldErrors.emailError = issue.message;
        if (issue.path[0] === "password")
          fieldErrors.passwordError = issue.message;
      });
      setLoginInputsError(fieldErrors);
      return;
    }

    try {
      await dispatch(loginUser(loginInputs)).unwrap();

      showToast({
        title: "login",
        description: "welcome again",
        type: "success",
      });

      router.replace("/website");
    } catch (err: unknown) {
      showToast({
        title: "login",
        description:
          typeof err === "string" ? err : (error ?? "Failed to sign in"),
        type: "error",
      });
    }
  };

  const handleGoogleLogin = async (response: googleResponseCredential) => {
    // handle submit with google
    setLoginInputsError((pre) => ({
      emailError: "",
      passwordError: "",
    }));
    try {
      await dispatch(googleLogin(response.credential)).unwrap();
      showToast({
        title: "login",
        description: "welcome again",
        type: "success",
      });
      router.push("/");
    } catch (err) {
      const message =
        typeof err === "string"
          ? err
          : ((err as { message?: string })?.message ??
            "Something went wrong. Please try again.");
      showToast({ title: "register", description: message, type: "error" });
    }
  };

  return (
    <div className=" flex min-h-full w-full items-center justify-center rounded-xl bg-gray p-6 sm:p-8 lg:rounded-r-none lg:rounded-l-2xl xl:p-12">
      <form
        className="flex w-full max-w-md flex-col gap-5"
        onSubmit={(e) => handleSubmit(e)}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-primary-color">
              Welcome to WASLA
            </p>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Welcome back
            </h1>

            <p className="text-sm leading-6 text-secondary-text">
              Sign in to manage your services and requests.
            </p>
          </div>

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-100">
            <UserRound
              size={28}
              className="text-primary-color"
              strokeWidth={1.8}
            />
          </div>
        </div>

        {/* Credentials */}
        <div className="flex flex-col gap-4">
          <InputField
            name="email"
            value={loginInputs.email}
            onChange={(e) => handleChange(e)}
            error={loginInputsError.emailError}
            label="Email"
          />
          <InputField
            name="password"
            type="password"
            label="Password"
            value={loginInputs.password}
            onChange={(e) => handleChange(e)}
            error={loginInputsError.passwordError}
          />
        </div>

        {/* Remember me and password recovery */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={loginInputs.remeberMe}
              onChange={(e) => {
                setLoginInputs((pre) => ({
                  ...pre,
                  remeberMe: e.target.checked,
                }));
              }}
              name="rememberMe"
              className="h-4 w-4 accent-primary-color"
            />
            <span>Remember me</span>
          </label>

          <Link
            href="/forgot-password"
            className="font-medium text-primary-color transition-colors hover:opacity-75"
          >
            Forgot password?
          </Link>
        </div>

        {/* Login */}
        <div className="w-full">
          <Button
            disabled={isLoading}
            label="Login"
            type="submit"
            icon={<ArrowRight size={18} />}
          />
        </div>

        {/* Security note */}
        <div className="flex items-center justify-center gap-2 rounded-lg bg-gray-50 p-3">
          <ShieldCheck size={17} className="shrink-0 text-green-600" />
          <span className="text-xs text-secondary-text">
            Your account security matters to us.
          </span>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="shrink-0 text-xs text-secondary-text">
            OR CONTINUE WITH
          </span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Google login */}
        <GoogleLogin
          useOneTap={true}
          onSuccess={(response: googleResponseCredential) =>
            handleGoogleLogin(response)
          }
          onError={() =>
            showToast({
              title: "google Register",
              description:
                "Failed To Register With Google Please try again later",
              type: "error",
            })
          }
        />
        {/* Register */}
        <p className="text-center text-sm text-secondary-text">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-primary-color transition-colors hover:opacity-75"
          >
            Create account
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
