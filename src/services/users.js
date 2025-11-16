import { API_ENDPOINTS } from './api-config';
import { apiCall } from './fetchHelper';

export const UsersAPI = {
  // Create new user
  create: async (data) => {
    return apiCall(API_ENDPOINTS.USERS.CREATE, {
      method: 'POST',
      body: {
        name: data.name,
        email: data.email,
        age: data.age,
        phone: data.phone,
        address: data.address || ''
      }
    });
  },

  // Update existing user
  update: async (data) => {
    if (!data.id) throw new Error("User ID is required for update");
    return apiCall(API_ENDPOINTS.USERS.UPDATE(data.id), {
      method: 'PUT',
      body: {
        name: data.name,
        email: data.email,
        age: data.age,
        phone: data.phone,
        address: data.address || ''
      }
    });
  },

  // Get all users
  getAll: () =>
    apiCall(API_ENDPOINTS.USERS.GET_ALL, { method: 'GET' }),

  // Get user by ID
  getById: (id) =>
    apiCall(API_ENDPOINTS.USERS.GET_BY_ID(id), { method: 'GET' }),

  // Delete user by ID
  delete: (id) =>
    apiCall(API_ENDPOINTS.USERS.DELETE(id), { method: 'DELETE' }),
};