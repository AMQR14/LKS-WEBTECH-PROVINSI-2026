import { Minus, MoveLeft, Plus, X } from "lucide-react";
import KasirLayout from "../../layout/KasirLayout";
import Dialog from "../../Dialog/Dialog";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function KasirTambahTransaksi() {
  return (
    <KasirLayout>
      <div>
        <div className="flex justify-between items-center">
          <p className="font-semibold text-xl">Tambah Transaksi</p>
          <Link to={"/kasir/transaksi"}>
            <button
              className="p-3 px-4 bg-[#33436e] hover:bg-[#3e5080] rounded-md font-semibold transition-all text-white"
              onClick={() => openCreate()}
            >
              <MoveLeft />
            </button>
          </Link>
        </div>
        <div className="flex gap-4 my-4">
          <div className="bg-gray-200 rounded-md h-180 w-full md:w-[70%] p-2 overflow-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 my-6 gap-6">
              <div className="w-full h-70 border-2 border-[#33436e] rounded-md transition-all">
                <div className=" h-full flex justify-end flex-col">
                  <div className="flex-1 justify-end w-full flex">
                    <div className="w-10 h-10 rounded-md text-end m-2 flex items-center justify-center text-white bg-[#4c5b86] hover:scale-105">
                      <Plus />
                    </div>
                  </div>
                  <div className="bg-[#4c5b86] h-20 p-2 text-white">
                    <p className="font-semibold">product name</p>
                    <p className="text-sm">category</p>
                    <p className="flex justify-end">
                      <p className="">$20</p>
                    </p>
                  </div>
                </div>
              </div>
              <div className="w-full h-70 border-2 border-[#33436e] rounded-md transition-all">
                <div className=" h-full flex justify-end flex-col">
                  <div className="flex-1 justify-end w-full flex">
                    <div className="w-10 h-10 rounded-md text-end m-2 flex items-center justify-center text-white bg-[#4c5b86] hover:scale-105">
                      <Plus />
                    </div>
                  </div>
                  <div className="bg-[#4c5b86] h-20 p-2 text-white">
                    <p className="font-semibold">product name</p>
                    <p className="text-sm">category</p>
                    <p className="flex justify-end">
                      <p className="">$20</p>
                    </p>
                  </div>
                </div>
              </div>
              <div className="w-full h-70 border-2 border-[#33436e] rounded-md transition-all">
                <div className=" h-full flex justify-end flex-col">
                  <div className="flex-1 justify-end w-full flex">
                    <div className="w-10 h-10 rounded-md text-end m-2 flex items-center justify-center text-white bg-[#4c5b86] hover:scale-105">
                      <Plus />
                    </div>
                  </div>
                  <div className="bg-[#4c5b86] h-20 p-2 text-white">
                    <p className="font-semibold">product name</p>
                    <p className="text-sm">category</p>
                    <p className="flex justify-end">
                      <p className="">$20</p>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-200 rounded-md h-fit w-[30%] p-4 ">
            <div className="flex flex-col gap-6 border-b-2 border-[#4c5b86]">
              <div className="">
                <div className="flex justify-between">
                  <div>
                    <p className="font-semibold">Sukun</p>
                    <p>2 * Rp.38.000= Rp. 76.000</p>
                  </div>
                  <div className="flex">
                    <div className="w-10 h-10 rounded-md text-end m-2 flex items-center justify-center text-white bg-[#4c5b86] hover:scale-105">
                      <Minus />
                    </div>
                    <div className="w-10 h-10 rounded-md text-end m-2 flex items-center justify-center text-white bg-[#4c5b86] hover:scale-105">
                      <Plus />
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex justify-between">
                  <div>
                    <p className="font-semibold">Sukun</p>
                    <p>2 * Rp.38.000= Rp. 76.000</p>
                  </div>
                  <div className="flex">
                    <div className="w-10 h-10 rounded-md text-end m-2 flex items-center justify-center text-white bg-[#4c5b86] hover:scale-105">
                      <Minus />
                    </div>
                    <div className="w-10 h-10 rounded-md text-end m-2 flex items-center justify-center text-white bg-[#4c5b86] hover:scale-105">
                      <Plus />
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex justify-between">
                  <div>
                    <p className="font-semibold">Sukun</p>
                    <p>2 * Rp.38.000= Rp. 76.000</p>
                  </div>
                  <div className="flex">
                    <div className="w-10 h-10 rounded-md text-end m-2 flex items-center justify-center text-white bg-[#4c5b86] hover:scale-105">
                      <Minus />
                    </div>
                    <div className="w-10 h-10 rounded-md text-end m-2 flex items-center justify-center text-white bg-[#4c5b86] hover:scale-105">
                      <Plus />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="my-4 flex flex-col gap-4 font-semibold">
              <div className="flex justify-between items-center">
                <p>Total Harga: </p>
                <p>Rp. 270.000</p>
              </div>
              <div className="flex justify-between items-center">
                <p>Diskon(%): </p>
                <input
                  type="number"
                  min={0}
                  className="w-30 border-2 border-[#62729e] rounded-md p-1 px-2 focus:outline-none hover:border-[#4c5b86] transition-all"
                />
              </div>
              <div className="flex justify-between items-center">
                <p>Total Pembayaran: </p>
                <p>Rp. 243.000</p>
              </div>
              <div className="flex w-full justify-end">
                <Link to={"/admin/transaksi"}>
                  <button className="p-2 px-4 bg-[#33436e] hover:bg-[#3e5080] rounded-md font-semibold transition-all text-white">
                    Simpan
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </KasirLayout>
  );
}
