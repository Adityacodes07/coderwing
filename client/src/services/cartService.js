import api from "./api";

export const addToCart = (data) => {
  return api.post("/cart", data);
};

export const getCart = () => {
  return api.get("/cart");
};

export const removeCartItem = (id) => {
  return api.delete(`/cart/${id}`);
};