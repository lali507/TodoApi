import axios from 'axios';

axios.defaults.baseURL = process.env.REACT_APP_API_URL;
axios.interceptors.response.use(
  (response) => response,            // תשובה תקינה: מחזירים אותה כמו שהיא
  (error) => {
    console.error('API error:', error.response?.status, error.message);
    return Promise.reject(error);    // מעבירים את השגיאה הלאה למי שקרא
  }
);

const service = {
  getTasks: async () => {
    const result = await axios.get(`/items`)    
    return result.data;
  },

  addTask: async(name)=>{
    
    const result = await axios.post(`/items`, { name, isComplete: false })
    return result.data;
  },

  setCompleted: async(id, isComplete)=>{
    const result = await axios.put(`/items/${id}`, { isComplete })
    return result.data;
    
  },

  deleteTask:async(id)=>{
    const result = await axios.delete(`/items/${id}`)  
    return result.data;
  }
};

export default service;
