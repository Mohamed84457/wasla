"use client";
// store
import { googleRegister, registerUser } from "@/app/features/auth/auththunks";
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";

// components
import Button from "@/app/components/auth/button";
import InputField from "@/app/components/auth/inputField";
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

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

// support data
import { cityLocations, cities } from "../supportData/regionLocation";
// schema
import {
  citezenSchema,
  googleRegisterStatefulSchema,
} from "@/app/validation/auth.schema";
import { googleResponseCredential } from "@/app/types/auth";

import { GoogleLogin } from "@react-oauth/google";

const RegisterCustomerForm = () => {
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
            Create your account
          </h1>

          <p className="mt-2 text-sm leading-6 text-secondary-text">
            Register as a customer to connect with trusted professionals across
            Egypt.
          </p>
        </div>

        {/* Personal information */}
        <div className="space-y-4">
          <div>
            <h2 className="mb-3 text-sm font-semibold text-primary-text">
              Personal information
            </h2>

            <InputField
              label="Full name"
              name="fullName"
              value={customerForm.fullName}
              onChange={(e) => handelChange(e)}
              error={customerErrorForm.fullNameError}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField
              label="Email address"
              name="email"
              value={customerForm.email}
              onChange={(e) => handelChange(e)}
              error={customerErrorForm.emailError}
            />
            <InputField
              label="Phone number (Egypt)"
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
                customerForm.latitude !== "" &&
                customerForm.longitude !== "" && (
                  <div className="flex items-start gap-2 text-sm text-green-600">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">
                        Location selected successfully
                      </p>
                      <p className="mt-1 break-all text-xs">
                        Latitude: {customerForm.latitude}
                      </p>
                      <p className="break-all text-xs">
                        Longitude: {customerForm.longitude}
                      </p>
                    </div>
                  </div>
                )}

              {customerErrorForm.locationError && (
                <p role="alert" className="mt-1 text-sm text-red-500">
                  {customerErrorForm.locationError}
                </p>
              )}

              {!customerErrorForm.locationError &&
                !successGetLocation &&
                !loadingGetLocation && (
                  <p className="mt-1 text-xs text-secondary-text">
                    Choose your city or allow access to your current location.
                  </p>
                )}
            </div>
          </div>

          {/* Security */}
          <div className="border-t border-gray-100 pt-5">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary-text">
              <Lock size={17} className="text-primary-color" />
              Secure your account
            </h2>

            <div className="space-y-4">
              <InputField
                label="Password"
                name="password"
                type="password"
                value={customerForm.password}
                onChange={(e) => handelChange(e)}
                error={customerErrorForm.passwordError}
              />
              <InputField
                label="Confirm password"
                name="confirmPassword"
                type="password"
                value={customerForm.confirmPassword}
                onChange={(e) => handelChange(e)}
                error={customerErrorForm.confirmPasswordError}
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
          {customerErrorForm.acceptTermError && (
            <p className="text-sm text-red-500 my-2">
              {customerErrorForm.acceptTermError}
            </p>
          )}
        </div>

        {/* Submit */}
        <div className="space-y-4">
          <Button
            disabled={isLoading}
            label="Create Customer Account"
            type="submit"
            className={`text-surface  ${isLoading && "  cursor-not-allowed"} `}
          />
          {/* google register */}
          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="shrink-0 text-xs text-secondary-text">
              OR CONTINUE WITH
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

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

export default RegisterCustomerForm;
