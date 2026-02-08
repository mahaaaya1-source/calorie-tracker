import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://YOUR_PROJECT_DEFAULT_RTDDB.firebaseio.com',
});
