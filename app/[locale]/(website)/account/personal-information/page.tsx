"use client";

import Image from "next/image";
import {
  UserRound,
  Mail,
  MapPin,
  CalendarDays,
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  Pencil,
  BriefcaseBusiness,
} from "lucide-react";

// store
import { useAppSelector, useAppDispatch } from "@/app/hooks/redux";
import { changeProfileImage } from "@/app/features/auth/auththunks";

import { formateDate } from "@/app/utils/formatDate";
import { useState } from "react";
import ImageDialog from "../components/DialogChangeImage";
import showToast from "@/app/utils/showToast";
import { useTranslations } from "next-intl";

export default function PersonalInformationPage() {
  // translator
  const t = useTranslations("Account.PersonalProfile");

  const NEXT_PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

  const dispatch = useAppDispatch();

  const { user, changeImageProfileError, changingImageProfile } =
    useAppSelector((state) => state.auth);

  if (!user) return;
  const formattedDate = formateDate(user?.createdAt);

  const [open, setOpen] = useState(false);
  const handleUpdateProfileImage = async (file: File) => {
    const formData = new FormData();
    formData.append("ProfileImage", file);
    try {
      await dispatch(changeProfileImage(formData));
      showToast({
        title: t("toast.title"),
        description: t("toast.successDescription"),
        type: "success",
      });
    } catch (error) {
      showToast({
        title: t("toast.title"),
        description: changeImageProfileError ?? t("toast.faildDescription"),
        type: "error",
      });
    }
  };
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 p-4 md:p-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t("title")}
          </h1>
          <p className="text-sm text-gray-500 mt-1">{t("description")}</p>
        </div>

        {/* Profile Header */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <div className="relative w-24 h-24 shrink-0 rounded-full overflow-hidden bg-blue-50 dark:bg-blue-950 flex items-center justify-center">
              {user.profileImageUrl ? (
                <Image
                  src={`${NEXT_PUBLIC_API_URL}${user.profileImageUrl}`}
                  alt={user.fullName}
                  fill
                  className="object-cover"
                  unoptimized
                />
              ) : (
                <UserRound size={40} className="text-[#0784cc]" />
              )}
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {user.fullName}
              </h2>

              <p className="text-gray-500 text-sm mt-1">{user.email}</p>

              <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
                {user.roles.map((role) => (
                  <span
                    key={role}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            <button
              disabled={changingImageProfile}
              className={` ${changingImageProfile ? " cursor-not-allowed bg-muted-foreground" : ""} flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0784cc] text-white text-sm hover:bg-blue-700 transition `}
              onClick={() => setOpen(true)}
            >
              <Pencil size={16} />
              {user.profileImageUrl
                ? t("changeProfileImage.changeButton")
                : t("changeProfileImage.addButton")}
            </button>
          </div>
        </section>

        {/* Account Status */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-green-50 dark:bg-green-950">
                <ShieldCheck className="text-green-600" size={22} />
              </div>
              <div>
                <p className="text-sm text-gray-500">{t("status.title")}</p>
                <p
                  className={`font-semibold text-sm mt-1 ${user.isActive ? "text-green-600" : "text-red-500"}`}
                >
                  {user.isActive ? t("status.active") : t("status.inactive")}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-5">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950">
                {user.emailConfirmed ? (
                  <CheckCircle2 className="text-blue-600" size={22} />
                ) : (
                  <ShieldAlert className="text-amber-500" size={22} />
                )}
              </div>
              <div>
                <p className="text-sm text-gray-500">{t("verified.title")}</p>
                <p
                  className={`font-semibold text-sm mt-1 ${user.emailConfirmed ? "text-green-600" : "text-amber-500"}`}
                >
                  {user.emailConfirmed
                    ? t("verified.verified")
                    : t("verified.notVerified")}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Personal Information */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white">
                {t("personalInformation.title")}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {t("personalInformation.description")}
              </p>
            </div>
            <UserRound className="text-[#0784cc]" size={22} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InfoItem
              icon={<UserRound size={18} />}
              label={t("personalInformation.FullName")}
              value={user.fullName}
            />

            <InfoItem
              icon={<Mail size={18} />}
              label={t("personalInformation.EmailAddress")}
              value={user.email}
            />

            <InfoItem
              icon={<MapPin size={18} />}
              label={t("personalInformation.Address")}
              value={user.addressText || t("personalInformation.noAddress")}
            />

            <InfoItem
              icon={<CalendarDays size={18} />}
              label={t("personalInformation.MemberSince")}
              value={formattedDate}
            />
          </div>
        </section>

        {/* Account Information */}
        <section className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
          <div className="flex items-center gap-3 mb-5">
            <BriefcaseBusiness className="text-[#0784cc]" size={22} />
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white">
                {t("personalInformation.AccountInformation.title")}
              </h3>
              <p className="text-sm text-gray-500">
               {t("personalInformation.AccountInformation.description")}
               </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-sm text-gray-500">{t("personalInformation.AccountInformation.UserID")}</span>
              <span className="text-sm text-gray-800 dark:text-gray-200 break-all">
                {user.id}
              </span>
            </div>

            <div className="h-px bg-gray-100 dark:bg-gray-800" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="text-sm text-gray-500">{t("personalInformation.AccountInformation.AccountRoles")}</span>
              <span className="text-sm text-gray-800 dark:text-gray-200">
                {user.roles.join(", ")}
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* dialog */}
      <ImageDialog
        open={open}
        onClose={() => setOpen(false)}
        onSelect={handleUpdateProfileImage}
      />
    </main>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | undefined;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-[#0784cc]">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500 mb-1">{label}</p>
        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 break-words">
          {value}
        </p>
      </div>
    </div>
  );
}
