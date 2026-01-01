import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../api/axios";

export default function Register() {
  const navigate = useNavigate(); 

  //  Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");

  //  UI state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  //  Register submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basit kontrol
    if (!email || !password) {
      setError("Email ve şifre zorunlu.");
      return;
    }
    if (password !== password2) {
      setError("Şifreler aynı değil.");
      return;
    }

    setLoading(true);
    try {
      //  Backend: POST /auth/register
      await api.post("/auth/register", { email, password });

      //  başarı -> login'e yönlendir
      navigate("/login");
    } catch (err) {
      console.log("REGISTER ERROR:", err);

      const msg =
        err?.response?.data?.message ||
        "Kayıt başarısız. Email zaten kayıtlı olabilir.";
      setError(Array.isArray(msg) ? msg.join(", ") : msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    // index.css'teki auth tasarımı
    <div className="auth">
      {/* Kart */}
      <div>
        {/* Başlık */}
        <div style={{ marginBottom: 14 }}>
          <h1>Kayıt Ol</h1>
          <p>Yeni bir tenant hesabı oluştur.</p>
        </div>

        {/* Hata */}
        {error && (
          <div className="alert alert--error">
            <p>{error}</p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div>
            <label>Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@gmail.com"
              autoComplete="email"
              required
            />
          </div>

          <div>
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="en az 4 karakter"
              autoComplete="new-password"
              required
            />
          </div>

          <div>
            <label>Password (tekrar)</label>
            <input
              type="password"
              value={password2}
              onChange={(e) => setPassword2(e.target.value)}
              placeholder="şifreyi tekrar yaz"
              autoComplete="new-password"
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Kaydediliyor..." : "Kayıt Ol"}
          </button>
        </form>

        {/* Login link */}
        <div style={{ marginTop: 14, color: "#4b5563", fontSize: 14 }}>
          Zaten hesabın var mı?{" "}
          <Link
            to="/login"
            style={{
              color: "#111827",
              fontWeight: 700,
              textDecoration: "none",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.textDecoration = "underline")}
            onMouseLeave={(e) => (e.currentTarget.style.textDecoration = "none")}
          >
            Giriş Yap
          </Link>
        </div>
      </div>
    </div>
  );
}
