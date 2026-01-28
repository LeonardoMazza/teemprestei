<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CardController;
use App\Http\Controllers\LoanController;
use App\Http\Controllers\PersonController;
use Illuminate\Support\Facades\Route;

Route::post('login', [AuthController::class, 'login']);
Route::post('register', [AuthController::class, 'register']);

Route::middleware('auth:sanctum')->group(function (): void {
    Route::post('logout', [AuthController::class, 'logout']);

    Route::get('cards', [CardController::class, 'index']);
    Route::post('cards', [CardController::class, 'store']);
    Route::put('cards/{card}', [CardController::class, 'update']);
    Route::delete('cards/{card}', [CardController::class, 'destroy']);

    Route::get('people', [PersonController::class, 'index']);
    Route::post('people', [PersonController::class, 'store']);
    Route::put('people/{person}', [PersonController::class, 'update']);
    Route::delete('people/{person}', [PersonController::class, 'destroy']);

    Route::get('loans', [LoanController::class, 'index']);
    Route::post('loans', [LoanController::class, 'store']);
    Route::put('loans/{loan}/return', [LoanController::class, 'returnLoan']);
});
