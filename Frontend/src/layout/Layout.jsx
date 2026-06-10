import { Menu } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export default function Adminlayout({ children }) {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const { logout } = useAuth();

  if (!token) {
    navigate("/");
  }
  const [side, setSide] = useState(true);

  const openSide = () => {
    setSide(!side);
  };
  const location = useLocation();

  return (
    <div className="flex flex-col h-screen">
      <header className="sticky top-0">
        <div className=" h-20 bg-[#4c5b86] flex items-center px-4 justify-between text-white">
          <div
            className={`${side ? "ml-40" : "ml-0"} bg-[#33436e] hover:bg-[#3e5080] rounded-md p-1 transition-all`}
            onClick={() => openSide()}
          >
            <Menu />
          </div>
          <button
            className="p-3 px-4 bg-[#33436e] hover:bg-[#3e5080] rounded-md font-semibold transition-all"
            onClick={() => logout()}
          >
            Logout
          </button>
        </div>
        <div className="bg-[#404f78] h-5"></div>
      </header>
      <div>
        <div
          className={`${side ? "w-40" : "w-0"} transition-all fixed top-0 left-0 min-h-screen text-white bg-[#4c5b86] py-3 flex flex-col items-center`}
        >
          <div
            className={`${side ? "flex" : "hidden"} transition-all flex-col items-center`}
          >
            <div className="flex justify-center">
              <p className=" font-semibold text-2xl text-center">
                UNITAMA COFFEE
              </p>
            </div>
            <div className="">
              <ul className="flex my-6 flex-col gap-2">
                <Link to={"/admin/dashboard"}>
                  <li
                    className={`${location.pathname == "/admin/dashboard" ? "border-l-4" : ""} font-semibold hover:bg-[#404f78] p-3 transition-all hover:border-l-4 border-white`}
                  >
                    Dashboard
                  </li>
                </Link>
                <Link to={"/admin/produk"}>
                  <li
                    className={`${location.pathname == "/admin/produk" ? "border-l-4" : ""} font-semibold hover:bg-[#404f78] p-3 transition-all hover:border-l-4 border-white`}
                  >
                    Produk
                  </li>
                </Link>
                <Link to={"/admin/transaksi"}>
                  <li
                    className={`${location.pathname == "/admin/transaksi" ? "border-l-4" : ""} font-semibold hover:bg-[#404f78] p-3 transition-all hover:border-l-4 border-white`}
                  >
                    Transaksi
                  </li>
                </Link>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <main
        className={`${side ? "ml-40" : "ml-0"} transition-all p-4 flex h-screen`}
      >
        <div className="flex-1 h-full">{children}</div>
      </main>
      <footer>
        <div className="bg-[#404f78] h-5"></div>
        <div className="w-full h-14 bg-[#4c5b86]"></div>
      </footer>
    </div>
  );
}
