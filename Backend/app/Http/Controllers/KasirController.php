<?php

namespace App\Http\Controllers;

use App\Models\Produk;
use App\Models\Transaksi;
use Illuminate\Http\Request;

class KasirController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $transaksi = Transaksi::all();

        try{
            return response()->json([
                'data'=> $transaksi
            ], 200);
        }catch(\Exception $e){
            return response()->json([
                'message'=> 'failed / unauthorized',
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
            'produk_id'=> 'required',
            'jumlah'=> 'required',
            'diskon_persen'=> 'required'
        ]);

        $proid = null;
        if($request->produk_id){
            $proid = $request->produk_id;
        }

        $produk = null;
        if($proid){
            $produk = Produk::where('id', $proid)->first();
        }


        Transaksi::create([
            'user_id'=> $request->user()->id,
            'total_harga'=> (($produk->harga * $request->jumlah) * $request->diskon_persen) / 100,
            'diskon_persen'=> $request->diskon_persen,
            'tanggal_transaksi'=> now()
        ]);

        $transaksi = Transaksi::all();

        try{
            return response()->json([
                'message'=> 'transaction success',
                'data'=> $transaksi
            ], 200);
        }catch(\Exception $e){
            return response()->json([
                'message'=> 'failed / out of stock / validation error',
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
