<?php

namespace App\Http\Controllers;

use App\Models\Kategori;
use App\Models\Produk;
use App\Models\Transaksi;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{

    public function login(Request $request) {
        if(!Auth::attempt($request->only('email', 'password'))){
            return response()->json([
                'message'=> 'failed / invalid credentials',
                'data'=> null
            ], 401);
        }

        $user = Auth::user();

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message'=> 'success',
            'access_token' => $token,
            'data'=> [
                'token'=> $token,
                'user_info'=> $user,
            ]
            
        ], 200);
    }

    public function logout(Request $request) {
        $request->user()->currentAccessToken()->delete();

        try{
            return response()->json([
                'message'=> 'logout success',
                'data'=> null
            ], 200);
        }catch(\Exception $e){
            return response()->json([
                'message'=> 'failed / invalid token',
                'data'=> null
            ], 201);
        }
    }

    public function user(Request $request) {
        $user = $request->user();
        
        return response()->json([
            'message'=> 'success',
            'data'=> $user
        ]);
    }

    public function dashboard(Request $request) {
        $user = $request->user();

        $kategori = count(Kategori::all());
        $produk = count(Produk::all());
        $transaksi = count(Transaksi::all());

        try{
            return response()->json([
                'message'=> 'logout success',
                'data'=> [
                    'name'=> $user->name,
                    'email'=> $user->email,
                    'role'=> $user->role,
                    'total_kategori'=> $kategori,
                    'total_produk'=> $produk,
                    'total_transaksi'=> $transaksi
                ]
            ], 200);
        }catch(\Exception $e){
            return response()->json([
                'message'=> 'failed / invalid token',
                'data'=> null
            ], 201);
        }
    }
}
