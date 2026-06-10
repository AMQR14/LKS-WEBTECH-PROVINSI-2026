import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../lib/api";

export default function Katalog() {
  const [produks, setProduks] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchProduk() {
    setLoading(true);
    try {
      const res = await api.get("/katalog");
      setProduks(res.data.data);
      console.log(res.data.data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProduk();
  }, []);

  return (
    <div>
      <header className="sticky top-0">
        <div className=" h-20 bg-[#4c5b86] flex items-center px-4 justify-between text-white">
          <p className=" font-semibold text-2xl">UNITAMA COFFEE</p>
          <Link to={"/login"}>
            <button className="p-3 px-4 bg-[#33436e] hover:bg-[#3e5080] rounded-md font-semibold transition-all">
              LOGIN
            </button>
          </Link>
        </div>
        <div className="bg-[#404f78] h-5"></div>
      </header>
      <main>
        <div className="p-6">
          <div className="flex justify-between items-center">
            <p className="text-2xl font-semibold">Katalog</p>
            <div className="">
              <input
                type="text"
                placeholder="Search..."
                className="w-100 border-2 border-gray-200 rounded-md p-1 px-2 focus:outline-none hover:border-[#4c5b86] transition-all"
              />
            </div>
          </div>
          <div className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 my-6 gap-6">
            {produks.map((produk) => (
              <div
                className="w-full h-70 border-2 border-[#33436e] rounded-md hover:scale-101 transition-all"
                key={produk.id}
              >
                <div className=" h-full flex justify-end flex-col">
                  <div className="bg-[#4c5b86] h-20 p-2 text-white">
                    <p className="font-semibold">{produk.nama_produk}</p>
                    <p className="text-sm">{produk.category?.nama_kategori}</p>
                    <div className="flex justify-end">
                      <p className="">${produk.harga}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
