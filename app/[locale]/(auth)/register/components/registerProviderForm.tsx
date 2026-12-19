"use client";
// store
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
// thunks
import { registerProvider } from "@/app/features/auth/auththunks";
// services
import categoryService from "@/app/services/category.service";

// components
import Button from "@/app/components/Ui/auth/button";
import InputField from "@/app/components/Ui/auth/inputField";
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
import { cityLocations, cities } from "../../../../config/regionLocation";
import { experianceYears } from "../../../../config/providerSupportData";
// utils
import { getUserLocation } from "@/app/utils/getCurrentLocation";
import showToast from "@/app/utils/showToast";
// validation
import { providerSchema } from "@/app/validation/auth.schema";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import {  VistorCategory } from "@/app/types/category";

const RegisterProviderForm = () => {
  const [Majors, setMajors] = useState<VistorCategory[] | null>(null);

  const t = useTranslations("Auth.register.providerForm");
  const tCustomer = useTranslations("Auth.register.customerForm");
  const tCommon = useTranslations("Auth.common");
  const tCities = useTranslations("SupportData.cities");
  const tMajors = useTranslations("SupportData.majors");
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
    experianceYear: "0" | "1" | "2" | "3" | "4" | "5" | "7" | "8" | "9" | "10";
    acceptTerms: boolean;
  }>({
    fullName: "",
    email: "",
    phoneNumber: "",
    nationalId: "",
    latitude: "",
    longitude: "",
    major: "",
    experianceYear: "0",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });

  useEffect(() => {
    (async () => {
      try {
        const { data } = await categoryService.getAllCategories();
        setMajors(data);
      } catch (error) {}
    })();
  }, [dispatch]);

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
      IdentityNumber: providerRegisterForm.nationalId,
      serviceCategoryId: providerRegisterForm.major,
      yearsOfExperience: providerRegisterForm.experianceYear,
      password: providerRegisterForm.password,
      ConfirmPassword: providerRegisterForm.confirmPassword,
      latitude: providerRegisterForm.latitude,
      longitude: providerRegisterForm.longitude,
    });
    if (!validInput.success) {
      console.log(validInput.error.issues);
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
        if (issue.path[0] === "ConfirmPassword")
          fieldErrors.confirmPasswordError = issue.message;
        if (issue.path[0] === "phoneNumber")
          fieldErrors.phoneNumberError = issue.message;
        if (issue.path[0] === "fullName")
          fieldErrors.fullNameError = issue.message;
        if (issue.path[0] === "IdentityNumber")
          fieldErrors.nationalIdError = issue.message;
        if (issue.path[0] === "yearsOfExperience")
          fieldErrors.experianceYearError = issue.message;
        if (issue.path[0] === "serviceCategoryId")
          fieldErrors.majorError = issue.message;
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
          IdentityNumber: providerRegisterForm.nationalId,
          yearsOfExperience: providerRegisterForm.experianceYear,
          ConfirmPassword: providerRegisterForm.confirmPassword,
          serviceCategoryId: providerRegisterForm.major,
        }),
      ).unwrap();
      showToast({
        title: "Registration",
        description: "Please confirm your email to verify your account",
        type: "info",
      });
      router.push(
        `/verify-email?email=${encodeURIComponent(providerRegisterForm.email)}`,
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
            {t("title")}
          </h1>

          <p className="mt-2 text-sm leading-6 text-secondary-text">
            {t("subtitle")}
          </p>
        </div>

        <div className="space-y-5">
          {/* Personal information */}
          <section>
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary-text">
              <UserRound size={17} className="text-primary-color" />
              {tCustomer("personalInfo")}
            </h2>

            <div className="space-y-4">
              <InputField
                label={tCustomer("fullName")}
                name="fullName"
                error={providerErrorForm.fullNameError}
                value={providerRegisterForm.fullName}
                onChange={(e) => handelChange(e)}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  label={tCustomer("email")}
                  name="email"
                  error={providerErrorForm.emailError}
                  value={providerRegisterForm.email}
                  onChange={(e) => handelChange(e)}
                />
                <InputField
                  label={tCustomer("phoneNumber")}
                  name="phoneNumber"
                  error={providerErrorForm.phoneNumberError}
                  value={providerRegisterForm.phoneNumber}
                  onChange={(e) => handelChange(e)}
                />
              </div>

              <InputField
                label={t("nationalId")}
                name="nationalId"
                error={providerErrorForm.nationalIdError}
                value={providerRegisterForm.nationalId}
                onChange={(e) => handelChange(e)}
              />
            </div>

            <p className="mt-2 text-xs leading-5 text-secondary-text">
              {t("nationalIdHint")}
            </p>
          </section>

          {/* Location */}
          <div>
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary-text">
              <MapPin size={17} className="text-primary-color" />
              {tCustomer("location")}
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
                  ? tCustomer("gettingLocation")
                  : tCustomer("useCurrentLocation")}
              </button>

              {/* Manual location selection */}
              <select
                id="city"
                name="city"
                value={selectedCity}
                onChange={(e) => handelSelectCity(e.target.value)}
                className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-primary-text outline-none transition focus:border-primary-color focus:ring-2 focus:ring-primary-color/15"
              >
                <option value="">{tCustomer("selectCity")}</option>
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
                  {tCustomer("browserLocationPrompt")}
                </p>
              )}

              {!loadingGetLocation &&
                successGetLocation &&
                providerRegisterForm.latitude !== "" &&
                providerRegisterForm.longitude !== "" && (
                  <div className="flex items-start gap-2 text-sm text-success-color">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
                    <div>
                      <p className="font-medium">
                        {tCustomer("locationSelectedSuccess")}
                      </p>
                      <p className="mt-1 break-all text-xs">
                        {tCustomer("latitude")}: {providerRegisterForm.latitude}
                      </p>
                      <p className="break-all text-xs">
                        {tCustomer("longitude")}:{" "}
                        {providerRegisterForm.longitude}
                      </p>
                    </div>
                  </div>
                )}

              {providerErrorForm.locationError && (
                <p role="alert" className="mt-1 text-sm text-error-color">
                  {providerErrorForm.locationError}
                </p>
              )}

              {!providerErrorForm.locationError &&
                !successGetLocation &&
                !loadingGetLocation && (
                  <p className="mt-1 text-xs text-secondary-text">
                    {tCustomer("locationHint")}
                  </p>
                )}
            </div>
          </div>

          {/* Professional information */}
          <section className="border-t border-border pt-5">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary-text">
              <BriefcaseBusiness size={17} className="text-primary-color" />
              {t("professionalInfo")}
            </h2>

            <div className="space-y-4">
              {/* Major */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="category"
                  className="text-sm font-medium text-primary-text"
                >
                  {t("serviceCategory")}
                </label>

                <select
                  id="category"
                  name="major"
                  value={providerRegisterForm.major}
                  onChange={(e) => handelChange(e)}
                  className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-primary-text outline-none transition focus:border-primary-color focus:ring-2 focus:ring-primary-color/15"
                >
                  <option value="" disabled>
                    {t("selectSpecialization")}
                  </option>
                  {Majors &&
                    Majors.map((m) => (
                      <option key={m.id} value={m.id}>
                        {tMajors.has(m.name.toLowerCase())
                          ? tMajors(m.name.toLowerCase())
                          : m.name}
                      </option>
                    ))}
                </select>

                {providerErrorForm.majorError ? (
                  <p role="alert" className="mt-1 text-sm text-error-color">
                    {providerErrorForm.majorError}
                  </p>
                ) : (
                  <p className="text-xs text-secondary-text">
                    {t("categoryHint")}
                  </p>
                )}
              </div>

              {/* Experience */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="experience"
                  className="text-sm font-medium text-primary-text"
                >
                  {t("yearsOfExperience")}
                </label>

                <select
                  id="experience"
                  name="experianceYear"
                  value={providerRegisterForm.experianceYear}
                  onChange={(e) => handelChange(e)}
                  className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-primary-text outline-none transition focus:border-primary-color focus:ring-2 focus:ring-primary-color/15"
                >
                  <option value="" disabled>
                    {t("selectExperience")}
                  </option>
                  {experianceYears.map((e) => (
                    <option key={e.value} value={e.value}>
                      {e.label}
                    </option>
                  ))}
                </select>
                {providerErrorForm.experianceYearError && (
                  <p role="alert" className="mt-1 text-sm text-error-color">
                    {providerErrorForm.experianceYearError}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Password */}
          <section className="border-t border-border pt-5">
            <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-primary-text">
              <Lock size={17} className="text-primary-color" />
              {tCustomer("secureAccount")}
            </h2>

            <div className="space-y-4">
              <InputField
                label={tCustomer("password")}
                type="password"
                error={providerErrorForm.passwordError}
                name="password"
                value={providerRegisterForm.password}
                onChange={(e) => handelChange(e)}
              />
              <InputField
                label={tCustomer("confirmPassword")}
                type="password"
                error={providerErrorForm.confirmPasswordError}
                name="confirmPassword"
                value={providerRegisterForm.confirmPassword}
                onChange={(e) => handelChange(e)}
              />
            </div>

            <div className="mt-3 rounded-lg bg-muted p-3">
              <p className="mb-2 text-xs font-medium text-secondary-text">
                {tCustomer("passwordRequirementsTitle")}
              </p>

              <div className="grid grid-cols-1 gap-2 text-xs text-secondary-text sm:grid-cols-2">
                <p className="flex items-center gap-2">
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-secondary-color"
                  />
                  {tCustomer("rule1")}
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-secondary-color"
                  />
                  {tCustomer("rule2")}
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-secondary-color"
                  />
                  {tCustomer("rule3")}
                </p>
                <p className="flex items-center gap-2">
                  <CheckCircle2
                    size={14}
                    className="shrink-0 text-secondary-color"
                  />
                  {tCustomer("rule4")}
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
              {tCustomer("agreeText")}{" "}
              <Link
                href="/terms"
                className="font-medium text-primary-color hover:underline"
              >
                {tCustomer("termsLink")}
              </Link>{" "}
              {tCustomer("andText")}{" "}
              <Link
                href="/privacy"
                className="font-medium text-primary-color hover:underline"
              >
                {tCustomer("privacyLink")}
              </Link>
              .
            </label>
          </div>
          {providerErrorForm.acceptTermsError && (
            <p className="text-sm text-error-color my-2">
              {providerErrorForm.acceptTermsError}
            </p>
          )}
        </div>

        {/* Submit */}
        <div className="space-y-4">
          <Button
            isLoading={isLoading}
            disabled={isLoading}
            type="submit"
            label={t("submitButton")}
            className={`text-primary-foreground bg-gradient-to-br from-secondary-hover via-secondary-color to-primary-color ${isLoading && "cursor-not-allowed"}`}
          />

          <p className="text-center text-sm text-secondary-text">
            {tCustomer("alreadyRegistered")}{" "}
            <Link
              href="/login"
              className="font-semibold text-primary-color transition hover:underline"
            >
              {tCustomer("signInLink")}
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
export default RegisterProviderForm;
