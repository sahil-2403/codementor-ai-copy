import api from './axiosInstance.js';

export const roadmapApi = {
  current: () => api.get('/roadmaps/current').then((res) => res.data.data),
  generateOrGet: () => api.post('/roadmaps/generate-or-get').then((res) => res.data.data)
};
