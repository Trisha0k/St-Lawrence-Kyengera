<?php

namespace App\Http\Controllers;

use App\Models\Admission;
use Illuminate\Http\Request;

class AdmissionController extends Controller
{
    public function index()
    {
        return Admission::latest()->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'student_first_name' => 'required|string',
            'student_last_name' => 'required|string',
            'dob' => 'required|date',
            'gender' => 'required|string',
            'class' => 'required|string',
            'school' => 'required|string',
            'religion' => 'required|string',
            'parent_first_name' => 'required|string',
            'parent_last_name' => 'required|string',
            'phone' => 'required|string',
            'email' => 'required|email',
            'nin' => 'required|string',
            'address' => 'required|string',
            'passport_photo' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        if ($request->hasFile('passport_photo')) {
            $path = $request->file('passport_photo')->store('passports', 'public');
            $validated['passport_photo'] = $path;
        }

        $validated['submitted_at'] = now();
        
        Admission::create($validated);

        return response()->json(['success' => true, 'message' => 'Student admitted successfully']);
    }
}
