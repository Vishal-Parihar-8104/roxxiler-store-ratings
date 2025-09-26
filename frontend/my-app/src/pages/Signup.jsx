import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", address: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/signup", form);
      navigate("/login");
    } catch (err) {
      setError("Signup failed");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 shadow-lg rounded w-96">
        <h2 className="text-2xl font-bold mb-4">Sign Up</h2>
        {error && <p className="text-red-500">{error}</p>}
        <input className="w-full border p-2 mb-3" type="text" name="name" placeholder="Name" onChange={handleChange} />
        <input className="w-full border p-2 mb-3" type="email" name="email" placeholder="Email" onChange={handleChange} />
        <input className="w-full border p-2 mb-3" type="text" name="address" placeholder="Address" onChange={handleChange} />
        <input className="w-full border p-2 mb-3" type="password" name="password" placeholder="Password" onChange={handleChange} />
        <button className="w-full bg-green-600 text-white p-2 rounded">Sign Up</button>
      </form>
    </div>
  );
}
