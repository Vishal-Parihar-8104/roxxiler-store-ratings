import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ role }) {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="font-bold text-xl">Store Rating</h1>
      <div className="flex gap-4">
        {role === "ADMIN" && <Link to="/admin">Dashboard</Link>}
        {role === "USER" && <Link to="/user">Stores</Link>}
        {role === "STORE_OWNER" && <Link to="/owner">Dashboard</Link>}
        <button onClick={logout} className="bg-red-500 px-3 py-1 rounded">Logout</button>
      </div>
    </nav>
  );
}
