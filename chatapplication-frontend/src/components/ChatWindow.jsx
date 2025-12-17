import React, { useEffect, useState, useRef } from "react";

import UserService from "../service/UserService";
import SockJS from "sockjs-client";
import MessageService from "../service/MessageService";
import { Client } from "@stomp/stompjs";

export default function ChatWindow({ currentUser, selectedUser }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const boxRef = useRef();

  useEffect(() => {
    setMessages([]);
    if (!selectedUser) return;
    const fetchChat = async () => {
      //   const res = await api.get(`/chats?user1=${currentUser.id}&user2=${selectedUser.id}`);
      const res = await MessageService.getChatHistory({
        senderId: currentUser.userId,
        receiverId: selectedUser.userId,
      });
      setMessages(res);
      scrollToBottom();
    };
    fetchChat();

    const socket = new SockJS("http://localhost:8080/ws");
    const stompClient = new Client({
      webSocketFactory: () => socket,
      onConnect: () => {
        console.log("Connected to WebSocket server");
        stompClient.subscribe(
          `/topic/messages/${currentUser.userId}`,
          (message) => {
            console.log("📩 New message:", JSON.parse(message.body));
            const res = JSON.parse(message.body);
            console.log("selected user is", selectedUser);
            // console.log(
            //     "senderid and receiverid are same, so displaying the message",
            //     selectedUser
            //   );
            // if (selectedUser.userId == res.receiverId) {
            //   // if the message is sent to another user, do not display it
            //   console.log(
            //     "senderid and receiverid are same, so displaying the message",
            //     selectedUser.userId,
            //     res.receiverId
            //   );
            if(selectedUser.userId == res.receiverId){
              setMessages((prev) => [...prev, res]);
            }
            // }
            // setMessages((prev) => [...prev, res]);
          }
        );
      },
      onStompError: (frame) => {
        console.error("❌ STOMP error:", frame);
      },
    });

    stompClient.activate();
    return () => {
      if (stompClient && stompClient.active) {
        stompClient.deactivate();
        console.log("Disconnected WebSocket");
      }
    };
  }, [selectedUser, currentUser.userId]);

  const scrollToBottom = () => {
    setTimeout(
      () =>
        boxRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }),
      50
    );
  };

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim() || !selectedUser) return;
    const res = await MessageService.sendMessage({
      senderId: currentUser.userId,
      receiverId: selectedUser.userId,
      content: text.trim(),
    });
    setMessages((prev) => [...prev, res]);
    setText("");
    scrollToBottom();
  };

  // If no selected user -> blank page on right (per your requirement)
  if (!selectedUser) return <div className="h-full" />;

  return (
    <div className="flex flex-col h-screen">
      <div className="p-4 border-b">
        <h2 className="font-semibold">{selectedUser.name}</h2>
      </div>

      <div className="flex-1 overflow-auto p-6 flex flex-col gap-2">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-[60%] p-2 rounded-md ${
              m.senderId === currentUser.userId
                ? "self-end bg-blue-600 text-white"
                : "self-start bg-gray-200"
            }`}
          >
            <div>{m.content}</div>
            <div className="text-xs text-gray-600 mt-1">
              {new Date(m.timestamp).toLocaleString()}
            </div>
          </div>
        ))}
        <div ref={boxRef} />
      </div>

      <form onSubmit={send} className="p-4 border-t">
        <div className="flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={`Message ${selectedUser.name}`}
            className="flex-1 p-2 border rounded"
          />
          <button className="px-4 py-2 bg-blue-600 text-white rounded">
            Send
          </button>
        </div>
      </form>
    </div>
  );
}
