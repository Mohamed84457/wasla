import { api } from "../lib/axios";
// types
import {  VistorCategory } from "../types/category";

const categoryService = {
  getAllCategories: () => api.get<VistorCategory[]>("/api/service-categories"),
 
};

export default categoryService;
