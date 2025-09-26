import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });

  useEffect(() => {
    // Fallback: compute simple stats from existing endpoints
    const fetchStats = async () => {
      try {
        const [usersRes, storesRes] = await Promise.all([
          API.get('/users'),
          API.get('/stores'),
        ]);
        const users = usersRes.data?.length || 0;
        const stores = storesRes.data?.length || 0;
        const ratings = (storesRes.data || []).reduce((sum, s) => sum + (s.Ratings?.length || 0), 0);
        setStats({ users, stores, ratings });
      } catch (e) {
        setStats({ users: 0, stores: 0, ratings: 0 });
      }
    };
    fetchStats();
  }, []);

  return (
    <>
      <Navbar role="ADMIN" />
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Admin Dashboard</h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-blue-100 p-4 rounded shadow">Users: {stats.users}</div>
          <div className="bg-green-100 p-4 rounded shadow">Stores: {stats.stores}</div>
          <div className="bg-yellow-100 p-4 rounded shadow">Ratings: {stats.ratings}</div>
        </div>
      </div>
    </>
  );
}
