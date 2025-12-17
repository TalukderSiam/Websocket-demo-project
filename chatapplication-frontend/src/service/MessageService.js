import api from "../api/api";

const MessageService = {
 
  getChatHistory: async (Ids) => {
    const res =await api.get(`/message/getchathistory?SenderId=${Ids.senderId}&ReceiverId=${Ids.receiverId}`);
    console.log(" Chat history : ", res.data.responseData.Message);
    return res.data.responseData.Message;
  },

  sendMessage: async (Message) => {
    const res =await api.post("/message/send",Message);
    console.log(" Send Message : ", res.data.responseData.Message[0]);
    return res.data.responseData.Message[0];
  },
  
};

export default MessageService;
