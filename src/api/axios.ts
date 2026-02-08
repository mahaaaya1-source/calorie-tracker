import axios from 'axios';

export const api = axios.create({
  baseURL: 'https://calorie-tracker-d00fd-default-rtdb.firebaseio.com/',
});
