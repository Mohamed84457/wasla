"use client";
// store
import {
  deleteOffering,
  editServiceOffering,
  getMYOfferings,
} from "@/app/features/providerOfferings/providerOfferingsthunks";
import { useAppDispatch, useAppSelector } from "@/app/hooks/redux";
import showToast from "@/app/utils/showToast";
import { Skeleton } from "@/components/ui/skeleton";
// icons
import { BriefcaseBusiness, CheckCircle, CirclePause } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getOfferingsQueries } from "../utils/extractOfferingQueries";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import OfferingServiceCard from "./offeringCard";
import { PaginationCard } from "@/app/components/Ui/Home/pagination";
import Image from "next/image";
import ConfirmDialog from "@/app/components/Ui/Home/confirmDialog";
import { providerOfferingType } from "@/app/types/services";
import servicesService from "@/app/services/services.service";
const icons = {
  BriefcaseBusiness,
  CheckCircle,
  CirclePause,
};

type IconName = keyof typeof icons;

const ShowCard = ({
  icon,
  number,
  label,
  color = `blue`,
}: {
  icon: IconName;
  number: number;
  label: string;
  color: string;
}) => {
  const Icon = icons[icon];

  return (
    <article className="group flex w-full flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg">
      <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/15">
        <Icon size={24} className="text-primary" />
      </div>

      <div className="space-y-1">
        <p className="text-3xl font-bold tracking-tight text-primary-text">
          {number}
        </p>
        <p className="text-sm font-medium text-secondary-text">{label}</p>
      </div>
    </article>
  );
};

