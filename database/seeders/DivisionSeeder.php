<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Division;

class DivisionSeeder extends Seeder
{
    public function run(): void
    {
        Division::query()->delete();

        Division::insert([
            ['name' => 'HRGA'],
            ['name' => 'IT'],
            ['name' => 'PPIC'],
            ['name' => 'RND'],
        ]);
    }
}
