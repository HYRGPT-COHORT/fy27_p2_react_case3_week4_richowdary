import axios from 'axios';

export const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL || 'https://localhost:7280/api';

const apiClient = axios.create({ //created a axios instance
  baseURL: API_BASE_URL,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

function request(config) {
  return apiClient.request(config) //this is http req made
    .then((response) => response.data ?? null) //else null
    .catch((error) => {
      if (!error.response) {
        return Promise.reject(
          new Error('Unable to reach the shopping service. Please try again.')
        );
      }

      const body = error.response.data;
      const message =
        (body &&
          typeof body === 'object' &&
          (body.detail || body.message || body.title)) ||
        (typeof body === 'string' && body) ||
        `Request failed with status ${error.response.status}.`;

      return Promise.reject(new Error(message));
    });
}

export const getProducts = () =>
  request({ url: '/Products' });

export const getProduct = (productId) =>
  request({ url: `/Products/${productId}` });

export const registerUser = (details) =>
  request({
    url: '/User/register',
    method: 'POST',
    data: details,
  });

export const loginUser = (credentials) =>
  request({
    url: '/User/login',
    method: 'POST',
    data: credentials,
  });

export const addCartItem = (item) =>
  request({
    url: '/Cart',
    method: 'POST',
    data: item,
  });

export const getCartSummary = (userId) =>
  request({ url: `/Cart/summary/${userId}` });

export const getUserCartItems = (userId) =>
  request({ url: `/Cart/user/${userId}` });

export const updateCartItem = (cartId, cartQuantity) =>
  request({
    url: `/Cart/${cartId}`,
    method: 'PUT',
    data: { cartQuantity },
  });

export const removeCartItem = (cartId) =>
  request({
    url: `/Cart/${cartId}`,
    method: 'DELETE',
  });

export const checkoutCart = (userId) =>
  request({
    url: `/Cart/checkout/${userId}`,
    method: 'POST',
  });

export const getOrderHistory = (userId) =>
  request({ url: `/Order/history/${userId}` });