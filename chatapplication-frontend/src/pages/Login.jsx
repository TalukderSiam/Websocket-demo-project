import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import UserService from "../service/UserService";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [email, setemail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
//   const { login } = useContext(AuthContext);
const {login} = useContext(AuthContext);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      //   const res = await api.post("/auth/login", { email, password });
      const res = await UserService.login({ email, password });
      login(res); // store user DTO
      navigate("/app");
    } catch (error) {
      setErr("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form
        onSubmit={submit}
        className="bg-white p-8 rounded shadow-sm w-full max-w-md"
      >
        <h2 className="text-2xl font-semibold mb-6">Login</h2>
        {err && <div className="text-red-500 mb-2">{err}</div>}
        <input
          value={email}
          onChange={(e) => setemail(e.target.value)}
          placeholder="email"
          className="w-full p-2 mb-3 border rounded"
        />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="password"
          className="w-full p-2 mb-4 border rounded"
        />
        <button className="w-full py-2 bg-blue-600 text-white rounded">
          Login
        </button>
      </form>
    </div>
  );
}
