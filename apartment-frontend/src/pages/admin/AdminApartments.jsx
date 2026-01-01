

import { useEffect, useState } from "react";
import { api } from "../../api/axios";

export default function AdminApartments() {
  
  const [apartments, setApartments] = useState([]);

  
  const [loading, setLoading] = useState(false);

  
  const [error, setError] = useState("");

  
  const [apartmentNo, setApartmentNo] = useState("");
  const [block, setBlock] = useState("");
  const [floor, setFloor] = useState("");
  const [landlordId, setLandlordId] = useState(""); 

  
  const fetchApartments = async () => {
    setLoading(true);
    setError("");

    try {
      
      const res = await api.get("/apartments");

      setApartments(res.data);
    } catch (err) {
      console.log("APARTMENTS GET ERROR:", err);
      setError("Apartments listesi alınamadı.");
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    fetchApartments();
  }, []);

  
  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");

    try {
      
      const res = await api.post("/apartments", {
        apartmentNo,
        block,
        floor: Number(floor),
        landlordId, 
      });

      
      setApartments((prev) => [res.data, ...prev]);

      
      setApartmentNo("");
      setBlock("");
      setFloor("");
      setLandlordId("");

      
      fetchApartments();
    } catch (err) {
      console.log("APARTMENTS POST ERROR:", err);
      setError("Apartment eklenemedi. Backend alan isimleri uyuşmuyor olabilir.");
    }
  };

  
  const handleDelete = async (id) => {
    try {
      await api.delete(`/apartments/${id}`);
      fetchApartments();
    } catch (err) {
      console.log("APARTMENTS DELETE ERROR:", err);
      setError("Apartment silinemedi (yetki veya id hatası olabilir).");
    }
  };

  return (
    <div className="space-y-6">
      {/* ✅ Başlık kartı */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-bold">Apartments (Admin)</h2>
        <p className="mt-2 text-gray-700 text-sm">
          Buradan daireleri listeleyebilir ve yeni daire ekleyebilirsin.
        </p>
      </div>

      
      {error && (
        <div className="bg-white rounded-xl shadow p-4 border border-red-200">
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="font-semibold">Yeni Apartment Ekle</h3>

        <form onSubmit={handleCreate} className="mt-4 space-y-3">
          
          <div>
            <label className="block text-sm text-gray-700">Apartment No</label>
            <input
              value={apartmentNo}
              onChange={(e) => setApartmentNo(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 p-2"
              placeholder="Örn: 5 veya D-5"
              required
            />
          </div>

          
          <div>
            <label className="block text-sm text-gray-700">Block</label>
            <input
              value={block}
              onChange={(e) => setBlock(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 p-2"
              placeholder="Örn: A"
              required
            />
          </div>

          
          <div>
            <label className="block text-sm text-gray-700">Floor</label>
            <input
              value={floor}
              onChange={(e) => setFloor(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 p-2"
              placeholder="Örn: 3"
              required
            />
          </div>

          
          <div>
            <label className="block text-sm text-gray-700">
              Owner User Id (User UUID)
            </label>
            <input
              value={landlordId}
              onChange={(e) => setLandlordId(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 p-2"
              placeholder="Örn: a66d82f7-0c61-4c2a-b1d8-9cdf67a81b5e"
              required
            />
          </div>

          <button
            type="submit"
            className="rounded-lg bg-black text-white px-4 py-2 hover:bg-gray-900"
          >
            Ekle
          </button>
        </form>
      </div>

      
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Apartment Listesi</h3>

          <button
            onClick={fetchApartments}
            className="text-sm px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
          >
            Yenile
          </button>
        </div>

        {loading ? (
          <p className="mt-4 text-sm text-gray-600">Yükleniyor...</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {apartments.map((apt) => (
              <li
                key={apt.id}
                className="border border-gray-200 rounded-lg p-3"
              >
                <div className="font-semibold">
                  Blok: {apt.block ?? "?"} / No: {apt.apartmentNo ?? "?"}
                </div>

                
                <div className="text-sm text-gray-600">
                  Kat: {apt.floor ?? "?"} | Owner User:{" "}
                  {apt?.landlord?.email ?? "-"}
                </div>

                
                <div className="text-xs text-gray-400 mt-1">
                  Apartment ID: {apt.id}{" "}
                  {apt?.landlord?.id ? `| Owner ID: ${apt.landlord.id}` : ""}
                </div>

                <button
                  onClick={() => handleDelete(apt.id)}
                  className="mt-2 text-sm text-red-600 hover:underline"
                >
                  Sil
                </button>
              </li>
            ))}

            {apartments.length === 0 && (
              <p className="text-sm text-gray-600">Hiç apartment yok.</p>
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
