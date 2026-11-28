import api from './api';

export const skillGapService = {
  analyzeGap: async (payload) => {
    try {
      const res = await api.post('/advisor/analyze', payload);
      return res.data?.data || null;
    } catch (e) {
      console.warn('API analyzeGap network fallback:', e);
      return null;
    }
  },

  getHistory: async () => {
    try {
      const res = await api.get('/advisor/history');
      if (Array.isArray(res.data?.data)) return res.data.data;
      if (Array.isArray(res.data)) return res.data;
    } catch (e) {
      // Backend not accessible on static Vercel
    }
    try {
      const local = JSON.parse(localStorage.getItem('skillgap_scan_history') || '[]');
      return Array.isArray(local) ? local : [];
    } catch (_) {
      return [];
    }
  },
};
