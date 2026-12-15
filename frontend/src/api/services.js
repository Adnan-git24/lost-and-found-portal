import { request } from './client.js';

export const authApi = {
  login: (email, password) => request('/auth/login', { method: 'POST', body: { email, password } }),
  register: (name, email, password) =>
    request('/auth/register', { method: 'POST', body: { name, email, password } }),
};

export const lostApi = {
  all: () => request('/lost/all'),
  get: (id) => request(`/lost/${id}`),
  add: (item) => request('/lost/add', { method: 'POST', body: item }),
};

export const foundApi = {
  all: () => request('/found/all'),
  get: (id) => request(`/found/${id}`),
  add: (item) => request('/found/add', { method: 'POST', body: item }),
};

export const matchApi = {
  forLost: (lostId) => request(`/match/${lostId}`),
};

export const claimApi = {
  all: () => request('/claim/all'),
  create: (claim) => request('/claim/create', { method: 'POST', body: claim }),
};

export const adminApi = {
  dashboard: () => request('/admin/dashboard', { admin: true }),
  users: () => request('/admin/users', { admin: true }),
  lost: () => request('/admin/lost', { admin: true }),
  found: () => request('/admin/found', { admin: true }),
  claims: () => request('/admin/claims', { admin: true }),
  approveClaim: (id) => request(`/admin/claim/approve/${id}`, { method: 'PUT', admin: true }),
  rejectClaim: (id) => request(`/admin/claim/reject/${id}`, { method: 'PUT', admin: true }),
  deleteUser: (id) => request(`/admin/user/${id}`, { method: 'DELETE', admin: true }),
};
