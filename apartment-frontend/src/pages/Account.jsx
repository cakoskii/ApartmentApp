import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/axios";
import { useAuth } from "../auth/AuthContext";

//  Hesap Ayarları (Email/Şifre Güncelle + Hesap Sil)
export default function Account() {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState(user?.email ?? "");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email) {
      setError("Email zorunlu.");
      return;
    }
    if (password && password !== password2) {
      setError("Şifreler aynı değil.");
      return;
    }

    setLoading(true);
    try {
      //  Backend: PATCH /users/me
      const res = await api.patch("/users/me", {
        email,
        ...(password ? { password } : {}),
      });

      //  localStorage + context güncellemek için
      const updatedUser = res.data;
      updateUser(updatedUser);

      setSuccess("Bilgiler güncellendi ✅");
      setPassword("");
      setPassword2("");
    } catch (err) {
      console.log("ACCOUNT UPDATE ERROR:", err);
      const msg = err?.response?.data?.message || "Güncelleme başarısız.";
      setError(Array.isArray(msg) ? msg.join(", ") : String(msg));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setError("");
    setSuccess("");

    const ok = window.confirm(
      "Hesabını silmek istediğine emin misin? Bu işlem geri alınamaz."
    );
    if (!ok) return;

    setLoading(true);
    try {
      //  Backend: DELETE /users/me
      await api.delete("/users/me");

      //  çıkış yap ve login'e dön
      logout();
      navigate("/login");
    } catch (err) {
      console.log("ACCOUNT DELETE ERROR:", err);
      const msg = err?.response?.data?.message || "Hesap silinemedi.";
      setError(Array.isArray(msg) ? msg.join(", ") : String(msg));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-bold">Hesap Ayarları</h2>
        <p className="mt-2 text-gray-700 text-sm">
          Email/şifre güncelle ve istersen hesabını silebilirsin.
        </p>
      </div>

      {error && (
        <div className="bg-white rounded-xl shadow p-4 border border-red-200">
          <p className="text-red-700 text-sm">{error}</p>
        </div>
      )}
      {success && (
        <div className="bg-white rounded-xl shadow p-4 border border-green-200">
          <p className="text-green-700 text-sm">{success}</p>
        </div>
      )}

      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="font-semibold">Bilgileri Güncelle</h3>

        <form onSubmit={handleUpdate} className="mt-4 space-y-4 max-w-xl">
          <div>
            <label className="block text-sm text-gray-700">Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 p-2"
              placeholder="ornek@gmail.com"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-gray-700">
                Yeni Şifre (opsiyonel)
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 p-2"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700">
                Yeni Şifre (tekrar)
              </label>
              <input
                type="password"
                value={password2}
                onChange={(e) => setPassword2(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 p-2"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-black text-white px-4 py-2 hover:bg-gray-900 disabled:opacity-60"
          >
            {loading ? "Kaydediliyor..." : "Güncelle"}
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow p-6 border border-red-200">
        <h3 className="font-semibold text-red-700">Hesabı Sil</h3>
        <p className="mt-2 text-sm text-gray-700">
          Bu işlem hesabını ve kullanıcı kaydını siler. (Admin panelinden de
          silebilirsin.)
        </p>
        <button
          onClick={handleDelete}
          disabled={loading}
          className="mt-4 rounded-lg bg-red-600 text-white px-4 py-2 hover:bg-red-700 disabled:opacity-60"
        >
          Hesabımı Sil
        </button>
      </div>
    </div>
  );
}
