import React, { useEffect, useState } from "react";
import UserService from "../service/UserService";


export default function UsersList({ onSelect, selected }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    let mounted = true;

    // ✅ use the service instead of api.get directly
    UserService.getAll().then((allUsers) => {
      if (mounted) {
        const loggedInUserId = JSON.parse(localStorage.getItem("user"))?.id;
        const filteredUsers = allUsers.filter((u) => u.id !== loggedInUserId);
        setUsers(filteredUsers);
      }
    });

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <ul>
      {users.map((u) => (
        <li
          key={u.id}
          onClick={() => onSelect(u)}
          className={`p-3 cursor-pointer hover:bg-gray-100 flex items-center ${
            selected?.id === u.id ? "bg-gray-200" : ""
          }`}
        >
          <div className="flex-1">
            <div className="font-medium">{u.name}</div>
            <div className="text-xs text-gray-500">{u.username}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
