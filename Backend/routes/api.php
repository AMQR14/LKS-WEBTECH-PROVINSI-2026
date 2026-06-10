<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\KasirController;
use App\Http\Controllers\KatalogController;
use App\Http\Controllers\KategoriController;
use App\Http\Controllers\ProdukController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']); 
    Route::post('/login', [AuthController::class, 'login']); 

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/user', [AuthController::class, 'user']);
        Route::post('/logout', [AuthController::class, 'logout']);
    });
});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/dashboard', [AuthController::class, 'dashboard']);
    Route::apiResource('/produk', ProdukController::class); 
    Route::post('/produk/store', [ProdukController::class, 'store']); 
    Route::apiResource('/transaksi', KasirController::class); 
    Route::post('/transaksi/store', [KasirController::class, 'store']); 
});


Route::apiResource('/kategori', KategoriController::class);
Route::apiResource('/katalog', KatalogController::class); 


