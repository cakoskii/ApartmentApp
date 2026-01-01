import { useNavigate } from "react-router-dom"; 
import { useAuth } from "../auth/AuthContext"; 

export default function Admin() {
  const { user, logout } = useAuth(); // user bilgisi + logout
  const navigate = useNavigate(); // yönlendirme fonksiyonu

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-xl mx-auto bg-white rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold">Admin Panel</h1>

        <p className="mt-2 text-gray-700">
          Hoş geldin: <span className="font-semibold">{user?.email}</span>
        </p>

        <p className="text-gray-600 text-sm">
          Rol: <span className="font-semibold">{user?.role}</span>
        </p>

        <button
  onClick={() => {
    logout(); // token sil
    navigate("/login"); // login'e git
  }}
  className="mt-6 rounded-lg bg-black text-white px-4 py-2 hover:bg-gray-900"
>
  Çıkış Yap
</button>

      </div>
    </div>
  );
}
