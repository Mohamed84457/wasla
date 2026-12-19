export type pendingVerificationRequestsRequest = {
  status?:number;
  page?: number;
  pageSize?: number;
};

export type rejectProviderVerificationRequest = {
  id: string;
  reason?: string;
};
