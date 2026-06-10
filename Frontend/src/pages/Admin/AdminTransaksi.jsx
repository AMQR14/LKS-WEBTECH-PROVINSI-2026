import { Plus, X } from "lucide-react";
import Adminlayout from "../../layout/Layout";
import Dialog from "../../Dialog/Dialog";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function AdminTransaksi() {
  return (
    <Adminlayout>
      <div>
        <div className="flex justify-between items-center">
          <p className="font-semibold text-xl">Transaksi</p>
          <Link to={"/admin/transaksi/tambah"}>
            <button
              className="p-3 px-4 bg-[#33436e] hover:bg-[#3e5080] rounded-md font-semibold transition-all text-white"
              onClick={() => openCreate()}
            >
              <Plus />
            </button>
          </Link>
        </div>
        <div className="border-2 border-[#4c5b86] my-4 rounded-md overflow-hidden">
          <table className="w-full divide divide-y-2 overflow-auto">
            <thead className="bg-[#6978a5] text-[#33436e]">
              <tr className="divide divide-x-2">
                <th className="p-1">No</th>
                <th className="p-1">Tanggal</th>
                <th className="p-1">User</th>
                <th className="p-1">Total</th>
              </tr>
            </thead>
            <tbody className="divide-[#4c5b86] divide-y-2">
              <tr className="divide-[#4c5b86] divide-x-2">
                <td className="p-1">No</td>
                <td className="p-1">Tanggal</td>
                <td className="p-1">User</td>
                <td className="p-1">Total</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </Adminlayout>
  );
}
