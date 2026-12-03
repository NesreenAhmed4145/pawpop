import api from './api';
import { ENDPOINTS } from './endpoints';

const BASE = ENDPOINTS.bookings;

export const checkAvailability = async (accommodationId, checkInDate, checkOutDate) => {
  const { data } = await api.get(`${BASE}/${accommodationId}/availability`, {
    params: { checkInDate, checkOutDate }
  });
  return data;
};

export const createBooking = async (body) => {
  const { data } = await api.post(BASE, body);
  return data;
};

export const getMyBookings = async () => {
  const { data } = await api.get(`${BASE}/me`);
  return data;
};
export const getBookingById = async (bookingId) => {
  const { data } = await api.get(`${BASE}/${bookingId}`);
  return data;
};

export const updateBooking = async (bookingId, body) => {
  const { data } = await api.patch(`${BASE}/${bookingId}`, body);
  return data;
};

export const cancelBooking = async (bookingId) => {
  const { data } = await api.patch(`${BASE}/${bookingId}/cancel`);
  return data;
};
