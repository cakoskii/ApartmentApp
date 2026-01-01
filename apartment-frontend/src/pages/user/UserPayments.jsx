import { useEffect, useMemo, useState } from "react";
import { api } from "../../api/axios";
import { useAuth } from "../../auth/AuthContext";

export default function UserPayments() {
  const { user } = useAuth();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMyPayments = async () => {
    setLoading(true);
    setError("");
    try {
      
      const res = await api.get("/payments/my");
      setPayments(res.data ?? []);
    } catch (err) {
      console.log("USER PAYMENTS ERROR:", err);
      setError("Ödemeler alınamadı.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyPayments();
  }, []);

  const summary = useMemo(() => {
    const total = payments.reduce((s, p) => s + Number(p.amount ?? 0), 0);
    const unpaid = payments.filter((p) => !p.isPaid).length;
    return { total, unpaid, count: payments.length };
  }, [payments]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">Ödemelerim</h2>
            <p className="mt-2 text-gray-700 text-sm">
              ApartmentId: <span className="font-medium">{user?.apartmentId ?? "(atanmadı)"}</span>
            </p>
          </div>

          <button
            onClick={fetchMyPayments}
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow p-4">
          <div className="text-xs text-gray-500">Toplam Kayıt</div>
          <div className="text-2xl font-bold">{summary.count}</div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="text-xs text-gray-500">Ödenmemiş</div>
          <div className="text-2xl font-bold">{summary.unpaid}</div>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <div className="text-xs text-gray-500">Toplam Tutar</div>
          <div className="text-2xl font-bold">{summary.total}</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="font-semibold">Payment Listesi</h3>

        {loading ? (
          <p className="mt-4 text-sm text-gray-600">Yükleniyor...</p>
        ) : payments.length === 0 ? (
          <p className="mt-4 text-sm text-gray-600">
            Bu daire için ödeme kaydı bulunamadı.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="py-2 pr-4">Tutar</th>
                  <th className="py-2 pr-4">Son Ödeme</th>
                  <th className="py-2 pr-4">Durum</th>
                  <th className="py-2 pr-4">Apartment</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p.id} className="border-b last:border-b-0">
                    <td className="py-3 pr-4 font-medium">{p.amount}</td>
                    <td className="py-3 pr-4">{String(p.dueDate).slice(0, 10)}</td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
                          p.isPaid
                            ? "bg-green-50 text-green-700 border border-green-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {p.isPaid ? "Ödendi" : "Ödenmedi"}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-gray-600">
                      {p.apartment?.block ? `${p.apartment.block} / ${p.apartment.apartmentNo}` : p.apartmentId}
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
