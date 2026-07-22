import api from "./api";

const token =
localStorage.getItem("token");
export async function getPrediction() {

  const response =
    await api.get(
      "/prediction/latest",
            {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  return response.data;

};

export const getPredictionStats =
async () => {

  const response =
    await api.get(
      "/prediction/stats",
            {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  return response.data;

};

export const getModelAccuracy =
async () => {

  const token =
    localStorage.getItem("token");

  const response =
    await api.get(
      "/prediction/accuracy",
      {
        headers: {
          Authorization:
            `Bearer ${token}`
        }
      }
    );

  return response.data;

};