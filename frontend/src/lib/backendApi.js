// ==============================================================================
// Backend API Service — wraps all Express/MongoDB backend calls
// Used when VITE_API_URL is configured (production / staging mode)
// ==============================================================================

import { api } from './api.js';

// ---- AUTH ----
export const authApi = {
  login:   (email, password)       => api.post('/api/auth/login', { email, password }),
  register:(email, password, full_name) => api.post('/api/auth/register', { email, password, full_name }),
  me:      ()                      => api.get('/api/auth/me'),
  updateProfile: (data)            => api.patch('/api/auth/profile', data),
};

// ---- DASHBOARD ----
export const dashboardApi = {
  getMetrics: () => api.get('/api/dashboard/metrics'),
};

// ---- COMPANIES ----
export const companiesApi = {
  getAll:  (filters = {})  => api.get('/api/companies', filters),
  getById: (id)             => api.get(`/api/companies/${id}`),
  create:  (data)           => api.post('/api/companies', data),
  update:  (id, data)       => api.patch(`/api/companies/${id}`, data),
  delete:  (id)             => api.delete(`/api/companies/${id}`),
  getActivities: (id)       => api.get(`/api/companies/${id}/activities`),
  getProjects:   (id)       => api.get(`/api/companies/${id}/projects`),
};

// ---- PROJECTS ----
export const projectsApi = {
  getAll:   ()         => api.get('/api/projects'),
  getById:  (id)       => api.get(`/api/projects/${id}`),
  create:   (data)     => api.post('/api/projects', data),
  update:   (id, data) => api.patch(`/api/projects/${id}`, data),
  delete:   (id)       => api.delete(`/api/projects/${id}`),
  getMappings: (id)    => api.get(`/api/projects/${id}/mappings`),
};

// ---- PRODUCTS ----
export const productsApi = {
  getAll:   (projectId)  => api.get('/api/products', projectId ? { project_id: projectId } : {}),
  getById:  (id)         => api.get(`/api/products/${id}`),
  create:   (data)       => api.post('/api/products', data),
  update:   (id, data)   => api.patch(`/api/products/${id}`, data),
  delete:   (id)         => api.delete(`/api/products/${id}`),
};

// ---- MAPPINGS ----
export const mappingsApi = {
  getAll:    (filters = {}) => api.get('/api/mappings', filters),
  batchUpsert: (arr)        => api.post('/api/mappings/batch', arr),
  update:    (id, data)     => api.patch(`/api/mappings/${id}`, data),
  approve:   (id)           => api.patch(`/api/mappings/${id}/approve`, {}),
  reject:    (id)           => api.patch(`/api/mappings/${id}/reject`, {}),
  delete:    (id)           => api.delete(`/api/mappings/${id}`),
};

// ---- ACTIVITIES ----
export const activitiesApi = {
  getAll:  (filters = {}) => api.get('/api/activities', filters),
  getById: (id)           => api.get(`/api/activities/${id}`),
  create:  (data)         => api.post('/api/activities', data),
  update:  (id, data)     => api.patch(`/api/activities/${id}`, data),
  delete:  (id)           => api.delete(`/api/activities/${id}`),
};

// ---- FOLLOWUPS ----
export const followupsApi = {
  getAll:  (filters = {}) => api.get('/api/followups', filters),
  getById: (id)           => api.get(`/api/followups/${id}`),
  create:  (data)         => api.post('/api/followups', data),
  update:  (id, data)     => api.patch(`/api/followups/${id}`, data),
  toggle:  (id)           => api.patch(`/api/followups/${id}/toggle`, {}),
  delete:  (id)           => api.delete(`/api/followups/${id}`),
};

// ---- OPPORTUNITIES ----
export const opportunitiesApi = {
  getAll:  (filters = {}) => api.get('/api/opportunities', filters),
  getById: (id)           => api.get(`/api/opportunities/${id}`),
  create:  (data)         => api.post('/api/opportunities', data),
  update:  (id, data)     => api.patch(`/api/opportunities/${id}`, data),
  delete:  (id)           => api.delete(`/api/opportunities/${id}`),
};

// ---- DOCUMENTS ----
export const documentsApi = {
  getAll:  (filters = {}) => api.get('/api/documents', filters),
  getById: (id)           => api.get(`/api/documents/${id}`),
  create:  (data)         => api.post('/api/documents', data),
  update:  (id, data)     => api.patch(`/api/documents/${id}`, data),
  delete:  (id)           => api.delete(`/api/documents/${id}`),
};

// ---- PRODUCT INTEREST ----
export const productInterestApi = {
  getAll: (filters = {}) => api.get('/api/product-interest', filters),
  upsert: (company_id, product_id, interest_level, notes) =>
    api.put('/api/product-interest', { company_id, product_id, interest_level, notes }),
};

// ---- METADATA ----
export const metadataApi = {
  getCountries:  () => api.get('/api/metadata/countries'),
  getCategories: () => api.get('/api/metadata/categories'),
};
