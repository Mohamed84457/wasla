import { offeringType } from "./services";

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

// provider profile
export type providerInfoType = {
  id: string;
  legalFullName: string;
  profileImageUrl: string;
  bio: string;
  serviceCategoryId: string;
  serviceCategoryName: string;
  yearsOfExperience: number;
  serviceRadiusM: number;
  ratingAverage: number;
  ratingCount: number;
  completedJobsCount: number;
  isAvailable: boolean;
  offerings: offeringType[];
};

// export interface IProviderProfile {
//   id: string;
//   legalFullName: string;
//   profileImageUrl: string | null;
//   bio: string | null;
//   serviceCategoryId: string;
//   serviceCategoryName: string;
//   yearsOfExperience: number;
//   serviceRadiusM: number;
//   ratingAverage: number;
//   ratingCount: number;
//   completedJobsCount: number;
//   isAvailable: boolean;
//   offerings: offeringType[];
// }

export type VistorProvider = {
  id: string;
  legalFullName: string;
  profileImageUrl: string | null;
  longitude: number;
  latitude: number;
};

export type VistorProviderRequest = {
  CategoryId?: string;
  Lat?: number;
  Lng?: number;
  RadiusM?: number;
  MinRating?: number;
};

export type VistorProviderResponse = VistorProvider[];
