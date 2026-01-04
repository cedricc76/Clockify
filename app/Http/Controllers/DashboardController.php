<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Attendance;

class DashboardController extends Controller
{
    public function index()
    {
        $user  = Auth::user();
        $today = now()->toDateString();

        $last = Attendance::where('email', $user->email)
            ->where('date', $today)
            ->orderByDesc('id')
            ->first();

        $isClockedIn = $last ? ((int) $last->status === 1) : false;

        return Inertia::render('dashboard', [
            'statistics' => [
                'employees' => User::count(),
            ],
            'user'        => $user,
            'isClockedIn' => $isClockedIn,
        ]);
    }
}