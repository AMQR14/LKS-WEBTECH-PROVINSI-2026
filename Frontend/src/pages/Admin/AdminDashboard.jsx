import { Link } from "react-router-dom";
import Adminlayout from "../../layout/Layout";
import { useAuth } from "../../Context/AuthContext";
import { useEffect, useState } from "react";
import api from "../../lib/api";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const [datas, setDatas] = useState([]);

  async function fetchDashboard() {
    setLoading(true);
    try {
      const res = await api.get("/dashboard");
      setDatas(res.data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDashboard();
  }, []);
  return (
    <div>
      <Adminlayout>
        <div>
          <div className=" bg-gray-200 h-50 rounded-md p-4 flex flex-col justify-between">
            <p className="font-semibold">
              Selamat datang di dashboard UNITAMA COFFEE
            </p>
            <div className="my-2">
              <p className="font-semibold">Informasi Akun:</p>
              <div className="flex gap-2 flex-col my-1">
                <div className="flex gap-1">
                  <label htmlFor="">Name:</label>
                  <p>{user.data?.name}</p>
                </div>
                <div className="flex gap-1">
                  <label htmlFor="">Email:</label>
                  <p>{user.data?.email}</p>
                </div>
                <div className="flex gap-1">
                  <label htmlFor="">Role:</label>
                  <p>{user.data?.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 my-6 gap-6">
          <div className="w-full h-50 rounded-md bg-gray-200 flex items-center justify-center">
            <div className="flex items-center flex-col gap-6">
              <p className="font-semibold text-2xl">Total Kategori</p>
              <p className="font-semibold text-4xl">{datas.data?.total_kategori}</p>
            </div>
          </div>
          <div className="w-full h-50 rounded-md bg-gray-200 flex items-center justify-center">
            <div className="flex items-center flex-col gap-6">
              <p className="font-semibold text-2xl">Total Produk</p>
              <p className="font-semibold text-4xl">{datas.data?.total_produk}</p>
            </div>
          </div>
          <div className="w-full h-50 rounded-md bg-gray-200 flex items-center justify-center">
            <div className="flex items-center flex-col gap-6">
              <p className="font-semibold text-2xl">Total Transaksi</p>
              <p className="font-semibold text-4xl">{datas.data?.total_transaksi}</p>
            </div>
          </div>
        </div>
      </Adminlayout>
    </div>
  );
}
