<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Admin;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Admin::create([
            'username' => 'Mutoni Precious',
            'email' => 'mutoniprecious94@gmail.com',
            'password' => Hash::make('@precious#'),
        ]);
    }
}
