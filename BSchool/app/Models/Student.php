<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    protected $fillable = [
        'name',
        'student_id',
        'class',
        'section',
        'date_of_birth',
        'gender',
        'parent_name',
        'parent_phone',
        'parent_email',
        'address',
        'photo',
        'admission_date',
        'status'
    ];

    protected $casts = [
        'date_of_birth' => 'date',
        'admission_date' => 'date',
    ];
}
