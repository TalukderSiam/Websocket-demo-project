import axios from 'axios';
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  withCredentials: false // change if you use cookies
});
// optional: add interceptor for Authorization if you later use JWT
export default api;
