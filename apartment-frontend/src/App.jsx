import { Routes, Route, Navigate } from "react-router-dom";


import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import User from "./pages/User";
import RequireAuth from "./auth/RequireAuth"; // route koruma component'i
import AdminShell from "./pages/admin/AdminShell";
import AdminHome from "./pages/admin/AdminHome";
import AdminApartments from "./pages/admin/AdminApartments";
import AdminPayments from "./pages/admin/AdminPayments";
import AdminAnnouncements from "./pages/admin/AdminAnnouncements";
import AdminUsers from "./pages/admin/AdminUsers";

import UserShell from "./pages/user/UserShell";
import UserHome from "./pages/user/UserHome";
import UserApartments from "./pages/user/UserApartments";
import UserPayments from "./pages/user/UserPayments";
import UserAnnouncements from "./pages/user/UserAnnouncements";
import Account from "./pages/Account";


export default function App() {
  return (
    <Routes>
      {/* Ana sayfa login'e yönlendirilsin */}
      <Route path="/" element={<Navigate to="/login" />} />

      {/* Auth sayfaları */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Bilinmeyen URL'ler */}
      <Route path="*" element={<Navigate to="/login" />} />

      {/* Admin sayfası: sadece ADMIN girebilir */}
<Route
  path="/admin"
  element={
    <RequireAuth allowedRoles={["ADMIN"]}>
      <AdminShell />
    </RequireAuth>
  }
>
  <Route index element={<AdminHome />} />
  <Route path="apartments" element={<AdminApartments />} />
  <Route path="payments" element={<AdminPayments />} />
  <Route path="announcements" element={<AdminAnnouncements />} />
  <Route path="users" element={<AdminUsers />} />
</Route>

<Route
  path="/user"
  element={
    <RequireAuth>
      <UserShell />
    </RequireAuth>
  }
>
  <Route index element={<UserHome />} />
  <Route path="apartments" element={<UserApartments />} />
  <Route path="payments" element={<UserPayments />} />
  <Route path="announcements" element={<UserAnnouncements />} />
</Route>

      {/*  Hesap ayarları: giriş yapan herkes */}
      <Route
        path="/account"
        element={
          <RequireAuth>
            <Account />
          </RequireAuth>
        }
      />
    </Routes>
  );
}
