<?php

namespace App\Http\Controllers;

use App\Models\Gallery;
use Illuminate\Http\Request;

class GalleryController extends Controller
{
    public function index()
    {
        return Gallery::latest()->get();
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'image' => 'required|image|mimes:jpeg,png,jpg|max:5120',
            'caption' => 'nullable|string',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('gallery', 'public');
            Gallery::create([
                'image_path' => $path,
                'caption' => $validated['caption'] ?? null,
            ]);
        }

        return response()->json(['success' => true, 'message' => 'Image uploaded successfully']);
    }

    public function destroy($id)
    {
        $image = Gallery::findOrFail($id);
        \Storage::disk('public')->delete($image->image_path);
        $image->delete();

        return response()->json(['success' => true, 'message' => 'Image deleted successfully']);
    }
}
