import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import { useAuth } from "../../auth/AuthContext";

export default function AdminUsers() {
  const { user, logout } = useAuth();

  const [users, setUsers] = useState([]);
  const [apartments, setApartments] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  //  her kullanıcı için seçilen apartmentId’yi burada tutacağız
  const [selectedApartmentByUser, setSelectedApartmentByUser] = useState({});

  //  Users çek
  const fetchUsers = async () => {
    setError("");
    setLoading(true);
    try {
      
      const res = await api.get("/users");
      setUsers(res.data);

      
      const initial = {};
      res.data.forEach((u) => {
        initial[u.id] = u.apartmentId ?? "";
      });
      setSelectedApartmentByUser(initial);
    } catch (err) {
      console.log("USERS GET ERROR:", err);
      setError("Kullanıcı listesi alınamadı.");
    } finally {
      setLoading(false);
    }
  };

  //  Apartments çek (dropdown için)
  const fetchApartments = async () => {
    try {
      const res = await api.get("/apartments");
      setApartments(res.data);
    } catch (err) {
      console.log("APARTMENTS GET ERROR:", err);
      // apartments gelmese de users sayfası çalışsın diye burada setError basmıyoruz
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchApartments();
    
  }, []);

  //  Admin: apartmentId ata
  const handleAssignApartment = async (userId) => {
    const apartmentId = selectedApartmentByUser[userId] || "";

    
    if (!apartmentId) {
      alert("Lütfen bir apartment seç.");
      return;
    }

    const ok = window.confirm("Bu kullanıcıya seçilen apartmentId atansın mı?");
    if (!ok) return;

    setError("");
    try {
      await api.patch(`/users/${userId}/apartment`, {
        apartmentId, //  UUID string
      });

      //  güncel listeyi çek
      await fetchUsers();
      alert("ApartmentId atandı ✅");
    } catch (err) {
      console.log("ASSIGN APARTMENT ERROR:", err);
      setError("ApartmentId atanamadı. (Yetki / id / backend hata olabilir)");
    }
  };

  //  Admin: apartmentId kaldır (null gönderiyoruz)
  const handleClearApartment = async (userId) => {
    const ok = window.confirm("Bu kullanıcının apartmentId bilgisini kaldırayım mı?");
    if (!ok) return;

    setError("");
    try {
      await api.patch(`/users/${userId}/apartment`, {
        apartmentId: null, //  kaldır
      });

      await fetchUsers();
      alert("ApartmentId kaldırıldı ✅");
    } catch (err) {
      console.log("CLEAR APARTMENT ERROR:", err);
      setError("ApartmentId kaldırılamadı.");
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ fontSize: 28, fontWeight: "bold" }}>Users (Admin)</h2>
          <div style={{ marginTop: 6 }}>
            <div>{user?.email}</div>
            <div>Rol: {user?.role}</div>
          </div>
        </div>

        <div>
          <button onClick={logout}>Çıkış</button>
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <button onClick={fetchUsers}>Yenile</button>
      </div>

      {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}
      {loading && <p>Yükleniyor...</p>}

      <hr style={{ margin: "16px 0" }} />

      <ul style={{ paddingLeft: 16 }}>
        {users.map((u) => (
          <li key={u.id} style={{ border: "1px solid #ddd", padding: 12, marginTop: 10 }}>
            <div><b>Email:</b> {u.email ?? "(yok)"}</div>
            <div><b>Role:</b> {u.role ?? "(yok)"}</div>
            <div><b>User ID:</b> {u.id}</div>
            <div><b>ApartmentId:</b> {u.apartmentId ?? "(yok)"}</div>

            {/*  ApartmentId atama alanı */}
            <div style={{ marginTop: 10, display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <label><b>Daire seç:</b></label>

              <select
                value={selectedApartmentByUser[u.id] ?? ""}
                onChange={(e) =>
                  setSelectedApartmentByUser((prev) => ({
                    ...prev,
                    [u.id]: e.target.value,
                  }))
                }
              >
                <option value="">-- Seçiniz --</option>
                {apartments.map((a) => (
                  <option key={a.id} value={a.id}>
  {a.block} / No: {a.apartmentNo} | Kat: {a.floor} ({a.id.slice(0, 8)}…)
</option>

                ))}
              </select>

              <button onClick={() => handleAssignApartment(u.id)}>Ata</button>
              <button onClick={() => handleClearApartment(u.id)}>Kaldır</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}


