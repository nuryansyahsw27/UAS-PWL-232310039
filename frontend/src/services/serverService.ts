import api from "./api";

export const getServers =
async () => {

  const token =
    localStorage.getItem(
      "token"
    );

  const response =
    await api.get(
      "/servers",
      {
        headers:{
          Authorization:
          `Bearer ${token}`
        }
      }
    );

  return response.data;
};