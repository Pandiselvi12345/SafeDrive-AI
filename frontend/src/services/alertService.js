import api from './api';

export const alertService = {
  getAll: (params) => api.get('/alerts', { params }).then(r => r.data),
  getById: (id) => api.get(`/alerts/${id}`).then(r => r.data),
  create: (data) => api.post('/alerts', data).then(r => r.data),
  acknowledge: (id) => api.put(`/alerts/${id}/acknowledge`).then(r => r.data),
  resolve: (id) => api.put(`/alerts/${id}/resolve`).then(r => r.data),
  delete: (id) => api.delete(`/alerts/${id}`).then(r => r.data),
  getStats: () => api.get('/alerts/stats').then(r => r.data),
};
