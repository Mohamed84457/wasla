"use client";
// store
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import { registerProvider } from "@/app/features/auth/auththunks";
// components
import Button from "@/app/components/auth/button";
import InputField from "@/app/components/auth/inputField";
// icons
import {
  BriefcaseBusiness,
  CheckCircle2,
  Loader2,
  LocateFixed,
  Lock,
  MapPin,
  ShieldCheck,
  UserRound,
} from "lucide-react";
// support data
import { cityLocations, cities } from "../supportData/regionLocation";
import { Majors, experianceYears } from "../supportData/providerSupportData";
// utils
import { getUserLocation } from "@/app/utils/getCurrentLocation";
import showToast from "@/app/utils/showToast";
// validation
import { providerSchema } from "@/app/validation/auth.schema";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

const RegisterProviderForm = () => {
  // router
  const router = useRouter();
  // store
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth);
  // provider register form
  const [providerRegisterForm, setProviderRegisterForm] = useState<{
    email: string;
    fullName: string;
    password: string;
    phoneNumber: string;
    latitude: string;
    longitude: string;
    confirmPassword: string;
    nationalId: string;
    major: string;
    experianceYear: "<1" | "1" | "2" | "3" | "4" | ">5";
    acceptTerms: boolean;
  }>({
    fullName: "",
    email: "",
    phoneNumber: "",
    nationalId: "",
    latitude: "",
    longitude: "",
    major: "",
    experianceYear: "<1",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });

  const handelChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { value, name } = e.target;
    setProviderRegisterForm((pre) => ({ ...pre, [name]: value }));
  };

  // form error
  const [providerErrorForm, setProviderErrorForm] = useState<{
    emailError?: string;
    passwordError?: string;
    fullNameError?: string;
    phoneNumberError?: string;
    locationError?: string;
    confirmPasswordError?: string;
    nationalIdError?: string;
    majorError?: string;
    experianceYearError?: string;
    acceptTermsError?: string;
  }>({
    fullNameError: "",
    emailError: "",
    phoneNumberError: "",
    nationalIdError: "",
    locationError: "",
    majorError: "",
    experianceYearError: "",
    passwordError: "",
    confirmPasswordError: "",
    acceptTermsError: "",
  });
  // location state
  const [successGetLocation, setSuccessGetLocation] = useState(false);
  const [loadingGetLocation, setLoadingGetLocation] = useState(false);
  // city loaction
  const [selectedCity, setSelectedCity] = useState("");
  // handel set region location
  const handelSelectCity = (city: string) => {
    setSelectedCity(city);
    setProviderErrorForm((prev) => ({
      ...prev,
      locationError: "",
    }));

    if (!city) {
      setProviderRegisterForm((prev) => ({
        ...prev,
        latitude: "",
        longitude: "",
      }));
      setSuccessGetLocation(false);
      return;
    }

    const location = cityLocations[city];

    if (!location) return;

    setProviderRegisterForm((prev) => ({
      ...prev,
      latitude: String(location.latitude),
      longitude: String(location.longitude),
    }));

    setSuccessGetLocation(true);
  };
  // handel set current location
  const handelGetLocation = async () => {
    try {
      setProviderErrorForm((pre) => ({ ...pre, locationError: "" }));
      setSuccessGetLocation((pre) => false);
      setLoadingGetLocation((pre) => true);
      const location = await getUserLocation();
      setProviderRegisterForm((pre) => ({
        ...pre,
        latitude: String(location?.latitude),
        longitude: String(location?.longitude),
      }));
      setSelectedCity("");
      setSuccessGetLocation((pre) => true);
    } catch (err: any) {
      setProviderErrorForm((pre) => ({
        ...pre,
        locationError: err?.message ? err?.message : "Faild to get location",
      }));
    } finally {
      setLoadingGetLocation((pre) => false);
    }
  };

  // handel submit
  const handelSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // remove all error
    setProviderErrorForm((pre) => ({
      fullNameError: "",
      phoneNumberError: "",
      emailError: "",
      passwordError: "",
      confirmPasswordError: "",
      locationError: "",
      experianceYearError: "",
      majorError: "",
      nationalIdError: "",
      acceptTermsError: "",
    }));

    const validInput = providerSchema.safeParse({
      fullName: providerRegisterForm.fullName,
      email: providerRegisterForm.email,
      phoneNumber: providerRegisterForm.phoneNumber,
      nationalId: providerRegisterForm.nationalId,
      major: providerRegisterForm.major,
      experianceYear: providerRegisterForm.experianceYear,
      password: providerRegisterForm.password,
      latitude: providerRegisterForm.latitude,
      longitude: providerRegisterForm.longitude,
    });
    if (!validInput.success) {
      const fieldErrors: {
        emailError?: string;
        passwordError?: string;
        fullNameError?: string;
        phoneNumberError?: string;
        locationError?: string;
        confirmPasswordError?: string;
        nationalIdError?: string;
        majorError?: string;
        experianceYearError?: string;
      } = {};
      validInput.error.issues.forEach((issue) => {
        if (issue.path[0] === "email") fieldErrors.emailError = issue.message;
        if (issue.path[0] === "password")
          fieldErrors.passwordError = issue.message;
        if (issue.path[0] === "phoneNumber")
          fieldErrors.phoneNumberError = issue.message;
        if (issue.path[0] === "fullName")
          fieldErrors.fullNameError = issue.message;
        if (issue.path[0] === "nationalId")
          fieldErrors.nationalIdError = issue.message;
        if (issue.path[0] === "experianceYear")
          fieldErrors.experianceYearError = issue.message;
        if (issue.path[0] === "major") fieldErrors.majorError = issue.message;
        if (issue.path[0] === "latitude" || issue.path[0] === "longitude")
          fieldErrors.locationError = issue.message;
      });
      setProviderErrorForm(fieldErrors);
      return;
    }

    // check if password == confirm
    if (providerRegisterForm.password != providerRegisterForm.confirmPassword) {
      setProviderErrorForm((pre) => ({
        ...pre,
        confirmPasswordError: "password and confirm password not the same",
      }));
      return;
    }

    if (!providerRegisterForm.acceptTerms) {
      setProviderErrorForm((pre) => ({
        ...pre,
        acceptTermsError: "accept terms first",
      }));
      return;
    }

    try {
      await dispatch(
        registerProvider({
          email: providerRegisterForm.email,
          fullName: providerRegisterForm.fullName,
          phoneNumber: providerRegisterForm.phoneNumber,
          password: providerRegisterForm.password,
          latitude: providerRegisterForm.latitude,
          longitude: providerRegisterForm.longitude,
          nationalId: providerRegisterForm.nationalId,
          experianceYear: providerRegisterForm.experianceYear,
          major: providerRegisterForm.major,
        }),
      ).unwrap();
      showToast({
        title: "Registration",
        description: "Please confirm your email to verify your account",
        type: "info",
      });
      router.push(
        `/verified-email?email=${encodeURIComponent(providerRegisterForm.email)}`,
      );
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
    <form className="w-full mt-2" onSubmit={(e) => handelSubmit(e)}>
      <div className="mx-auto w-full max-w-xl">
        {/* Heading */}
        <div className="mb-7">
          <h1 className="text-2xl font-bold tracking-tight text-primary-text sm:text-3xl">
            Join as a professional
          </h1>

          <p className="mt-2 text-sm leading-6 text-secondary-text">
            Create your provider account, showcase your expertise, and connect
            with customers looking for your services across Egypt.
          </p>
        </div>

        <div className="space-y-5">
          {/* Personal information */}
          <section>
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary-text">
              <UserRound size={17} className="text-primary-color" />
              Personal information
            </h2>

            <div className="space-y-4">
              <InputField
                label="Full name"
                name="fullName"
                error={providerErrorForm.fullNameError}
                value={providerRegisterForm.fullName}
                onChange={(e) => handelChange(e)}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  label="Email address"
                  name="email"
                  error={providerErrorForm.emailError}
                  value={providerRegisterForm.email}
                  onChange={(e) => handelChange(e)}
                />
                <InputField
                  label="Phone number (Egypt)"
                  name="phoneNumber"
                  error={providerErrorForm.phoneNumberError}
                  value={providerRegisterForm.phoneNumber}
                  onChange={(e) => handelChange(e)}
                />
              </div>

              <InputField
                label="National ID number"
                name="nationalId"
                error={providerErrorForm.nationalIdError}
                value={providerRegisterForm.nationalId}
                onChange={(e) => handelChange(e)}
              />
            </div>

            <p className="mt-2 text-xs leading-5 text-secondary-text">
              Enter your 14-digit Egyptian National ID for identity
              verification.
            </p>
          </section>

          {/* Location */}
          <div>
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary-text">
              <MapPin size={17} className="text-primary-color" />
              Your location
              <span className="text-error-color">*</span>
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Current location */}
              <button
                type="button"
                onClick={handelGetLocation}
                disabled={loadingGetLocation}
                className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-gray-300 bg-gray-100 px-4 py-3 text-sm font-medium text-gray-700 transition hover:border-primary-color hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loadingGetLocation ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <LocateFixed size={17} className="text-primary-color" />
                )}

                {loadingGetLocation
                  ? "Getting location..."
                  : "Use my current location"}
              </button>

              {/* Manual location selection */}
              <select
                id="city"
                name="city"
                value={selectedCity}
                onChange={(e) => handelSelectCity(e.target.value)}
                className="h-11 w-full rounded-lg border border-gray-200 bg-surface px-3 text-sm text-primary-text outline-none transition focus:border-primary-color focus:ring-2 focus:ring-primary-color/15"
              >
                <option value="">Select your city</option>
                {cities.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Location status and errors */}
            <div className="mt-2" aria-live="polite">
              {loadingGetLocation && (
                <p className="text-sm text-secondary-text">
                  Please allow location access in your browser.
                </p>
              )}

              {!loadingGetLocation &&
                successGetLocation &&
                providerRegisterForm.latitude !== "" &&
                providerRegisterForm.longitude !== "" && (
                  <div className="flex items-start gap-2 text-sm text-green-600">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">
                        Location selected successfully
                      </p>
                      <p className="mt-1 break-all text-xs">
                        Latitude: {providerRegisterForm.latitude}
                      </p>
                      <p className="break-all text-xs">
                        Longitude: {providerRegisterForm.longitude}
                      </p>
                    </div>
                  </div>
                )}

              {providerErrorForm.locationError && (
                <p role="alert" className="mt-1 text-sm text-red-500">
                  {providerErrorForm.locationError}
                </p>
              )}

              {!providerErrorForm.locationError &&
                !successGetLocation &&
                !loadingGetLocation && (
                  <p className="mt-1 text-xs text-secondary-text">
                    Choose your city or allow access to your current location.
                  </p>
                )}
            </div>
          </div>

          {/* Professional information */}
          <section className="border-t border-gray-100 pt-5">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary-text">
              <BriefcaseBusiness size={17} className="text-primary-color" />
              Professional information
            </h2>

            <div className="space-y-4">
              {/* Major */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="category"
                  className="text-sm font-medium text-primary-text"
                >
                  Service category
                </label>

                <select
                  id="category"
                  name="major"
                  value={providerRegisterForm.major}
                  onChange={(e) => handelChange(e)}
                  className="h-11 w-full rounded-lg border border-gray-200 bg-surface px-3 text-sm text-primary-text outline-none transition focus:border-primary-color focus:ring-2 focus:ring-primary-color/15"
                >
                  <option value="" disabled>
                    Select your specialization
                  </option>
                  {Majors.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>

                {providerErrorForm.majorError ? (
                  <p role="alert" className="mt-1 text-sm text-red-500">
                    {providerErrorForm.majorError}
                  </p>
                ) : (
                  <p className="text-xs text-secondary-text">
                    Choose the category that best matches your skills.
                  </p>
                )}
              </div>

              {/* Experience */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="experience"
                  className="text-sm font-medium text-primary-text"
                >
                  Years of experience
                </label>

                <select
                  id="experience"
                  name="experianceYear"
                  value={providerRegisterForm.experianceYear}
                  onChange={(e) => handelChange(e)}
                  className="h-11 w-full rounded-lg border border-gray-200 bg-surface px-3 text-sm text-primary-text outline-none transition focus:border-primary-color focus:ring-2 focus:ring-primary-color/15"
                >
                  <option value="" disabled>
                    Select your experience
                  </option>
                  {experianceYears.map((e) => (
                    <option key={e.value} value={e.value}>
                      {e.label}
                    </option>
                  ))}
                </select>
                {providerErrorForm.experianceYearError && (
                  <p role="alert" className="mt-1 text-sm text-red-500">
                    {providerErrorForm.experianceYearError}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Password */}
          <section className="border-t border-gray-100 pt-5">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary-text">
              <Lock size={17} className="text-primary-color" />
              Secure your account
            </h2>

            <div className="space-y-4">
              <InputField
                label="Password"
                type="password"
                error={providerErrorForm.passwordError}
                name="password"
                value={providerRegisterForm.password}
                onChange={(e) => handelChange(e)}
              />
              <InputField
                label="Confirm password"
                type="password"
                error={providerErrorForm.confirmPasswordError}
                name="confirmPassword"
                value={providerRegisterForm.confirmPassword}
                onChange={(e) => handelChange(e)}
              />
            </div>

            <div className="mt-3 rounded-lg bg-gray-50 p-3">
              <p className="mb-2 text-xs font-medium text-secondary-text">
                Your password should include:
              </p>

              <div className="grid grid-cols-1 gap-2 text-xs text-secondary-text sm:grid-cols-2">
                <p className="flex items-center gap-2">
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-secondary-color"
                  />
                  At least 8 characters
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-secondary-color"
                  />
                  One uppercase letter
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-secondary-color"
                  />
                  One lowercase letter
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-secondary-color"
                  />
                  One number and special symbol
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Terms */}
        <div className="flex flex-col gap-1">
          <div className="mt-5 flex items-start gap-3">
            <input
              id="provider-terms"
              type="checkbox"
              checked={providerRegisterForm.acceptTerms}
              onChange={(e) =>
                setProviderRegisterForm((pre) => ({
                  ...pre,
                  acceptTerms: e.target.checked,
                }))
              }
              className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-primary-color"
            />

            <label
              htmlFor="provider-terms"
              className="text-sm leading-6 text-secondary-text"
            >
              I agree to Wasla Egypt's{" "}
              <Link
                href="/terms"
                className="font-medium text-primary-color hover:underline"
              >
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link
                href="/privacy"
                className="font-medium text-primary-color hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </label>
          </div>
          {providerErrorForm.acceptTermsError && (
            <p className="text-sm text-red-500 my-2">
              {providerErrorForm.acceptTermsError}
            </p>
          )}
        </div>

        {/* Submit */}
        <div className="space-y-4">
          <Button
            disabled={isLoading}
            type="submit"
            label="Create Professional Account"
            className={`text-surface bg-gradient-to-br from-teal-600 via-teal-600 to-sky-600 ${isLoading && "cursor-not-allowed"}`}
          />

          <p className="text-center text-sm text-secondary-text">
            Already registered on Wasla?{" "}
            <Link
              href="/login"
              className="font-semibold text-primary-color transition hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>

        {/* Trust note */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-secondary-text">
          <ShieldCheck size={16} className="text-secondary-color" />
          Your information is handled securely.
        </div>
      </div>
    </form>
  );
};
export default RegisterProviderForm;
