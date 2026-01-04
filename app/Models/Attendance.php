<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Attendance extends Model
{
    public $timestamps = false; // tidak ada created_at/updated_at

    protected $fillable = [
        'name','email','status','date','time',
        'division_id','division_name','position_id','position_name',
    ];

    protected $casts = [
        'status' => 'integer',
        'date'   => 'date',
    ];
}
