import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import { useAuth } from "../../auth/AuthContext";

export default function UserAnnouncements() {
  const { user, logout } = useAuth();

  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  //  Duyuruları çek
  const fetchAnnouncements = async () => {
    setError("");
    setLoading(true);

    try {
      
      const res = await api.get("/announcements");
      setAnnouncements(res.data);
    } catch (err) {
      console.log("USER ANNOUNCEMENTS GET ERROR:", err);
      setError("Duyurular alınamadı. (Token / backend hatası olabilir)");
    } finally {
      setLoading(false);
    }
  };

  //  Sayfa açılınca otomatik çağır
  useEffect(() => {
    fetchAnnouncements();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Announcements</h1>

      <div style={{ marginBottom: 10 }}>
        <div>{user?.email}</div>
        <button onClick={logout}>Çıkış</button>
      </div>

      <h2>Announcements (User)</h2>

      <button onClick={fetchAnnouncements}>Yenile</button>

      {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}

      {loading ? (
        <p>Yükleniyor...</p>
      ) : (
        <ul>
          {announcements.map((a) => (
            <li
              key={a.id}
              style={{ border: "1px solid #ddd", padding: 8, marginTop: 8 }}
            >
              <div>
                <b>Title:</b> {a.title ?? "(yok)"}
              </div>
              <div>
                <b>Content:</b> {a.content ?? "(yok)"}
              </div>
              <div>
                <b>ID:</b> {a.id}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
