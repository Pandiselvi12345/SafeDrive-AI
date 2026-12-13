import api from './api';

export const driverService = {
  getAll: (params) => api.get('/drivers', { params }).then(r => r.data),
  getById: (id) => api.get(`/drivers/${id}`).then(r => r.data),
  create: (data) => api.post('/drivers', data).then(r => r.data),
  update: (id, data) => api.put(`/drivers/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/drivers/${id}`).then(r => r.data),
  getStats: () => api.get('/drivers/stats').then(r => r.data),
};

export const vehicleService = {
  getAll: (params) => api.get('/vehicles', { params }).then(r => r.data),
  getById: (id) => api.get(`/vehicles/${id}`).then(r => r.data),
  create: (data) => api.post('/vehicles', data).then(r => r.data),
  update: (id, data) => api.put(`/vehicles/${id}`, data).then(r => r.data),
  remove: (id) => api.delete(`/vehicles/${id}`).then(r => r.data),
};
