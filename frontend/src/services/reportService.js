import api from './api';

export const reportService = {
  getAll: (params) => api.get('/reports', { params }).then(r => r.data),
  getById: (id) => api.get(`/reports/${id}`).then(r => r.data),
  generate: (data) => api.post('/reports/generate', data).then(r => r.data),
  download: async (id, title) => {
    const res = await api.get(`/reports/${id}/download`, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([res.data], { type: 'text/html' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `SafeDrive_Report_${id}.html`;
    a.click();
    window.URL.revokeObjectURL(url);
  },
  delete: (id) => api.delete(`/reports/${id}`).then(r => r.data),
};