export default function ProviderOfferings() {
  // store
  const {
    offerings,
    loading,
    error,
    deletingOffering,
    errorDelete,
    editingService,
    errorEditService,
  } = useAppSelector((state) => state.myProviderOfferings);
  const dispatch = useAppDispatch();

  // dialog
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const handleCancle = () => {
    setOpenDeleteDialog(false);
  };

  //   handle delete service
  const handleDeleteService = (id: string) => {
    console.log(id);
    setSelectedService(id);
    setOpenDeleteDialog(true);
  };
  //   handle confirm deleting
  const handleDeletingService = async () => {
    if (!selectedService) return;
    try {
      await dispatch(deleteOffering(selectedService)).unwrap();
      showToast({
        title: "service page",
        description: "service deleted successfully",
        type: "success",
      });
    } catch (error) {
      showToast({
        title: "service page",
        description: errorDelete,
        type: "error",
      });
    } finally {
      handleCancle();
    }
  };

  // hadleEditService
  const hadleEditService = (id: string) => {
    if (deletingOffering || editingService) return;
    router.push(`${pathName}/edit/${id}`);
  };

  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();

  const queries = getOfferingsQueries(searchParams);

  const activeFilter = queries.IsActive;

  // handle filtring
  const handleFilterAllServices = () => {
    const params = new URLSearchParams(searchParams);
    params.delete("IsActive");
    params.set("Page", "1");
    router.push(`${pathName}?${params}`);
  };
  const handleFilterActiveServices = () => {
    const params = new URLSearchParams(searchParams);
    params.set("IsActive", "true");
    params.set("Page", "1");
    router.push(`${pathName}?${params}`);
  };
  const handleFilterNonActiveServices = () => {
    const params = new URLSearchParams(searchParams);
    params.set("IsActive", "false");
    params.set("Page", "1");
    router.push(`${pathName}?${params}`);
  };

  //   pagination
  const handleClickNextPage = () => {
    const params = new URLSearchParams(searchParams);
    const nextPage = Number(offerings?.page) + 1;
    params.set("Page", String(nextPage));
    router.push(`${pathName}?${params}`);
  };
  const handleClickPreviousPage = () => {
    const params = new URLSearchParams(searchParams);
    const previuosPage = Math.max(Number(offerings?.page) - 1, 0);
    params.set("Page", String(previuosPage));
    router.push(`${pathName}?${params}`);
  };
  const handleChangePage = (page: number | null) => {
    if (!page || page == Number(offerings?.page) || page < 1) return;

    const params = new URLSearchParams(searchParams);
    params.set("Page", String(page));
    router.push(`${pathName}?${params}`);
  };
  const handleChangePageSize = (pageSize: number | null) => {
    if (!pageSize || pageSize == Number(offerings?.pageSize) || pageSize < 5)
      return;

    const params = new URLSearchParams(searchParams);
    params.set("Page", String(pageSize));
    router.push(`${pathName}?${params}`);
  };

  useEffect(() => {
    const getMyOfferings = async () => {
      try {
        await dispatch(getMYOfferings(queries)).unwrap();
        showToast({
          title: "service page",
          description: "my services offerings fetched success",
          type: "success",
        });
      } catch (err) {
        showToast({
          title: "service page",
          description: error,
          type: "error",
        });
      }
    };
    getMyOfferings();
  }, [searchParams, dispatch]);

  // handle change status
  const handleChageServiceState = async (service: providerOfferingType) => {
    try {
      const formData = new FormData();
      const toggle = !service.isActive;
      formData.append("Title", service.title);
      formData.append("ServiceCategoryId", service.serviceCategoryId);
      formData.append("IsActive", String(toggle));
      await dispatch(
        editServiceOffering({ id: service.id, form: formData }),
      ).unwrap();
    } catch (error) {}
  };

  return (
    <div className="min-h-screen space-y-6 p-3 sm:p-5 lg:p-6">
      {/* header */}
      <header className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight text-primary-text sm:text-3xl">
            My Offering Services
          </h2>
          <p className="text-sm text-secondary-text sm:text-base">
            Manage the services you provide to customers.
          </p>
        </div>

        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
          <BriefcaseBusiness size={17} />
          Provider
        </span>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-6 ">
        <Link
          className="flex items-center justify-center gap-2 rounded-lg bg-primary-color px-6 py-3 text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
          href={"/provider/services/add"}
        >
          add
        </Link>
      </div>

      {/* content */}
      {loading ? (
        <div className="flex flex-col gap-4">
          <Skeleton className="h-32 w-full rounded-xl" />
          <Skeleton className="h-16 w-full rounded-xl" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-56 w-full rounded-xl" />
            ))}
          </div>
        </div>
      ) : offerings && offerings.items.length > 0 ? (
        <div className="space-y-6">
          {/* summary cards */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <ShowCard
              icon="BriefcaseBusiness"
              label="Total Services"
              number={Number(offerings?.items.length ?? 0)}
              color="blue"
            />
          </section>

          {/* filters & add service */}
          <section className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-4 shadow-sm sm:flex-row sm:items-center">
            {/* filter */}
            <div className="flex flex-wrap items-center gap-1 rounded-xl bg-muted p-1">
              <button
                className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  activeFilter == undefined
                    ? "bg-primary text-white shadow-sm"
                    : "text-secondary-text hover:bg-background hover:text-primary-text"
                }`}
                onClick={() => handleFilterAllServices()}
              >
                All
              </button>

              <button
                className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  activeFilter == true
                    ? "bg-primary text-white shadow-sm"
                    : "text-secondary-text hover:bg-background hover:text-primary-text"
                }`}
                onClick={() => handleFilterActiveServices()}
              >
                <span className="inline-flex items-center gap-2">
                  <CheckCircle size={15} />
                  Active
                </span>
              </button>

              <button
                className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  activeFilter == false
                    ? "bg-primary text-white shadow-sm"
                    : "text-secondary-text hover:bg-background hover:text-primary-text"
                }`}
                onClick={() => handleFilterNonActiveServices()}
              >
                <span className="inline-flex items-center gap-2">
                  <CirclePause size={15} />
                  Non Active
                </span>
              </button>
            </div>

            {/* add service */}
            <Link
              href={"/provider/services/add"}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md active:translate-y-0"
            >
              <span className="text-lg leading-none">+</span>
              Add Service
            </Link>
          </section>

          {/* services */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.items.map((offer: providerOfferingType) => (
              <OfferingServiceCard
                loadingEdit={editingService}
                loadingDelete={deletingOffering}
                key={offer.id}
                service={offer}
                onDelete={() => handleDeleteService(offer.id)}
                onEdit={() => hadleEditService(offer.id)}
                onToggleStatus={handleChageServiceState}
              />
            ))}
          </section>

          {/* pagination */}
          <div>
            <PaginationCard
              name="service"
              page={offerings.page}
              pageSize={offerings.pageSize}
              totalPage={offerings.totalPages}
              hasNextPage={offerings.hasNextPage}
              hasPreviousPage={offerings.hasPreviousPage}
              handleClickNextPage={handleClickNextPage}
              handleClickPreviousPage={handleClickPreviousPage}
              handleSelectPage={handleChangePage}
              handleSelectPageSize={handleChangePageSize}
            />
          </div>
        </div>
      ) : (
        <div className="flex min-h-72 flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-border bg-muted/20 px-5 py-8 text-center">
          <Image
            src="/app/empety-page.png"
            height={180}
            width={220}
            className="h-36 w-auto object-contain sm:h-44"
            alt="No customer reviews"
          />

          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-primary-text">
              No services yet
            </h3>
            <p className="max-w-sm text-sm leading-6 text-secondary-text">
              you have no service offerings added yet. will appear here after
              add services.
            </p>
          </div>
        </div>
      )}

      {/* confirm service */}
      <ConfirmDialog
        label="delete Service?"
        description="Are you sure you want to delete this service? This action cannot be undone."
        open={openDeleteDialog}
        onCancel={handleCancle}
        onClick={handleDeletingService}
      />
    </div>
  );
}
