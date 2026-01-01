import { useEffect, useState } from "react";
import { api } from "../../api/axios";

export default function AdminPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [isPaid, setIsPaid] = useState(false);
  const [apartmentId, setApartmentId] = useState("");

  const fetchPayments = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/payments");
      setPayments(res.data ?? []);
    } catch (err) {
      console.log("ADMIN PAYMENTS GET ERROR:", err);
      setError("Payments listesi alınamadı.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/payments", {
        amount: Number(amount),
        dueDate,
        isPaid: Boolean(isPaid),
        apartmentId,
      });

      setAmount("");
      setDueDate("");
      setIsPaid(false);
      setApartmentId("");

      fetchPayments();
    } catch (err) {
      console.log("ADMIN PAYMENTS POST ERROR:", err);
      setError(
        "Payment eklenemedi. Admin yetkisi ve apartmentId doğruluğunu kontrol et."
      );
    }
  };

  const handleDelete = async (id) => {
    const ok = window.confirm("Bu payment kaydını silmek istiyor musun?");
    if (!ok) return;
    setError("");
    try {
      await api.delete(`/payments/${id}`);
      fetchPayments();
    } catch (err) {
      console.log("ADMIN PAYMENTS DELETE ERROR:", err);
      setError("Payment silinemedi.");
    }
  };

  const handleTogglePaid = async (p) => {
    setError("");
    try {
      await api.patch(`/payments/${p.id}`, { isPaid: !p.isPaid });
      fetchPayments();
    } catch (err) {
      console.log("ADMIN PAYMENTS PATCH ERROR:", err);
      setError("Payment güncellenemedi.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">Payments (Admin)</h2>
            <p className="mt-2 text-gray-700 text-sm">
              Ödeme ekle, sil ve ödendi durumunu güncelle.
            </p>
          </div>

          <button
            onClick={fetchPayments}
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
        <h3 className="font-semibold">Yeni Payment Ekle</h3>
        <form onSubmit={handleCreate} className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="block text-sm text-gray-700">Amount</label>
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 p-2"
              placeholder="Örn: 1500"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700">Due Date</label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 p-2"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700">Apartment Id (UUID)</label>
            <input
              value={apartmentId}
              onChange={(e) => setApartmentId(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 p-2"
              placeholder="..."
              required
            />
          </div>

          <div className="flex items-end gap-3">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={isPaid}
                onChange={(e) => setIsPaid(e.target.checked)}
              />
              IsPaid
            </label>

            <button
              type="submit"
              className="ml-auto rounded-lg bg-black text-white px-4 py-2 hover:bg-gray-900"
            >
              Ekle
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="font-semibold">Payment Listesi</h3>

        {loading ? (
          <p className="mt-4 text-sm text-gray-600">Yükleniyor...</p>
        ) : payments.length === 0 ? (
          <p className="mt-4 text-sm text-gray-600">Hiç payment yok.</p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="py-2 pr-4">Amount</th>
                  <th className="py-2 pr-4">DueDate</th>
                  <th className="py-2 pr-4">IsPaid</th>
                  <th className="py-2 pr-4">ApartmentId</th>
                  <th className="py-2 pr-4"></th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p) => (
                  <tr key={p.id} className="border-b last:border-b-0">
                    <td className="py-3 pr-4 font-medium">{p.amount}</td>
                    <td className="py-3 pr-4">{String(p.dueDate).slice(0, 10)}</td>
                    <td className="py-3 pr-4">
                      <button
                        onClick={() => handleTogglePaid(p)}
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium border ${
                          p.isPaid
                            ? "bg-green-50 text-green-700 border-green-200"
                            : "bg-amber-50 text-amber-700 border-amber-200"
                        }`}
                      >
                        {p.isPaid ? "Ödendi" : "Ödenmedi"}
                      </button>
                    </td>
                    <td className="py-3 pr-4 text-gray-600">
                      {p.apartmentId ?? p.apartment?.id}
                    </td>
                    <td className="py-3 pr-4 text-right">
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="text-sm text-red-600 hover:underline"
                      >
                        Sil
                      </button>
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
