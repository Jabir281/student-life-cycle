import axios from 'axios';

// Create axios instance with correct configuration
const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
API.interceptors.request.use((req) => {
  console.log('Making API request:', req.method, req.url, req.data);
  
  if (localStorage.getItem('userInfo')) {
    req.headers.Authorization = `Bearer ${
      JSON.parse(localStorage.getItem('userInfo')).token
    }`;
  }
  return req;
});

// Add response interceptor to handle errors
API.interceptors.response.use(
  (response) => {
    console.log('API response:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('API error:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.error('Backend server is not running');
      alert('Cannot connect to server. Please make sure the backend is running on port 5000.');
    } else if (!error.response) {
      console.error('Network error');
      alert('Network error. Please check your connection.');
    } else {
      console.error('Server error:', error.response.status, error.response.data);
    }
    
    return Promise.reject(error);
  }
);

export default API;