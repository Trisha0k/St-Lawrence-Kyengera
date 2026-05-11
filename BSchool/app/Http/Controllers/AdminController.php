<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use App\Models\Admission;
use App\Models\Message;
use App\Models\Event;
use App\Models\Staff;
use App\Models\Student;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    public function login(Request $request)
    {
        $validated = $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);

        // Try to find admin by username or email
        $admin = Admin::where('username', $validated['username'])
                     ->orWhere('email', $validated['username'])
                     ->first();

        // Check if admin exists and password matches
        if (!$admin || !Hash::check($validated['password'], $admin->password)) {
            return response()->json(['success' => false, 'message' => 'Invalid credentials'], 401);
        }

        $token = $admin->createToken('admin-token')->plainTextToken;

        return response()->json([
            'success' => true,
            'token' => $token,
            'admin' => $admin
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();
        return response()->json(['success' => true, 'message' => 'Logged out successfully']);
    }

    public function stats()
    {
        return response()->json([
            'admissions' => Admission::count(),
            'messages' => Message::count(),
            'events' => Event::count(),
            'staff' => Staff::count(),
            'students' => Student::count(),
        ]);
    }
}
