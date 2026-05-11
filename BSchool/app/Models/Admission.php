<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Admission extends Model
{
    protected $fillable = [
        'student_first_name', 'student_last_name', 'dob', 'gender', 'class',
        'school', 'religion', 'parent_first_name', 'parent_last_name',
        'phone', 'email', 'nin', 'address', 'passport_photo', 'submitted_at'
    ];
}
