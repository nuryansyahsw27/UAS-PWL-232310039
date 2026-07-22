import api from "./api";

export const getStats = async () => {

  const token =
    localStorage.getItem("token");

  const response =
    await api.get(
      "/metrics/stats",
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  return response.data;
};

export const getHistory =
async () => {

  const token =
    localStorage.getItem("token");

  const response =
    await api.get(
      "/metrics/history",
      {
        headers:{
          Authorization:
          `Bearer ${token}`
        }
      }
    );

  return response.data;
};