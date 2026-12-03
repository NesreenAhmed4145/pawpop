import api from './api';
import { ENDPOINTS } from './endpoints';

const BASE = ENDPOINTS.adoption;

export const createAdoptionRequest = async (petId, notes = '') => {
  const { data } = await api.post(BASE, { petId, Notes: notes });
  return data;
};

export const getMyRequests = async () => {
  const { data } = await api.get(`${BASE}/my-requests`);
  return data;
};
export const getReceivedRequests = async () => {
  const { data } = await api.get(`${BASE}/my-pet-requests`);
  return data;
};
export const updateRequestStatus = async (id, status) => {
  const { data } = await api.patch(`${BASE}/${id}/status`, { Status: status });
  return data;
};

export const cancelRequest = async (id) => {
  const { data } = await api.patch(`${BASE}/${id}/cancel`);
  return data;
};

export const getAllRequests = async () => {
  const { data } = await api.get(`${BASE}/admin/all`);
  return data;
};
