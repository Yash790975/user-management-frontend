export const BASE_URL = "http://localhost:5000/api/";


export const API_ENDPOINTS = {
    // ========================================
    // User Management
    // ========================================
    USERS: {
        CREATE: `${BASE_URL}users/create`,
        UPDATE: (id) => `${BASE_URL}users/update/${id}`,
        GET_ALL: `${BASE_URL}users/getAll`,
        GET_BY_ID: (id) => `${BASE_URL}users/getById/${id}`,
        DELETE: (id) => `${BASE_URL}users/delete/${id}`,
    },
};