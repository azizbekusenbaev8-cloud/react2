import api from './axios';

export const loginRequest = (credentials) =>
  api.post('/auth/login', credentials);

export const refreshRequest = (refreshToken) =>
  api.post('/auth/refresh', { refreshToken });

export const logoutRequest = () =>
  api.post('/auth/logout').catch(() => {});