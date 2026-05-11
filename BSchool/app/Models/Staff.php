<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Staff extends Model
{
    protected $table = 'staff';
    
    protected $fillable = [
        'name',
        'email',
        'phone',
        'position',
        'department',
        'photo',
        'bio',
        'date_joined',
        'status'
    ];

    protected $casts = [
        'date_joined' => 'date',
    ];
}
