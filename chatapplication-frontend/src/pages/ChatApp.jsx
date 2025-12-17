import React, { useState, useContext } from "react";
import UsersList from "../components/UsersList";
import ChatWindow from "../components/ChatWindow";
import { AuthContext } from "../context/AuthContext";

export default function ChatApp() {
  const [selectedUser, setSelectedUser] = useState(null);
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen flex">
      {/* left */}
      <div className="w-80 border-r h-screen overflow-auto">
        <div className="p-4 border-b">
          <h3 className="font-bold text-2xl">{user.name} ChatList</h3>
        </div>
        <UsersList onSelect={setSelectedUser} selected={selectedUser} />
      </div>

      {/* right */}
      <div className="flex-1 h-screen">
        <ChatWindow currentUser={user} selectedUser={selectedUser} />
      </div>
    </div>
  );
}
