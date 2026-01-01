import { useEffect, useState } from "react";
import { api } from "../../api/axios";

export default function UserApartments() {
  const [apartments, setApartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchApartments = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/apartments");
      setApartments(res.data ?? []);
    } catch (err) {
      console.log("USER APARTMENTS ERROR:", err);
      setError("Apartments listesi alınamadı.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApartments();
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Apartments</h2>
            <p className="mt-2 text-gray-700 text-sm">
              Burada tüm daireleri görüntüleyebilirsin. (Sadece okuma)
            </p>
          </div>
          <button
            onClick={fetchApartments}
            className="text-sm px-3 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
          >
            Yenile
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-white rounded-xl shadow p-4 border border-red-200">
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}

      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="font-semibold">Apartment Listesi</h3>

        {loading ? (
          <p className="mt-4 text-sm text-gray-600">Yükleniyor...</p>
        ) : apartments.length === 0 ? (
          <p className="mt-4 text-sm text-gray-600">Hiç apartment yok.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="py-2 pr-4">Blok</th>
                  <th className="py-2 pr-4">No</th>
                  <th className="py-2 pr-4">Kat</th>
                  <th className="py-2 pr-4">Owner User</th>
                </tr>
              </thead>
              <tbody>
                {apartments.map((apt) => (
                  <tr key={apt.id} className="border-b last:border-b-0">
                    <td className="py-3 pr-4 font-medium">{apt.block ?? "-"}</td>
                    <td className="py-3 pr-4">{apt.apartmentNo ?? "-"}</td>
                    <td className="py-3 pr-4">{apt.floor ?? "-"}</td>

                    
                    <td className="py-3 pr-4 text-gray-600">
                      {apt?.landlord?.email ?? "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
