<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdmissionController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\StaffController;
use App\Http\Controllers\StudentController;

// Public routes
Route::post('/admissions', [AdmissionController::class, 'store']);
Route::post('/contact', [ContactController::class, 'store']);
Route::get('/gallery', [GalleryController::class, 'index']);
Route::get('/events', [EventController::class, 'index']);
Route::get('/staff', [StaffController::class, 'index']);
Route::get('/students', [StudentController::class, 'index']);

// Admin routes
Route::post('/admin/login', [AdminController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/admin/stats', [AdminController::class, 'stats']);
    Route::get('/admin/admissions', [AdmissionController::class, 'index']);
    Route::get('/admin/messages', [ContactController::class, 'index']);
    Route::delete('/admin/messages/{id}', [ContactController::class, 'destroy']);
    Route::get('/admin/events', [EventController::class, 'index']);
    Route::post('/admin/logout', [AdminController::class, 'logout']);
    
    // Gallery management
    Route::post('/admin/gallery', [GalleryController::class, 'store']);
    Route::delete('/admin/gallery/{id}', [GalleryController::class, 'destroy']);
    
    // Events management
    Route::post('/admin/events', [EventController::class, 'store']);
    Route::put('/admin/events/{id}', [EventController::class, 'update']);
    Route::delete('/admin/events/{id}', [EventController::class, 'destroy']);
    
    // Staff management
    Route::get('/admin/staff', [StaffController::class, 'index']);
    Route::post('/admin/staff', [StaffController::class, 'store']);
    Route::get('/admin/staff/{id}', [StaffController::class, 'show']);
    Route::put('/admin/staff/{id}', [StaffController::class, 'update']);
    Route::delete('/admin/staff/{id}', [StaffController::class, 'destroy']);
    
    // Student management
    Route::get('/admin/students', [StudentController::class, 'index']);
    Route::post('/admin/students', [StudentController::class, 'store']);
    Route::get('/admin/students/{id}', [StudentController::class, 'show']);
    Route::put('/admin/students/{id}', [StudentController::class, 'update']);
    Route::delete('/admin/students/{id}', [StudentController::class, 'destroy']);
});
