<?php

namespace App\Http\Controllers;

use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(LoginRequest $request): JsonResponse
    {
        $credentials = $request->validated();

        /** @var User|null $user */
        $user = User::where('email', $credentials['email'])->first();

        if (! $user || ! Hash::check($credentials['password'], $user->password)) {
            return $this->error('Credenciais invalidas.', 401);
        }

        $device = $credentials['device_name'] ?? $request->userAgent() ?? 'api-client';

        $token = $user->createToken($device)->plainTextToken;

        return $this->success([
            'token' => $token,
            'user' => $user,
        ], 'Login realizado com sucesso.');
    }

    public function register(RegisterRequest $request): JsonResponse
    {
        $data = $request->validated();

        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
        ]);

        $device = $data['device_name'] ?? $request->userAgent() ?? 'api-client';

        $token = $user->createToken($device)->plainTextToken;

        return $this->success([
            'token' => $token,
            'user' => $user,
        ], 'Registro realizado com sucesso.', 201);
    }

    public function logout(Request $request): JsonResponse
    {
        $request->user()?->currentAccessToken()?->delete();

        return $this->success(null, 'Logout realizado.');
    }
}
