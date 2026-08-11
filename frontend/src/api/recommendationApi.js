import axiosInstance from "./axiosInstance";

export const recommendationApi = {
  getRecommendations: (limit = 12) => axiosInstance.get("/recommendations", { params: { limit } }),
};

export default recommendationApi;
