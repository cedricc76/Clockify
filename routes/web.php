<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\AttendanceController;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('/attendance/is-clocked-in', [AttendanceController::class, 'getIsClockedIn']);
    Route::post('/attendance/toggle', [AttendanceController::class, 'toggle']);
    Route::get('/attendance/recent', [AttendanceController::class, 'getRecentAttendance']);
    Route::get('/attendance/weekly', [AttendanceController::class, 'getWeeklyAttendance']);
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
