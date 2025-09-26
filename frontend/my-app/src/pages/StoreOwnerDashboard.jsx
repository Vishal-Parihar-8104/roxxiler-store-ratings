import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api";

export default function StoreOwnerDashboard() {
  const [data, setData] = useState({ ratings: [], average: 0 });

  useEffect(() => {
    // Fallback: derive owner dashboard from stores endpoint filtered by owner
    const ownerId = localStorage.getItem('owner_id');
    const url = ownerId ? `/stores?owner_id=${ownerId}` : '/stores';
    API.get(url).then((res) => {
      const ratings = res.data.flatMap(s => (s.Ratings || []).map(r => ({
        userName: r.User?.name || 'User',
        rating: r.rating,
      })));
      const average = ratings.length ? (ratings.reduce((a, b) => a + b.rating, 0) / ratings.length).toFixed(2) : 0;
      setData({ ratings, average });
    });
  }, []);

  return (
    <>
      <Navbar role="STORE_OWNER" />
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">My Store Ratings</h2>
        <p className="mb-4">Average Rating: {data.average}</p>
        <ul className="list-disc pl-6">
          {data.ratings.map((r, idx) => (
            <li key={idx}>{r.userName} → {r.rating}</li>
          ))}
        </ul>
      </div>
    </>
  );
}
