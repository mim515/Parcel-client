import axios from 'axios';
import UseAuth from './UseAuth';
import { useNavigate } from 'react-router';
import {backend_url} from "../Constants.js"

export default function useAxiosSecure() {
  const { user, logOut } = UseAuth();
  const navigate = useNavigate();

  const axiosSecure = axios.create({
    baseURL: `${backend_url}`,
  });

  // Attach Firebase token to requests
  axiosSecure.interceptors.request.use(async (config) => {
    if (user) {
      const token = await user.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  // Handle responses
  axiosSecure.interceptors.response.use(
    (res) => res,
    async (error) => {
      const status = error.response?.status;
      console.log('inside res interceptor', status);

      if (status === 403) {
        navigate('/forbidden');
      } else if (status === 401) {
        try {
          await logOut();
        } catch (err) {
          console.error('Logout failed', err);
        } finally {
          navigate('/login');
        }
      }

      return Promise.reject(error);
    }
  );

  return axiosSecure;
}
