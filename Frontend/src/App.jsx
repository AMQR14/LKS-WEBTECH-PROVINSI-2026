import { Routes, Route, BrowserRouter, Outlet } from "react-router-dom";
import Katalog from "./pages/Katalog";
import Login from "./pages/Login";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import AdminProduk from "./pages/Admin/AdminProduk";
import AdminTransaksi from "./pages/Admin/AdminTransaksi";
import AdminTambahTransaksi from "./pages/Admin/AdminTambahTransaksi";
import KasirTambahTransaksi from "./pages/Kasir/KasirTambahTransaksi";
import KasirTransaksi from "./pages/Kasir/KasirTransaksi";
import KasirDashboard from "./pages/Kasir/AdminDashboard";
AdminTambahTransaksi;

import { Navigate } from "react-router-dom";
import { useAuth } from "./Context/AuthContext";

function PublicRoute() {
  const { loading } = useAuth();
  const token = localStorage.getItem("token");

  if (loading) return <p>Loading...</p>;
  if (token) return <Navigate to={"/kasir/dashboard"} />;

  return <Outlet />;
}

function AdminRoute() {
  const { loading, user } = useAuth();
  const token = localStorage.getItem("token");

  if (loading) return <p>Loading...</p>;
  if (user.data?.role != "superadmin") return <Navigate to={"/kasir/dashboard"} />;
  if (!token) return <Navigate to={"/"} />;

  return <Outlet />;
}

function KasirRoute() {
  const { loading, user } = useAuth();
  const token = localStorage.getItem("token");

  if (loading) return <p>Loading...</p>;
  if (user?.data?.role == "superadmin") return <Navigate to={"/admin/dashboard"} />;
  if (!token) return <Navigate to={"/"} />;

  return <Outlet />;
}

function AppRoute() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/" element={<Katalog />} />
        <Route path="/login" element={<Login />} />
      </Route>

      <Route element={<AdminRoute />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/produk" element={<AdminProduk />} />
        <Route path="/admin/transaksi" element={<AdminTransaksi />} />
        <Route
          path="/admin/transaksi/tambah"
          element={<AdminTambahTransaksi />}
        />
      </Route>

      <Route element={<KasirRoute />}>
        <Route path="/kasir/transaksi" element={<KasirTransaksi />} />
        <Route
          path="/kasir/transaksi/tambah"
          element={<KasirTambahTransaksi />}
        />
        <Route path="/kasir/dashboard" element={<KasirDashboard />} />
      </Route>
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoute />
    </BrowserRouter>
  );
}

export default App;
