<?php

namespace App\Http\Controllers;

use App\Models\Message;
use Illuminate\Http\Request;

class ContactController extends Controller
{
    public function index()
    {
        return Message::latest()->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'full_name' => 'required|string',
            'phone_number' => 'required|string',
            'email' => 'required|email',
            'user_message' => 'required|string',
        ]);

        Message::create($validated);

        return response()->json(['success' => true, 'message' => 'Message sent successfully']);
    }
}
