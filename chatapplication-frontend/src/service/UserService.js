import api from "../api/api";

const UserService = {
  login: async (credentials) => {
    console.log("credentials response : ", credentials);
    const res = await api.post("/user/signin", credentials);
    console.log("Login response : ", res.data.responseData.User[0]);
    return res.data.responseData.User[0]; // only return useful data
  },
  register: async (userData) => {
    const res = await api.post("/auth/register", userData);
    return res.data;
  },
  getAll: async () => {
    const res =await api.get("/user/getall");
    console.log(" All Users : ", res.data.responseData.User);
    return res.data.responseData.User;
  },
  getChatHistory: async (Ids) => {
    const res =await api.get(`/message/getchathistory?SenderId=${Ids.senderId}&ReceiverId=${Ids.receiverId}`);
    console.log(" Chat history : ", res.data.responseData.Message);
    return res.data.responseData.Message;
  },
};

export default UserService;
