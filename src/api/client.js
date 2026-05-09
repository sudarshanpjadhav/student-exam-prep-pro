```javascript
// Import necessary modules
import axios from 'axios';
import { config } from '../config';

// Create a new instance of axios with the base URL and headers
const apiClient = axios.create({
  baseURL: 'https://YOUR_API_KEY_HERE.supabase.co/rest/v1/', // Replace with your Supabase URL
  headers: {
    'Content-Type': 'application/json',
    'apikey': 'YOUR_API_KEY_HERE', // Replace with your Supabase API key
  },
});

// Add a request interceptor to handle errors and add a token to the headers
apiClient.interceptors.request.use((config) => {
  // Check if the API key is present, if not show a friendly message
  if (!config.headers['apikey']) {
    console.error('Error: API key is missing. Please add your Supabase API key to the .env file.');
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Add a response interceptor to handle errors
apiClient.interceptors.response.use((response) => {
  return response;
}, (error) => {
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    console.error('Error:', error.response.data);
  } else if (error.request) {
    // The request was made but no response was received
    // `error.request` is an instance of XMLHttpRequest in the browser and an instance of
    // http.ClientRequest in node.js
    console.error('Error:', error.request);
  } else {
    // Something happened in setting up the request that triggered an Error
    console.error('Error:', error.message);
  }
  return Promise.reject(error);
});

export default apiClient;
```