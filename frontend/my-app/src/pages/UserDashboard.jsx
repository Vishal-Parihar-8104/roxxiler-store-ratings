import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api";

export default function UserDashboard() {
  const [stores, setStores] = useState([]);

  useEffect(() => {
    API.get("/stores").then((res) => setStores(res.data));
  }, []);

  const submitRating = async (storeId, rating) => {
    if (!Number(rating)) return;
    await API.post(`/ratings`, { store_id: storeId, rating: Number(rating) });
    const res = await API.get("/stores");
    setStores(res.data);
  };

  return (
    <>
      <Navbar role="USER" />
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Stores</h2>
        <div className="grid gap-4">
          {stores.map((s) => (
            <div key={s.id} className="p-4 border rounded flex justify-between">
              <div>
                <h3 className="font-bold">{s.name}</h3>
                <p>{s.address}</p>
                <p>Ratings: {s.Ratings?.length || 0}</p>
              </div>
              <select onChange={(e) => submitRating(s.id, e.target.value)} className="border p-2">
                <option>Rate</option>
                {[1,2,3,4,5].map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
