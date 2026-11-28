import api from './api';

export const jobService = {
  getJobs: async (params = {}) => {
    try {
      const res = await api.get('/jobs', { params });
      if (res.data?.data) return res.data.data;
      if (res.data?.content) return res.data;
    } catch (e) {
      // Backend not accessible on static Vercel
    }
    try {
      const localJobs = JSON.parse(localStorage.getItem('skillgap_jobs_db') || '[]');
      const arr = Array.isArray(localJobs) ? localJobs : [];
      return {
        content: arr,
        totalElements: arr.length
      };
    } catch (_) {
      return { content: [], totalElements: 0 };
    }
  },

  getJobById: async (id) => {
    try {
      const res = await api.get(`/jobs/${id}`);
      return res.data?.data || null;
    } catch (e) {
      try {
        const localJobs = JSON.parse(localStorage.getItem('skillgap_jobs_db') || '[]');
        if (Array.isArray(localJobs)) {
          return localJobs.find(j => String(j.id) === String(id)) || null;
        }
      } catch (_) {}
      return null;
    }
  },

  createJob: async (jobData) => {
    try {
      const res = await api.post('/jobs', jobData);
      return res.data?.data || jobData;
    } catch (e) {
      return jobData;
    }
  },

  deleteJob: async (id) => {
    try {
      const res = await api.delete(`/jobs/${id}`);
      return res.data;
    } catch (e) {
      return { success: true };
    }
  },

  getAllSkills: async () => {
    try {
      const res = await api.get('/skills');
      if (Array.isArray(res.data?.data)) return res.data.data;
      if (Array.isArray(res.data)) return res.data;
    } catch (e) {}
    try {
      const local = JSON.parse(localStorage.getItem('skillgap_admin_skills') || '[]');
      return Array.isArray(local) ? local : [];
    } catch (_) {
      return [];
    }
  },

  getAllCourses: async () => {
    try {
      const res = await api.get('/courses');
      if (Array.isArray(res.data?.data)) return res.data.data;
      if (Array.isArray(res.data)) return res.data;
    } catch (e) {}
    try {
      const local = JSON.parse(localStorage.getItem('skillgap_admin_courses') || '[]');
      return Array.isArray(local) ? local : [];
    } catch (_) {
      return [];
    }
  },
};
