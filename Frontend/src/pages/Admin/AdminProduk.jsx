import { FastForward, Plus, X } from "lucide-react";
import Adminlayout from "../../layout/Layout";
import Dialog from "../../Dialog/Dialog";
import { useEffect, useState } from "react";
import api from "../../lib/api";

export default function AdminProduk() {
  const [create, setCreate] = useState(false);
  const [produks, setProduks] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchAllProduk() {
    setLoading(true);
    try {
      const res = await api.get("/produk");
      setProduks(res.data.data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAllProduk();
  }, []);

  //create
  const [form, setForm] = useState({
    nama_produk: "",
    stok: "",
    harga: "",
    kategori_id: "",
  });

  const [error, setError] = useState({});

  async function handleCreate(e) {
    e.preventDefault();
    setLoading(true);
    setError({});
    try {
      await api.post("/produk/store", {
        nama_produk: form.nama_produk,
        stok: form.stok,
        harga: form.harga,
        kategori_id: form.kategori_id,
      });
      openCreate()
      fetchAllProduk()
    } catch (err) {
      if (err.response.status == 422) {
        setError(err.response.data.errors);
      }
    } finally {
      setLoading(false);
    }
  }

  const openCreate = () => {
    setCreate(!create);
    setForm("");
    setError("");
  };

  const [kategori, setKategori] = useState([]);

  async function fetchKategori() {
    setLoading(true);
    try {
      const res = await api.get("/kategori");
      setKategori(res.data.data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchKategori();
  }, []);

  return (
    <Adminlayout>
      {create && (
        <Dialog>
          <div>
            <div className="flex justify-between">
              <div>
                <div className="font-semibold text-lg">Tambah Product</div>
              </div>
              <div>
                <button
                  className="p-3 px-4 bg-[#33436e] hover:bg-[#3e5080] rounded-md font-semibold transition-all text-white"
                  onClick={() => openCreate()}
                >
                  <X />
                </button>
              </div>
            </div>
            <form
              action=""
              className="my-4 flex gap-4 flex-col"
              onSubmit={handleCreate}
            >
              <div className="flex flex-col gap-1">
                <label htmlFor="" className="font-semibold">
                  Nama Produk:
                </label>
                <input
                  type="text"
                  placeholder="Nama produk"
                  className="w-full border-2 border-gray-200 rounded-md p-2 px-2 focus:outline-none hover:border-[#4c5b86] transition-all"
                  onChange={(e) =>
                    setForm({ ...form, nama_produk: e.target.value })
                  }
                />
                {error?.nama_produk && (
                  <p className="text-red-500">{error?.nama_produk[0]}</p>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="" className="font-semibold">
                  Kategori:
                </label>
                <select
                  type="text"
                  placeholder="Enter your password"
                  className="w-full border-2 border-gray-200 rounded-md p-2 px-2 focus:outline-none hover:border-[#4c5b86] transition-all"
                  onChange={(e) =>
                    setForm({ ...form, kategori_id: e.target.value })
                  }
                >
                  <option value="" selected disabled>
                    Pilih Kategori
                  </option>
                  {kategori.map((kat) => (
                    <option value={kat.id}>{kat.nama_kategori}</option>
                  ))}
                </select>
                {error?.kategori_id && (
                  <p className="text-red-500">{error?.kategori_id[0]}</p>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="" className="font-semibold">
                  Harga:
                </label>
                <input
                  type="number"
                  min={0}
                  placeholder="Harga"
                  className="w-full border-2 border-gray-200 rounded-md p-2 px-2 focus:outline-none hover:border-[#4c5b86] transition-all"
                  onChange={(e) => setForm({ ...form, harga: e.target.value })}
                />
                {error?.harga && (
                  <p className="text-red-500">{error?.harga[0]}</p>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="" className="font-semibold">
                  Stok:
                </label>
                <input
                  type="number"
                  min={0}
                  placeholder="Stok"
                  className="w-full border-2 border-gray-200 rounded-md p-2 px-2 focus:outline-none hover:border-[#4c5b86] transition-all"
                  onChange={(e) => setForm({ ...form, stok: e.target.value })}
                />
                {error?.stok && (
                  <p className="text-red-500">{error?.stok[0]}</p>
                )}
              </div>
              <button className="p-3 px-4 mt-4 w-full bg-[#33436e] hover:bg-[#3e5080] rounded-md font-semibold transition-all text-white">
                Login
              </button>
            </form>
          </div>
        </Dialog>
      )}

      <div>
        <div className="flex justify-between items-center">
          <p className="font-semibold text-xl">Produk</p>
          <button
            className="p-3 px-4 bg-[#33436e] hover:bg-[#3e5080] rounded-md font-semibold transition-all text-white"
            onClick={() => openCreate()}
          >
            <Plus />
          </button>
        </div>
        <div className="border-2 border-[#4c5b86] my-4 rounded-md overflow-hidden">
          <table className="w-full divide divide-y-2 overflow-auto">
            <thead className="bg-[#6978a5] text-[#33436e]">
              <tr className="divide divide-x-2">
                <th className="p-1">No</th>
                <th className="p-1">Kategori</th>
                <th className="p-1">Produk</th>
                <th className="p-1">Stok</th>
                <th className="p-1">Harga</th>
              </tr>
            </thead>
            <tbody className=" divide-y-2 divide-[#4c5b86]">
              {produks.map((produk, index) => (
                <tr className="divide-[#4c5b86] divide-x-2">
                  <td className="p-1">{index + 1}</td>
                  <td className="p-1">{produk.kategori.nama_kategori}</td>
                  <td className="p-1">{produk.nama_produk}</td>
                  <td className="p-1">{produk.stok}</td>
                  <td className="p-1">{produk.harga}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Adminlayout>
  );
}
