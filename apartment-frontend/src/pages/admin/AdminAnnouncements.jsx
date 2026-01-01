import { useEffect, useState } from "react";
import { api } from "../../api/axios";
import { useAuth } from "../../auth/AuthContext";

export default function AdminAnnouncements() {
  
  const { user, logout } = useAuth();

  
  const [announcements, setAnnouncements] = useState([]);
  
  const [loading, setLoading] = useState(false);
  
  const [error, setError] = useState("");

  
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  
  const [editId, setEditId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  
  const fetchAnnouncements = async () => {
    setError("");
    setLoading(true);

    try {
      const res = await api.get("/announcements");
      setAnnouncements(res.data);
    } catch (err) {
      console.log("ANNOUNCEMENTS GET ERROR:", err);
      setError("Duyurular alınamadı.");
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    fetchAnnouncements();
  }, []);

  
  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");

    try {
      
      
      await api.post("/announcements", {
        title,
        content,
      });

      
      setTitle("");
      setContent("");

      
      await fetchAnnouncements();
    } catch (err) {
      console.log("ANNOUNCEMENTS POST ERROR:", err);
      setError("Duyuru eklenemedi. (Yetki veya backend hata olabilir)");
    }
  };

  
  const startEdit = (a) => {
    setError("");
    setEditId(a.id);
    setEditTitle(a.title ?? "");
    setEditContent(a.content ?? "");
  };

  
  const cancelEdit = () => {
    setEditId(null);
    setEditTitle("");
    setEditContent("");
  };

  
  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");

    if (!editId) return;

    try {
      
      
      await api.patch(`/announcements/${editId}`, {
        title: editTitle,
        content: editContent,
      });

      await fetchAnnouncements();
      cancelEdit();
    } catch (err) {
      console.log("ANNOUNCEMENTS PATCH ERROR:", err);
      setError("Duyuru güncellenemedi. (Yetki veya backend hata olabilir)");
    }
  };

  
  const handleDelete = async (id) => {
    const ok = window.confirm("Bu duyuruyu silmek istediğine emin misin?");
    if (!ok) return;

    setError("");

    try {
      await api.delete(`/announcements/${id}`);
      await fetchAnnouncements();
    } catch (err) {
      console.log("ANNOUNCEMENTS DELETE ERROR:", err);
      setError("Duyuru silinemedi. Yetki veya id hatası olabilir.");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Announcements</h1>

      {/* Oturum açan kullanıcı bilgisi */}
      <div style={{ marginBottom: 12 }}>
        <div>{user?.email}</div>
        <div>Rol: {user?.role}</div>
        <button onClick={logout}>Çıkış</button>
      </div>

      <h2>Announcements (Admin)</h2>

      {/* Düzenleme formu: sadece editId doluysa göster */}
      {editId && (
        <form
          onSubmit={handleUpdate}
          style={{ marginTop: 16, border: "1px solid #ddd", padding: 12 }}
        >
          <h3 style={{ fontWeight: "bold" }}>Duyuru Güncelle</h3>

          <div style={{ marginTop: 8 }}>
            <label>Title:</label>
            <br />
            <input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Yeni başlık"
              style={{ width: "100%" }}
            />
          </div>

          <div style={{ marginTop: 8 }}>
            <label>Content:</label>
            <br />
            <input
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              placeholder="Yeni içerik"
              style={{ width: "100%" }}
            />
          </div>

          {/* ✅ Artık hedef UUID alanı yok; duyuru otomatik tüm dairelere gider */}
          <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
            <button type="submit">Kaydet</button>
            <button type="button" onClick={cancelEdit}>
              İptal
            </button>
          </div>
        </form>
      )}

      <button onClick={fetchAnnouncements}>Yenile</button>

      {error && <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>}

      <hr style={{ margin: "16px 0" }} />

      {/* Yeni duyuru ekleme formu */}
      <h3>Yeni Duyuru Ekle</h3>

      <form onSubmit={handleCreate}>
        <div style={{ marginBottom: 8 }}>
          <label>Title: </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Örn: Aidat Ödemeleri"
            style={{ width: 400 }}
          />
        </div>

        <div style={{ marginBottom: 8 }}>
          <label>Content: </label>
          <input
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Örn: Son ödeme tarihi 25 Ocak"
            style={{ width: 400 }}
          />
        </div>

        {/* ✅ Target Apartment Ids alanı kaldırıldı */}
        <button type="submit">Ekle</button>
      </form>

      <hr style={{ margin: "16px 0" }} />

      {/* Liste */}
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

              {/* Sil butonu */}
              <button
                onClick={() => handleDelete(a.id)}
                style={{
                  marginTop: "6px",
                  color: "white",
                  background: "crimson",
                  padding: "6px 10px",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Sil
              </button>

              {/* Düzenle butonu */}
              <button onClick={() => startEdit(a)} style={{ marginTop: 6 }}>
                Düzenle
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
