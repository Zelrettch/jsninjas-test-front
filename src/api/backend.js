import axios from "axios";
import { BASE_URL } from "../constants";
import { heroSchema } from "../validation/hero";

axios.defaults.baseURL = BASE_URL;
axios.defaults.withCredentials = true;

export const fetchHeroes = async (page) => {
  return await axios.get(`/heroes`, { params: { page } });
};

export const fetchHeroById = async (id) => {
  return await axios.get(`/heroes/${id}`);
};

export const createHero = async (heroData) => {
  return await axios.post(`/heroes`, heroData);
};

export const uploadHeroImage = async (id, imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);
  formData.append("heroId", id);

  return await axios.post(`/images`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const updateHero = async (id, heroData) => {
  return await axios.patch(`/heroes/${id}`, heroData);
};

export const deleteImage = async (name) => {
  return await axios.delete(`/images/${name}`);
};

export const deleteHero = async (id) => {
  return await axios.delete(`/heroes/${id}`);
};
