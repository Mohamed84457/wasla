import { api } from "../lib/axios";
import { welcomeDashboardType } from "../types/citizen";

const citizenService = {
  welcomeDashboard: () => api.get<welcomeDashboardType>("/api/Citizens/me"),
};

export default citizenService;
