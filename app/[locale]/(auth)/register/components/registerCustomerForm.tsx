"use client";
// store
import { googleRegister, registerUser } from "@/app/features/auth/auththunks";
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";

// components
import Button from "@/app/components/Ui/auth/button";
import InputField from "@/app/components/Ui/auth/inputField";
// utils
import { getUserLocation } from "@/app/utils/getCurrentLocation";
import showToast from "@/app/utils/showToast";
// icons
import {
  CheckCircle2,
  Loader2,
  LocateFixed,
  Lock,
  MapPin,
  ShieldCheck,
} from "lucide-react";

import { Link } from "@/i18n/navigation";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

// support data
import { cityLocations, cities } from "../../../../config/regionLocation";
// schema
import {
  citezenSchema,
  googleRegisterStatefulSchema,
} from "@/app/validation/auth.schema";
import { googleResponseCredential } from "@/app/types/auth";

import { GoogleLogin } from "@react-oauth/google";

const RegisterCustomerForm = () => {
  const t = useTranslations("Auth.register.customerForm");
  const tCommon = useTranslations("Auth.common");
  const tCities = useTranslations("SupportData.cities");
  // store
  const dispatch = useAppDispatch();
  const { isLoading, error } = useAppSelector((state) => state.auth);
  // navigator
  const router = useRouter();

  const [customerForm, setCustomerForm] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    latitude: "",
    longitude: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });

  const [loadingGetLocation, setLoadingGetLocation] = useState(false);
  const [successGetLocation, setSuccessGetLocation] = useState(false);

  const [customerErrorForm, setCustomerErrorForm] = useState<{
    emailError?: string;
    passwordError?: string;
    fullNameError?: string;
    phoneNumberError?: string;
    locationError?: string;
    confirmPasswordError?: string;
    acceptTermError?: string;
  }>({
    fullNameError: "",
    emailError: "",
    phoneNumberError: "",
    locationError: "",
    passwordError: "",
    confirmPasswordError: "",
    acceptTermError: "",
  });

  const handelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setCustomerForm((pre) => ({ ...pre, [name]: value }));
  };

  // city loaction
  const [selectedCity, setSelectedCity] = useState("");
  // handel set region location
  const handelSelectCity = (city: string) => {
    setSelectedCity(city);
    setCustomerErrorForm((prev) => ({
      ...prev,
      locationError: "",
    }));

    if (!city) {
      setCustomerForm((prev) => ({
        ...prev,
        latitude: "",
        longitude: "",
      }));
      setSuccessGetLocation(false);
      return;
    }

    const location = cityLocations[city];

    if (!location) return;

    setCustomerForm((prev) => ({
      ...prev,
      latitude: String(location.latitude),
      longitude: String(location.longitude),
    }));

    setSuccessGetLocation(true);
  };
  // handel set current location
  const handelGetLocation = async () => {
    try {
      setCustomerErrorForm((pre) => ({ ...pre, locationError: "" }));
      setSuccessGetLocation((pre) => false);
      setLoadingGetLocation((pre) => true);
      const location = await getUserLocation();
      setCustomerForm((pre) => ({
        ...pre,
        latitude: String(location?.latitude),
        longitude: String(location?.longitude),
      }));
      setSelectedCity("");
      setSuccessGetLocation((pre) => true);
    } catch (err: any) {
      setCustomerErrorForm((pre) => ({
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
    setCustomerErrorForm((pre) => ({
      fullNameError: "",
      phoneNumberError: "",
      emailError: "",
      passwordError: "",
      confirmPasswordError: "",
      locationError: "",
      acceptTermError: "",
    }));

    const validInput = citezenSchema.safeParse({
      fullName: customerForm.fullName,
      email: customerForm.email,
      phoneNumber: customerForm.phoneNumber,
      password: customerForm.password,
      latitude: customerForm.latitude,
      longitude: customerForm.longitude,
    });
    if (!validInput.success) {
      const fieldErrors: {
        emailError?: string;
        passwordError?: string;
        fullNameError?: string;
        phoneNumberError?: string;
        locationError?: string;
        confirmPasswordError?: string;
      } = {};
      validInput.error.issues.forEach((issue) => {
        if (issue.path[0] === "email") fieldErrors.emailError = issue.message;
        if (issue.path[0] === "password")
          fieldErrors.passwordError = issue.message;
        if (issue.path[0] === "phoneNumber")
          fieldErrors.phoneNumberError = issue.message;
        if (issue.path[0] === "fullName")
          fieldErrors.fullNameError = issue.message;
        if (issue.path[0] === "latitude" || issue.path[0] === "longitude")
          fieldErrors.locationError = issue.message;
      });
      setCustomerErrorForm(fieldErrors);
      return;
    }

    // check if password == confirm
    if (customerForm.password != customerForm.confirmPassword) {
      setCustomerErrorForm((pre) => ({
        ...pre,
        confirmPasswordError: "password and confirm password not the same",
      }));
      return;
    }

    if (!customerForm.acceptTerms) {
      setCustomerErrorForm((pre) => ({
        ...pre,
        acceptTermError: "accept terms first",
      }));
      return;
    }

    try {
      await dispatch(
        registerUser({
          email: customerForm.email,
          fullName: customerForm.fullName,
          phoneNumber: customerForm.phoneNumber,
          password: customerForm.password,
          latitude: customerForm.latitude,
          longitude: customerForm.longitude,
        }),
      ).unwrap();
      showToast({
        title: "Registration",
        description: "Please confirm your email to verify your account",
        type: "info",
      });
      router.push(
        `/verified-email?email=${encodeURIComponent(customerForm.email)}`,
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

  const statefulGoogleRegister = async (response: googleResponseCredential) => {
    // handle submit with google
    setCustomerErrorForm((pre) => ({
      fullNameError: "",
      phoneNumberError: "",
      emailError: "",
      passwordError: "",
      confirmPasswordError: "",
      locationError: "",
      acceptTermError: "",
    }));
    // valid customer data register with google
    const validInputs = googleRegisterStatefulSchema.safeParse({
      idToken: response.credential,
      phoneNumber: customerForm.phoneNumber,
      latitude: customerForm.latitude,
      longitude: customerForm.longitude,
    });

    if (!validInputs.success) {
      validInputs.error.issues.forEach((issue) => {
        issue.path[0] === "phoneNumber"
          ? setCustomerErrorForm((pre) => ({
              ...pre,
              phoneNumberError: issue.message,
            }))
          : issue.path[0] === "latitude" || issue.path[0] === "longitude"
            ? setCustomerErrorForm((pre) => ({
                ...pre,
                locationError: issue.message,
              }))
            : issue.path[0] === "idToken"
              ? showToast({
                  title: "google Register",
                  description:
                    "Failed To Register With Google Please try again later",
                  type: "error",
                })
              : "";
      });
      return;
    }
    try {
      await dispatch(
        googleRegister({
          idToken: response.credential,
          phoneNumber: customerForm.phoneNumber,
          latitude: customerForm.latitude,
          longitude: customerForm.longitude,
        }),
      ).unwrap();
      showToast({
        title: "Registration",
        description: "successfully registering",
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
    <form className="w-full mt-2" onSubmit={(e) => handelSubmit(e)}>
      <div className="mx-auto w-full max-w-xl">
        {/* Heading */}
        <div className="mb-7">
          <h1 className="text-2xl font-bold tracking-tight text-primary-text sm:text-3xl">
            {t("title")}
          </h1>

          <p className="mt-2 text-sm leading-6 text-secondary-text">
            {t("subtitle")}
          </p>
        </div>

        {/* Personal information */}
        <div className="space-y-4">
          <div>
            <h2 className="mb-3 text-sm font-semibold text-primary-text">
              {t("personalInfo")}
            </h2>

            <InputField
              label={t("fullName")}
              name="fullName"
              value={customerForm.fullName}
              onChange={(e) => handelChange(e)}
              error={customerErrorForm.fullNameError}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField
              label={t("email")}
              name="email"
              value={customerForm.email}
              onChange={(e) => handelChange(e)}
              error={customerErrorForm.emailError}
            />
            <InputField
              label={t("phoneNumber")}
              name="phoneNumber"
              value={customerForm.phoneNumber}
              onChange={(e) => handelChange(e)}
              error={customerErrorForm.phoneNumberError}
            />
          </div>

          {/* Location */}
          <div>
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary-text">
              <MapPin size={17} className="text-primary-color" />
              {t("location")}
              <span className="text-error-color">*</span>
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {/* Current location */}
              <button
                type="button"
                onClick={handelGetLocation}
                disabled={loadingGetLocation}
                className="flex min-h-11 items-center justify-center gap-2 rounded-lg border border-input bg-muted px-4 py-3 text-sm font-medium text-primary-text transition hover:border-primary-color hover:bg-accent disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loadingGetLocation ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <LocateFixed size={17} className="text-primary-color" />
                )}

                {loadingGetLocation
                  ? t("gettingLocation")
                  : t("useCurrentLocation")}
              </button>

              {/* Manual location selection */}
              <select
                id="city"
                value={selectedCity}
                onChange={(e) => handelSelectCity(e.target.value)}
                className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-primary-text outline-none transition focus:border-primary-color focus:ring-2 focus:ring-primary-color/15"
              >
                <option value="">{t("selectCity")}</option>
                {cities.map((c) => (
                  <option key={c.value} value={c.value}>
                    {tCities.has(c.value) ? tCities(c.value) : c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Location status and errors */}
            <div className="mt-2" aria-live="polite">
              {loadingGetLocation && (
                <p className="text-sm text-secondary-text">
                  {t("browserLocationPrompt")}
                </p>
              )}

              {!loadingGetLocation &&
                successGetLocation &&
                customerForm.latitude !== "" &&
                customerForm.longitude !== "" && (
                  <div className="flex items-start gap-2 text-sm text-success-color">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">
                        {t("locationSelectedSuccess")}
                      </p>
                      <p className="mt-1 break-all text-xs">
                        {t("latitude")}: {customerForm.latitude}
                      </p>
                      <p className="break-all text-xs">
                        {t("longitude")}: {customerForm.longitude}
                      </p>
                    </div>
                  </div>
                )}

              {customerErrorForm.locationError && (
                <p role="alert" className="mt-1 text-sm text-error-color">
                  {customerErrorForm.locationError}
                </p>
              )}

              {!customerErrorForm.locationError &&
                !successGetLocation &&
                !loadingGetLocation && (
                  <p className="mt-1 text-xs text-secondary-text">
                    {t("locationHint")}
                  </p>
                )}
            </div>
          </div>

          {/* Security */}
          <div className="border-t border-border pt-5">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary-text">
              <Lock size={17} className="text-primary-color" />
              {t("secureAccount")}
            </h2>

            <div className="space-y-4">
              <InputField
                label={t("password")}
                name="password"
                type="password"
                value={customerForm.password}
                onChange={(e) => handelChange(e)}
                error={customerErrorForm.passwordError}
              />
              <InputField
                label={t("confirmPassword")}
                name="confirmPassword"
                type="password"
                value={customerForm.confirmPassword}
                onChange={(e) => handelChange(e)}
                error={customerErrorForm.confirmPasswordError}
              />
            </div>

            <div className="mt-3 rounded-lg bg-muted p-3">
              <p className="mb-2 text-xs font-medium text-secondary-text">
                {t("passwordRequirementsTitle")}
              </p>

              <div className="grid grid-cols-1 gap-2 text-xs text-secondary-text sm:grid-cols-2">
                <p className="flex items-center gap-2">
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-secondary-color"
                  />
                  {t("rule1")}
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-secondary-color"
                  />
                  {t("rule2")}
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-secondary-color"
                  />
                  {t("rule3")}
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-secondary-color"
                  />
                  {t("rule4")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Terms */}
        <div className="flex flex-col gap-1 mb-2">
          <div className="mt-5 flex items-start gap-3">
            <input
              checked={customerForm.acceptTerms}
              onChange={(e) =>
                setCustomerForm((pre) => ({
                  ...pre,
                  acceptTerms: e.target.checked,
                }))
              }
              id="terms"
              type="checkbox"
              className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-primary-color"
            />

            <label
              htmlFor="terms"
              className="text-sm leading-6  text-secondary-text"
            >
              {t("agreeText")}{" "}
              <Link
                href="/terms"
                className="font-medium text-primary-color hover:underline"
              >
                {t("termsLink")}
              </Link>{" "}
              {t("andText")}{" "}
              <Link
                href="/privacy"
                className="font-medium text-primary-color hover:underline"
              >
                {t("privacyLink")}
              </Link>
              .
            </label>
          </div>
          {customerErrorForm.acceptTermError && (
            <p className="text-sm text-error-color my-2">
              {customerErrorForm.acceptTermError}
            </p>
          )}
        </div>

        {/* Submit */}
        <div className="space-y-4">
          <Button
            isLoading={isLoading}
            disabled={isLoading}
            label={t("submitButton")}
            type="submit"
            className={`text-primary-foreground  ${isLoading && "  cursor-not-allowed"} `}
          />
          {/* google register */}
          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="shrink-0 text-xs text-secondary-text">
              {tCommon("orContinueWith")}
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className={`${isLoading && "opacity-50 cursor-not-allowed "}`}>
            <GoogleLogin
              useOneTap={true}
              onSuccess={(response) => statefulGoogleRegister(response)}
              onError={() =>
                showToast({
                  title: "google Register",
                  description:
                    "Failed To Register With Google Please try again later",
                  type: "error",
                })
              }
            />
          </div>

          <p className="text-center text-sm text-secondary-text">
            {t("alreadyRegistered")}{" "}
            <Link
              href="/login"
              className="font-semibold text-primary-color transition hover:underline"
            >
              {t("signInLink")}
            </Link>
          </p>
        </div>

        {/* Trust note */}
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-secondary-text">
          <ShieldCheck size={16} className="text-secondary-color" />
          {tCommon("secureHandlingNote")}
        </div>
      </div>
    </form>
  );
};

export default RegisterCustomerForm;
