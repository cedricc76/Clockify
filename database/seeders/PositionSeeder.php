<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Position;

class PositionSeeder extends Seeder
{
    public function run(): void
    {
        Position::query()->delete();

        Position::insert([
            ['name' => 'HR Manager',          'division_id' => 1],
            ['name' => 'Recruiter',           'division_id' => 1],

            ['name' => 'Automation',          'division_id' => 2],
            ['name' => 'Website Development', 'division_id' => 2],

            ['name' => 'Logistics',           'division_id' => 3],
            ['name' => 'Inventory Control',   'division_id' => 3],

            ['name' => 'Product Designer',    'division_id' => 4],
            ['name' => 'Research Analyst',    'division_id' => 4],
        ]);
    }
}
