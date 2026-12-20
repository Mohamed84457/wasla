
"use client";

import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { useLocale, useTranslations } from "next-intl";

import {
  ShieldCheck,
  Clock3,
  CheckCircle2,
  XCircle,
  Search,
  Phone,
  CalendarDays,
  BriefcaseBusiness,
  X,
  UserRound,
  IdCard,
  FileImage,
  LoaderCircle,
  RefreshCw,
  Users,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  getPendingProviders,
  approveProvider,
  rejectProvider,
} from "@/app/services/admin-provider.service";

/* =========================
   Constants
========================= */

const PAGE_SIZE = 20;

/* =========================
   Types
========================= */

type ProviderStatus = "pending" | "approved" | "rejected";

type ActiveTab = "all" | ProviderStatus;

type Provider = {
  id: string;
  name: string;
  phone: string;
  identityNumber: string;
  category: string;
  date: string;
  experience: number;
  bio: string;
  identityFrontImageUrl: string;
  identityBackImageUrl: string;
  faceImageUrl: string;
  status: ProviderStatus;
  rejectionReason?: string;
};

type PendingProviderApi = {
  providerId: string;
  legalFullName: string;
  contactPhone: string;
  identityNumber: string;
  serviceCategoryId: string;
  serviceCategoryName: string;
  yearsOfExperience: number;
  bio: string;
  identityFrontImageUrl: string;
  identityBackImageUrl: string;
  faceImageUrl: string;
  submittedAt: string;
};

