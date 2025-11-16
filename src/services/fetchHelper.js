import axios from 'axios';

export const apiCall = async (url, options = {}) => {
  try {
    const { method = 'GET', body = null, headers = {} } = options;

    const config = {
      method,
      url,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    };

    if (body && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
      config.data = body;
    }

    const response = await axios(config);
    return response.data;
  } catch (error) {
    console.error('API Call Error:', error);
    throw error.response?.data || error.message;
  }
};