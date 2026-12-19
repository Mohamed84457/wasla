export type welcomeDashboardType = {
  userId: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  emailConfirmed: boolean;
  profileImageUrl: string | null;
  addressText: string;
  totalServiceRequests: number;
  completedServiceRequests: number;
};