type PendingProvidersResponse = {
  items: PendingProviderApi[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
  hasPreviousPage: boolean;
  hasNextPage: boolean;
};

/* =========================
   Component
========================= */

export default function ProviderVerificationsPage() {
  const locale = useLocale();
  const isArabic = locale === "ar";

  // ترجمة الصفحة من messages/ar.json و messages/en.json
  const t = useTranslations("ProviderVerification");

  /* =========================
     State
  ========================= */

  const [providers, setProviders] = useState<Provider[]>([]);
  const [approvedProviders, setApprovedProviders] = useState<Provider[]>([]);
  const [rejectedProviders, setRejectedProviders] = useState<Provider[]>([]);

  const [activeTab, setActiveTab] = useState<ActiveTab>("all");
  const [search, setSearch] = useState("");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [refreshKey, setRefreshKey] = useState(0);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const [selectedProvider, setSelectedProvider] =
    useState<Provider | null>(null);

  const [modalType, setModalType] =
    useState<"details" | "reject" | null>(null);

  const [rejectReason, setRejectReason] = useState("");
  const [reasonError, setReasonError] = useState("");

  /* =========================
     Fetch Pending Providers
  ========================= */

  useEffect(() => {
    let cancelled = false;

    const loadProviders = async () => {
      try {
        const response = await getPendingProviders(page, PAGE_SIZE);

        if (cancelled) return;

        const data = response.data as PendingProvidersResponse;

        const formattedProviders: Provider[] = (data.items ?? []).map(
          (item) => ({
            id: item.providerId,
            name: item.legalFullName ?? "—",
            phone: item.contactPhone ?? "—",
            identityNumber: item.identityNumber ?? "—",
            category: item.serviceCategoryName ?? "—",

            date: item.submittedAt
              ? new Date(item.submittedAt).toLocaleDateString(
                  isArabic ? "ar-EG" : "en-US"
                )
              : "—",

            experience: item.yearsOfExperience ?? 0,
            bio: item.bio ?? "",

            identityFrontImageUrl: item.identityFrontImageUrl ?? "",
            identityBackImageUrl: item.identityBackImageUrl ?? "",
            faceImageUrl: item.faceImageUrl ?? "",

            status: "pending",
          })
        );

        setProviders(formattedProviders);
        setTotalItems(data.totalCount ?? 0);
        setTotalPages(Math.max(1, data.totalPages ?? 1));
        setError("");
      } catch (err) {
        console.error("Fetch pending providers error:", err);

        if (!cancelled) {
          setError(t("loadingError"));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadProviders();

    return () => {
      cancelled = true;
    };
  }, [page, refreshKey, isArabic, t]);

  /* =========================
     All Providers
  ========================= */

  const allProviders = useMemo(() => {
    return [
      ...providers,
      ...approvedProviders,
      ...rejectedProviders,
    ];
  }, [providers, approvedProviders, rejectedProviders]);

  /* =========================
     Counts
  ========================= */

  // إجمالي الطلبات المعلقة من الباك إند
  const pendingCount = totalItems;

  // الطلبات التي تم قبولها أو رفضها خلال الجلسة الحالية
  const approvedCount = approvedProviders.length;
  const rejectedCount = rejectedProviders.length;

  const allCount = pendingCount + approvedCount + rejectedCount;

  /* =========================
     Filter Providers
  ========================= */

  const filteredProviders = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return allProviders.filter((provider) => {
      const matchesTab =
        activeTab === "all" || provider.status === activeTab;

      const matchesSearch =
        provider.name.toLowerCase().includes(normalizedSearch) ||
        provider.phone.toLowerCase().includes(normalizedSearch);

      return matchesTab && matchesSearch;
    });
  }, [allProviders, activeTab, search]);

  /* =========================
     Helpers
  ========================= */

  const changeTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    setSearch("");
    setPage(1);
    setMessage("");
  };

  const closeModal = () => {
    setSelectedProvider(null);
    setModalType(null);
    setRejectReason("");
    setReasonError("");
  };

  const openDetails = (provider: Provider) => {
    setSelectedProvider(provider);
    setModalType("details");
  };

  const openRejectModal = (provider: Provider) => {
    setSelectedProvider(provider);
    setRejectReason("");
    setReasonError("");
    setMessage("");
    setModalType("reject");
  };

  const getStatusLabel = (status: ProviderStatus) => {
    if (status === "pending") return t("pendingStatus");
    if (status === "approved") return t("approvedStatus");

    return t("rejectedStatus");
  };

  const getStatusStyle = (status: ProviderStatus) => {
    if (status === "pending") {
      return "bg-amber-50 text-warning-color border-amber-200";
    }

    if (status === "approved") {
      return "bg-green-50 text-success-color border-green-200";
    }

    return "bg-red-50 text-error-color border-red-200";
  };

  const getEmptyMessage = () => {
    if (search.trim()) return t("noResults");

    if (activeTab === "pending") return t("noPending");
    if (activeTab === "approved") return t("noApproved");
    if (activeTab === "rejected") return t("noRejected");

    return t("noResults");
  };

  /* =========================
     Refresh
  ========================= */

  const handleRefresh = () => {
    setLoading(true);
    setError("");
    setMessage("");
    setRefreshKey((prev) => prev + 1);
  };

  /* =========================
     Approve Provider
  ========================= */

  const handleApprove = async (provider: Provider) => {
    const confirmed = window.confirm(
      `${t("confirmApprove")} ${provider.name}?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(provider.id);
      setError("");
      setMessage("");

      await approveProvider(provider.id);

      const approvedProvider: Provider = {
        ...provider,
        status: "approved",
      };

      setProviders((prev) =>
        prev.filter((item) => item.id !== provider.id)
      );

      setApprovedProviders((prev) => [
        approvedProvider,
        ...prev,
      ]);

      setTotalItems((prev) => Math.max(0, prev - 1));

      setMessage(t("approvedMessage"));

      if (selectedProvider?.id === provider.id) {
        closeModal();
      }
    } catch (err) {
      console.error("Approve provider error:", err);
      setError(t("actionError"));
    } finally {
      setActionLoading(null);
    }
  };

  /* =========================
     Reject Provider
  ========================= */

  const handleReject = async () => {
    if (!rejectReason.trim()) {
      setReasonError(t("requiredReason"));
      return;
    }

    if (!selectedProvider) return;

    try {
      setActionLoading(selectedProvider.id);
      setError("");
      setMessage("");

      await rejectProvider(
        selectedProvider.id,
        rejectReason.trim()
      );

      const rejectedProvider: Provider = {
        ...selectedProvider,
        status: "rejected",
        rejectionReason: rejectReason.trim(),
      };

      setProviders((prev) =>
        prev.filter((item) => item.id !== selectedProvider.id)
      );

      setRejectedProviders((prev) => [
        rejectedProvider,
        ...prev,
      ]);

      setTotalItems((prev) => Math.max(0, prev - 1));

      closeModal();
      setMessage(t("rejectedMessage"));
    } catch (err) {
      console.error("Reject provider error:", err);
      setError(t("actionError"));
    } finally {
      setActionLoading(null);
    }
  };

  /* =========================
     Pagination
  ========================= */

  const startIndex =
    totalItems === 0
      ? 0
      : (page - 1) * PAGE_SIZE + 1;

  const endIndex = Math.min(page * PAGE_SIZE, totalItems);

  /* =========================
     Render
  ========================= */

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-full w-full space-y-6"
    >
      {/* Header */}

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary-color">
            <ShieldCheck size={30} />
          </div>

          <div>
            <p className="mb-1 text-sm font-semibold text-primary-color">
              {t("admin")}
            </p>

            <h1 className="text-2xl font-bold text-primary-text md:text-3xl">
              {t("title")}
            </h1>

            <p className="mt-2 text-sm text-secondary-text">
              {t("subtitle")}
            </p>
          </div>
        </div>

        <button
          onClick={handleRefresh}
          disabled={loading}
          className="flex w-fit items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-primary-text transition hover:bg-accent disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />

          {t("refresh")}
        </button>
      </div>

      {/* Messages */}

      {message && (
        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-success-color">
          {message}
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-error-color">
          {error}
        </div>
      )}

      {/* Statistics Cards */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {/* Total */}

        <button
          onClick={() => changeTab("all")}
          className={`rounded-2xl border bg-card p-5 text-start transition hover:shadow-sm ${
            activeTab === "all"
              ? "border-primary-color ring-1 ring-primary-color"
              : "border-border"
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-secondary-text">
              {t("total")}
            </p>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary-color">
              <Users size={23} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-bold text-primary-text">
            {allCount}
          </h2>

          <p className="mt-1 text-xs text-secondary-text">
            {t("all")}
          </p>
        </button>

        {/* Pending */}

        <button
          onClick={() => changeTab("pending")}
          className={`rounded-2xl border bg-card p-5 text-start transition hover:shadow-sm ${
            activeTab === "pending"
              ? "border-primary-color ring-1 ring-primary-color"
              : "border-border"
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-secondary-text">
              {t("pending")}
            </p>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-warning-color">
              <Clock3 size={23} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-bold text-warning-color">
            {pendingCount}
          </h2>

          <p className="mt-1 text-xs text-secondary-text">
            {t("pendingStatus")}
          </p>
        </button>

        {/* Approved */}

        <button
          onClick={() => changeTab("approved")}
          className={`rounded-2xl border bg-card p-5 text-start transition hover:shadow-sm ${
            activeTab === "approved"
              ? "border-primary-color ring-1 ring-primary-color"
              : "border-border"
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-secondary-text">
              {t("approved")}
            </p>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-success-color">
              <CheckCircle2 size={23} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-bold text-success-color">
            {approvedCount}
          </h2>

          <p className="mt-1 text-xs text-secondary-text">
            {t("approvedStatus")}
          </p>
        </button>

        {/* Rejected */}

        <button
          onClick={() => changeTab("rejected")}
          className={`rounded-2xl border bg-card p-5 text-start transition hover:shadow-sm ${
            activeTab === "rejected"
              ? "border-primary-color ring-1 ring-primary-color"
              : "border-border"
          }`}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-secondary-text">
              {t("rejected")}
            </p>

            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-error-color">
              <XCircle size={23} />
            </div>
          </div>

          <h2 className="mt-4 text-3xl font-bold text-error-color">
            {rejectedCount}
          </h2>

          <p className="mt-1 text-xs text-secondary-text">
            {t("rejectedStatus")}
          </p>
        </button>
      </div>

      {/* Status Tabs + Search */}

      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {/* All */}

          <button
            onClick={() => changeTab("all")}
            className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
              activeTab === "all"
                ? "bg-primary-color text-white"
                : "bg-muted text-secondary-text hover:bg-accent hover:text-primary-text"
            }`}
          >
            <BriefcaseBusiness size={17} className="text-primary-color"/>

            {t("all")}

            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                activeTab === "all"
                  ? "bg-white/20 text-white"
                  : "bg-background text-secondary-text"
              }`}
            >
              {allCount}
            </span>
          </button>

          {/* Pending */}

          <button
            onClick={() => changeTab("pending")}
            className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
              activeTab === "pending"
                ? "bg-primary-color text-white"
                : "bg-muted text-secondary-text hover:bg-accent hover:text-primary-text"
            }`}
          >
            <Clock3 size={17} className="text-warning-color"/>

            {t("pending")}

            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                activeTab === "pending"
                  ? "bg-white/20 text-white"
                  : "bg-background text-secondary-text"
              }`}
            >
              {pendingCount}
            </span>
          </button>

          {/* Approved */}

          <button
            onClick={() => changeTab("approved")}
            className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
              activeTab === "approved"
                ? "bg-primary-color text-white"
                : "bg-muted text-secondary-text hover:bg-accent hover:text-primary-text"
            }`}
          >
            <CheckCircle2 size={17} className=" text-success-color" />

            {t("approved")}

            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                activeTab === "approved"
                  ? "bg-white/20 text-white"
                  : "bg-background text-secondary-text"
              }`}
            >
              {approvedCount}
            </span>
          </button>

          {/* Rejected */}

          <button
            onClick={() => changeTab("rejected")}
            className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition ${
              activeTab === "rejected"
                ? "bg-primary-color text-white"
                : "bg-muted text-secondary-text hover:bg-accent hover:text-primary-text"
            }`}
          >
            <XCircle size={17} className="text-error-color"/>

            {t("rejected")}

            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                activeTab === "rejected"
                  ? "bg-white/20 text-white"
                  : "bg-background text-secondary-text"
              }`}
            >
              {rejectedCount}
            </span>
          </button>
        </div>

        {/* Search */}

        <div className="relative w-full xl:max-w-sm">
          <Search
            size={19}
            className={`absolute top-1/2 -translate-y-1/2 text-secondary-text ${
              isArabic ? "right-4" : "left-4"
            }`}
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("search")}
            className={`w-full rounded-xl border border-border bg-card py-3 text-sm text-primary-text outline-none transition placeholder:text-secondary-text focus:border-primary-color focus:ring-2 focus:ring-primary-color/10 ${
              isArabic ? "pr-12 pl-4" : "pl-12 pr-4"
            }`}
          />
        </div>
      </div>

      {/* Providers Table */}

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border p-5">
          <h2 className="font-bold text-primary-text">
            {activeTab === "all"
              ? t("total")
              : activeTab === "pending"
                ? t("pending")
                : activeTab === "approved"
                  ? t("approved")
                  : t("rejected")}
          </h2>

          <span className="text-sm text-secondary-text">
            {filteredProviders.length} {t("requestsCount")}
          </span>
        </div>

        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-secondary-text">
            <LoaderCircle
              size={32}
              className="animate-spin text-primary-color"
            />

            <p className="text-sm">{t("loading")}</p>
          </div>
        ) : filteredProviders.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center gap-3 px-4 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-secondary-text">
              <Users size={26} />
            </div>

            <p className="text-sm text-secondary-text">
              {getEmptyMessage()}
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table */}

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[850px] text-start">
                <thead className="bg-muted">
                  <tr className="text-sm text-secondary-text">
                    <th className="px-5 py-4 font-semibold">
                      {t("provider")}
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      {t("contact")}
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      {t("category")}
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      {t("date")}
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      {t("status")}
                    </th>

                    <th className="px-5 py-4 font-semibold">
                      {t("actions")}
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProviders.map((provider) => (
                    <tr
                      key={provider.id}
                      className="border-t border-border transition hover:bg-muted/50"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary-color">
                            <UserRound size={20} />
                          </div>

                          <span className="font-semibold text-primary-text">
                            {provider.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-secondary-text">
                        {provider.phone}
                      </td>

                      <td className="px-5 py-4 text-sm text-primary-text">
                        {provider.category}
                      </td>

                      <td className="px-5 py-4 text-sm text-secondary-text">
                        {provider.date}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            provider.status
                          )}`}
                        >
                          {getStatusLabel(provider.status)}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openDetails(provider)}
                            title={t("details")}
                            className="rounded-lg border border-border p-2 text-primary-color transition hover:bg-accent"
                          >
                            <Eye size={17} />
                          </button>

                          {provider.status === "pending" && (
                            <>
                              <button
                                onClick={() => handleApprove(provider)}
                                disabled={actionLoading === provider.id}
                                title={t("approve")}
                                className="rounded-lg border border-green-200 p-2 text-success-color transition hover:bg-green-50 disabled:opacity-50"
                              >
                                {actionLoading === provider.id ? (
                                  <LoaderCircle
                                    size={17}
                                    className="animate-spin"
                                  />
                                ) : (
                                  <CheckCircle2 size={17} />
                                )}
                              </button>

                              <button
                                onClick={() => openRejectModal(provider)}
                                disabled={actionLoading === provider.id}
                                title={t("reject")}
                                className="rounded-lg border border-red-200 p-2 text-error-color transition hover:bg-red-50 disabled:opacity-50"
                              >
                                <XCircle size={17} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}

            <div className="space-y-3 p-4 md:hidden">
              {filteredProviders.map((provider) => (
                <div
                  key={provider.id}
                  className="rounded-xl border border-border p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-primary-color">
                        <UserRound size={20} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-semibold text-primary-text">
                          {provider.name}
                        </h3>

                        <p className="mt-1 text-xs text-secondary-text">
                          {provider.category}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full border px-2 py-1 text-xs font-semibold ${getStatusStyle(
                        provider.status
                      )}`}
                    >
                      {getStatusLabel(provider.status)}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-secondary-text">
                    <p className="flex items-center gap-2">
                      <Phone size={15} />
                      {provider.phone}
                    </p>

                    <p className="flex items-center gap-2">
                      <CalendarDays size={15} />
                      {provider.date}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-3">
                    <button
                      onClick={() => openDetails(provider)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-semibold text-primary-color"
                    >
                      <Eye size={16} />
                      {t("details")}
                    </button>

                    {provider.status === "pending" && (
                      <>
                        <button
                          onClick={() => handleApprove(provider)}
                          disabled={actionLoading === provider.id}
                          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary-color px-3 py-2 text-sm font-semibold text-white disabled:opacity-50"
                        >
                          {actionLoading === provider.id ? (
                            <LoaderCircle
                              size={16}
                              className="animate-spin"
                            />
                          ) : (
                            <CheckCircle2 size={16} />
                          )}

                          {t("approve")}
                        </button>

                        <button
                          onClick={() => openRejectModal(provider)}
                          disabled={actionLoading === provider.id}
                          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-error-color disabled:opacity-50"
                        >
                          <XCircle size={16} />
                          {t("reject")}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Pagination */}

        {activeTab === "pending" && totalItems > 0 && (
          <div className="flex flex-col items-center justify-between gap-3 border-t border-border px-5 py-4 sm:flex-row">
            <p className="text-sm text-secondary-text">
              {t("showing")} {startIndex} - {endIndex} {t("of")} {totalItems}
            </p>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                disabled={page <= 1 || loading}
                className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-semibold text-primary-text transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isArabic ? (
                  <ChevronRight size={16} />
                ) : (
                  <ChevronLeft size={16} />
                )}

                {t("previous")}
              </button>

              <span className="px-2 text-sm font-semibold text-primary-text">
                {page} / {totalPages}
              </span>

              <button
                onClick={() =>
                  setPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={page >= totalPages || loading}
                className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm font-semibold text-primary-text transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
              >
                {t("next")}

                {isArabic ? (
                  <ChevronLeft size={16} />
                ) : (
                  <ChevronRight size={16} />
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Details / Reject Modal */}

      {selectedProvider && modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-8 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-2xl">
            {/* Modal Header */}

            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-primary-text">
                {modalType === "details"
                  ? t("details")
                  : t("rejectTitle")}
              </h2>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-secondary-text transition hover:bg-accent"
              >
                <X size={20} />
              </button>
            </div>

            {/* Details Modal */}

            {modalType === "details" && (
              <div className="space-y-5">
                <div className="flex items-center gap-4 rounded-xl bg-muted p-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-primary-color">
                    <UserRound size={28} />
                  </div>

                  <div>
                    <h3 className="font-bold text-primary-text">
                      {selectedProvider.name}
                    </h3>

                    <p className="mt-1 text-sm text-secondary-text">
                      {selectedProvider.category}
                    </p>

                    <span
                      className={`mt-2 inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        selectedProvider.status
                      )}`}
                    >
                      {getStatusLabel(selectedProvider.status)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <InfoItem
                    icon={<Phone size={18} />}
                    label={t("contact")}
                    value={selectedProvider.phone}
                  />

                  <InfoItem
                    icon={<IdCard size={18} />}
                    label={t("identity")}
                    value={selectedProvider.identityNumber}
                  />

                  <InfoItem
                    icon={<BriefcaseBusiness size={18} />}
                    label={t("category")}
                    value={selectedProvider.category}
                  />

                  <InfoItem
                    icon={<Clock3 size={18} />}
                    label={t("experience")}
                    value={`${selectedProvider.experience} ${t("years")}`}
                  />

                  <InfoItem
                    icon={<CalendarDays size={18} />}
                    label={t("date")}
                    value={selectedProvider.date}
                  />
                </div>

                <div className="rounded-xl border border-border p-4">
                  <h3 className="mb-2 text-sm font-semibold text-primary-text">
                    {t("bio")}
                  </h3>

                  <p className="whitespace-pre-wrap text-sm leading-7 text-secondary-text">
                    {selectedProvider.bio || t("notAvailable")}
                  </p>
                </div>

                {selectedProvider.status === "rejected" &&
                  selectedProvider.rejectionReason && (
                    <div className="rounded-xl border border-error-color/30 bg-red-50 p-4">
                      <h3 className="mb-2 text-sm font-semibold text-error-color">
                        {t("reasonLabel")}
                      </h3>

                      <p className="text-sm text-primary-text">
                        {selectedProvider.rejectionReason}
                      </p>
                    </div>
                  )}

                {/* Documents */}

                <div>
                  <h3 className="mb-3 text-sm font-bold text-primary-text">
                    {t("documents")}
                  </h3>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[
                      {
                        title: t("frontImage"),
                        url: selectedProvider.identityFrontImageUrl,
                      },
                      {
                        title: t("backImage"),
                        url: selectedProvider.identityBackImageUrl,
                      },
                      {
                        title: t("faceImage"),
                        url: selectedProvider.faceImageUrl,
                      },
                    ].map((image, index) => (
                      <div
                        key={index}
                        className="overflow-hidden rounded-xl border border-border"
                      >
                        <div className="flex h-36 items-center justify-center bg-muted">
                          {image.url ? (
                            <a
                              href={image.url}
                              target="_blank"
                              rel="noreferrer"
                              className="h-full w-full"
                            >
                              <img
                                src={image.url}
                                alt={image.title}
                                className="h-full w-full object-cover"
                              />
                            </a>
                          ) : (
                            <FileImage
                              size={32}
                              className="text-secondary-text"
                            />
                          )}
                        </div>

                        <p className="p-2 text-center text-xs font-medium text-primary-text">
                          {image.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={closeModal}
                  className="w-full rounded-xl bg-primary-color px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
                >
                  {t("close")}
                </button>
              </div>
            )}

            {/* Reject Modal */}

            {modalType === "reject" && (
              <div className="space-y-5">
                <p className="text-sm leading-6 text-secondary-text">
                  {t("rejectDesc")}
                </p>

                <div className="rounded-xl bg-muted p-4">
                  <p className="text-sm font-semibold text-primary-text">
                    {selectedProvider.name}
                  </p>

                  <p className="mt-1 text-xs text-secondary-text">
                    {selectedProvider.category}
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-primary-text">
                    {t("reason")}
                  </label>

                  <textarea
                    value={rejectReason}
                    onChange={(e) => {
                      setRejectReason(e.target.value);
                      setReasonError("");
                    }}
                    rows={4}
                    placeholder={t("reasonPlaceholder")}
                    className="w-full resize-none rounded-xl border border-border bg-card p-3 text-sm text-primary-text outline-none transition placeholder:text-secondary-text focus:border-primary-color focus:ring-2 focus:ring-primary-color/10"
                  />

                  {reasonError && (
                    <p className="mt-2 text-sm text-error-color">
                      {reasonError}
                    </p>
                  )}
                </div>

                <div className="flex flex-col-reverse gap-3 sm:flex-row">
                  <button
                    onClick={closeModal}
                    disabled={actionLoading === selectedProvider.id}
                    className="flex-1 rounded-xl border border-border px-4 py-3 text-sm font-semibold text-primary-text transition hover:bg-muted disabled:opacity-50"
                  >
                    {t("cancel")}
                  </button>

                  <button
                    onClick={handleReject}
                    disabled={actionLoading === selectedProvider.id}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-error-color px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {actionLoading === selectedProvider.id && (
                      <LoaderCircle
                        size={18}
                        className="animate-spin"
                      />
                    )}

                    {t("confirmReject")}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================
   Info Item
========================= */

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-border p-4">
      <div className="mb-2 flex items-center gap-2 text-secondary-text">
        {icon}

        <span className="text-xs font-medium">{label}</span>
      </div>

      <p className="break-words text-sm font-semibold text-primary-text">
        {value}
      </p>
    </div>
  );
}
