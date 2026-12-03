import api from './api';
import { ENDPOINTS } from './endpoints';

const BASE = ENDPOINTS.accommodations;


export const getAccommodations = async (params = {}) => {
  const query = { ...params };
  if (Array.isArray(query.facilities)) {
    query.facilities = query.facilities.join(',');
  }
  Object.keys(query).forEach((key) => {
    if (query[key] === '' || query[key] === undefined || query[key] === null) delete query[key];
  });

  const { data } = await api.get(BASE, { params: query });
  return data; 
};

export const getAccommodationById = async (id) => {
  const { data } = await api.get(`${BASE}/${id}`);
  return data; 
};
