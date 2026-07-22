import api from "./api";

export const getNotifications =
  async () => {

      const token =
    localStorage.getItem("token");

    const response =
      await api.get(
        "/notifications/latest",
              {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
      );

    return response.data;

  };