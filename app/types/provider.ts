export type ProviderVerifiedStatus =
  | "Incomplete"
  | "Pending"
  | "Approved"
  | "Rejected"
  | "Suspended";

export type ProviderType = {
  providerProfileId: string;
  userId: string;
  legalFullName: string;
  email: string;
  contactPhone: string;
  emailConfirmed: boolean;
  profileImageUrl: string | null;
  bio: string | null;
  serviceCategoryId: string | null;
  serviceCategoryName: string | null;
  yearsOfExperience: number;
  addressText: string | null;
  status: ProviderVerifiedStatus;
  ratingAverage: Float16Array;
  isAvailable: boolean;
  activeOfferingsCount: number;
  completedJobsCount: number;
};

export type applicationType = {
  status: ProviderVerifiedStatus;
  reviewedAt: string | null;
};
