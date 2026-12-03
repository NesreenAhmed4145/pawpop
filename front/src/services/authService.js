import api from './api';
import { ENDPOINTS } from './endpoints';

const BASE = ENDPOINTS.users;

export const register = async ({ fullName, email, password, phone }) => {
  const body = { FullName: fullName, Email: email, Password: password };
  if (phone) body.Phone = phone;
  const { data } = await api.post(`${BASE}/register`, body);
  return data;
};

export const login = async (email, password) => {
  const { data } = await api.post(`${BASE}/login`, { Email: email, Password: password });
  return data;
};

export const getProfile = async () => {
  const { data } = await api.get(`${BASE}/profile`);
  return data;
};

export const updateProfile = async ({ fullName, phone }, imageFile = null) => {
  const fields = {};
  if (fullName !== undefined) fields.FullName = fullName;
  if (phone !== undefined) fields.Phone = phone;

  if (imageFile) {
    const formData = new FormData();
    Object.entries(fields).forEach(([key, value]) => formData.append(key, value));
    formData.append('ProfileImage', imageFile);
    const { data } = await api.patch(`${BASE}/profile`, formData);
    return data;
  }

  const { data } = await api.patch(`${BASE}/profile`, fields);
  return data;
};

export const changePassword = async (currentPassword, newPassword) => {
  const { data } = await api.patch(`${BASE}/change-password`, {
    CurrentPassword: currentPassword,
    NewPassword: newPassword
  });
  return data;
};
