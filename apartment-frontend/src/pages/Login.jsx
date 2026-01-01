import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/axios";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const { login } = useAuth(); 
  const nav = useNavigate(); 

  // form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ui state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      //  backend: POST /auth/login -> { access_token, user }
      const res = await api.post("/auth/login", { email, password });

      //  localStorage + context
      login(res.data);

      //  role'a göre yönlendirme
      const role = res.data?.user?.role;
      if (role === "admin" || role === "ADMIN") nav("/admin");
      else nav("/user");
    } catch (err) {
      console.log("LOGIN ERROR:", err);
      setError("Giriş başarısız. Email/Şifre hatalı olabilir.");
    } finally {
      setLoading(false);
    }
  };

  return (
    //  index.css'teki auth tasarımı
    <div className="auth">
      {/* Kart */}
      <div>
        {/* Başlık */}
        <div style={{ marginBottom: 14 }}>
          <h1>ApartmentApp</h1>
          <p>Hesabınla giriş yap.</p>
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
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
          </button>
        </form>

        {/* Register link */}
        <div style={{ marginTop: 14, color: "#4b5563", fontSize: 14 }}>
          Hesabın yok mu?{" "}
          <button
            onClick={() => nav("/register")}
            type="button"
            style={{
              background: "transparent",
              color: "#111827",
              padding: 0,
              borderRadius: 0,
              fontWeight: 700,
            }}
          >
            Kayıt Ol
          </button>
        </div>
      </div>
    </div>
  );
}
