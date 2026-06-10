<?php

namespace App\Http\Controllers;

use App\Models\Produk;
use Illuminate\Http\Request;

class ProdukController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $produk = Produk::with('kategori')->get();

        try{
            return response()->json([
                'data'=> $produk
            ], 200);
        }catch(\Exception $e){
            return response()->json([
                'message'=> 'failed / forbidden',
                'data'=> null
            ], 201);
        }
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'kategori_id'=> 'required',
            'nama_produk'=> 'required',
            'harga'=> 'required',
            'stok'=> 'required',
            'gambar'=> 'nullable',
        ]);

        $produk = Produk::create([
            'kategori_id'=> $request->kategori_id,
            'nama_produk'=> $request->nama_produk,
            'harga'=> $request->harga,
            'stok'=> $request->stok,
            'gambar'=> $request->gambar,
        ]);

        try{
            return response()->json([
                'message'=> 'product created',
                'data'=> $produk
            ], 200);
        }catch(\Exception $e){
            return response()->json([
                'message'=> 'failed / validation error / forbidden',
                'data'=> null
            ], 201);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
