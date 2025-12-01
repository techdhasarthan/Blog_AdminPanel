import axios from 'axios';
import Cookies from 'js-cookie';

/**
 * Configured Axios instance for making API requests to the admin backend.
 *
 * @remarks
 * This instance is configured with the base URL from the environment variable `NEXT_PUBLIC_ADMIN_API_URL`
 * or defaults to `http://localhost:5000/api`. It also sets the 'Content-Type' header to 'application/json'.
 */
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_ADMIN_API_URL || 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

/**
 * Request interceptor to attach the authentication token to outgoing requests.
 *
 * @remarks
 * Checks for a 'admin_token' cookie. If present, it adds the token to the 'Authorization' header
 * as a Bearer token.
 *
 * @param config - The Axios request configuration object.
 * @returns The modified configuration object with the Authorization header if a token exists.
 */
api.interceptors.request.use(
    (config) => {
        const token = Cookies.get('admin_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
