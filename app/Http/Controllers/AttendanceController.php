<?php

namespace App\Http\Controllers;

use App\Models\Attendance;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Carbon\Carbon;

class AttendanceController extends Controller
{
    private function autoClockOutIfNeeded($user, string $date, string $cutoff = '23:10:00'): void
    {
        $now = now();
        $cutoffDateTime = Carbon::parse($date . ' ' . $cutoff);

        if ($now->lt($cutoffDateTime)) return;

        $records = Attendance::where('email', $user->email)
            ->where('date', $date)
            ->orderBy('time')
            ->get();

        if ($records->isEmpty()) return;

        $lastIn = $records->where('status', 1)->last();
        if (!$lastIn) return;

        $outAfterLastIn = $records
            ->filter(fn($r) => $r->status == 0 && $r->time > $lastIn->time)
            ->first();

        if ($outAfterLastIn) return;

        Attendance::create([
            'name'          => $user->name,
            'email'         => $user->email,
            'status'        => 0,
            'date'          => $date,
            'time'          => $cutoff,
            'division_id'   => $user->division_id,
            'division_name' => optional($user->division)->name,
            'position_id'   => $user->position_id,
            'position_name' => optional($user->position)->name,
        ]);
    }

    private function formatDuration($minutes): string
    {
        $minutes = max(0, (int) $minutes);
        return sprintf('%dh - %02dm', intdiv($minutes, 60), $minutes % 60);
    }

    public function toggle(Request $request)
    {
        $user  = Auth::user();
        $now   = now();
        $today = $now->toDateString();
        $time  = $now->format('H:i:s');

        // Auto-clock out
        $this->autoClockOutIfNeeded($user, $today);

        $records = Attendance::where('email', $user->email)
            ->where('date', $today)
            ->orderBy('time')
            ->get();

        $lastIn = $records->where('status', 1)->last();
        $lastOut = $records->where('status', 0)->last();

        if (!$lastIn) {
            $newStatus = 1;
        } elseif ($lastOut && $lastOut->time > $lastIn->time) {
            $newStatus = 1;
        } else {
            $newStatus = 0;
        }

        Attendance::create([
            'name'          => $user->name,
            'email'         => $user->email,
            'status'        => $newStatus,
            'date'          => $today,
            'time'          => $time,
            'division_id'   => $user->division_id,
            'division_name' => optional($user->division)->name,
            'position_id'   => $user->position_id,
            'position_name' => optional($user->position)->name,
        ]);

        return response()->json([
            'status'        => 'success',
            'message'       => $newStatus == 1 ? 'clocked_in' : 'clocked_out',
            'isClockedIn'   => $newStatus == 1,
            'latest_status' => $newStatus,
            'time'          => $time,
        ]);
    }

    public function getRecentAttendance()
    {
        $user = Auth::user();
        $today = now()->toDateString();
        $now = now();

        $records = Attendance::where('email', $user->email)
            ->where('date', $today)
            ->orderBy('time')
            ->get();

        if ($records->isEmpty()) {
            return response()->json([
                'message' => 'No attendance history found',
                'data' => null,
            ]);
        }

        $lastIn = $records->where('status', 1)->last();

        // ✅ FIX: Gunakan gt() bukan gte() untuk memastikan clock out SETELAH clock in
        $lastOut = null;
        if ($lastIn) {
            $lastOut = $records->where('status', 0)
                ->filter(fn($r) => $r->time > $lastIn->time)
                ->last();
        }

        $clockInDisplay = $lastIn ? Carbon::parse($lastIn->time)->format('H:i') : null;
        $clockOutDisplay = $lastOut ? Carbon::parse($lastOut->time)->format('H:i') : null;

        $worked = null;
        $isWorking = false;

        if ($lastIn && $lastOut) {
            $inTime = Carbon::parse($today . ' ' . $lastIn->time);
            $outTime = Carbon::parse($today . ' ' . $lastOut->time);
            $minutes = $inTime->diffInMinutes($outTime);
            $worked = $this->formatDuration($minutes);
        } elseif ($lastIn && !$lastOut) {
            $inTime = Carbon::parse($today . ' ' . $lastIn->time);
            $minutes = $inTime->diffInMinutes($now);
            $worked = sprintf('%dh %02dm', intdiv($minutes, 60), $minutes % 60);
            $isWorking = true;
        }

        return response()->json([
            'message' => 'Success',
            'data' => [
                'date'           => $today,
                'date_formatted' => Carbon::parse($today)->format('D, M j Y'),
                'clock_in'       => $clockInDisplay,
                'clock_out'      => $clockOutDisplay,
                'worked'         => $worked,
                'is_working'     => $isWorking,
            ],
        ]);
    }

    private function calculateWorkDuration($records, $assumeCutoff = false)
    {
        if ($records->isEmpty()) {
            return [
                'clock_in' => null,
                'clock_out' => null,
                'worked' => null,
                'is_working' => false,
            ];
        }

        $clockInDisplay = null;
        $clockOutDisplay = null;
        $totalMinutes = 0;
        $currentIn = null;

        foreach ($records as $record) {
            // ✅ FIX: Parse dengan format yang konsisten dan timezone
            $dateTime = Carbon::parse("{$record->date} {$record->time}");

            if ($record->status == 1) {
                $currentIn = $dateTime;

                if (!$clockInDisplay) {
                    $clockInDisplay = $dateTime->format('H:i');
                }
            } elseif ($record->status == 0 && $currentIn) {
                // ✅ CRITICAL FIX: Gunakan gt() bukan gte() 
                // Clock out harus SETELAH clock in, bukan sama dengan
                if ($dateTime->gt($currentIn)) {
                    $minutes = $currentIn->diffInMinutes($dateTime);
                    $totalMinutes += $minutes;
                    $clockOutDisplay = $dateTime->format('H:i');
                    $currentIn = null;
                }
            }
        }

        $isWorking = $currentIn !== null;

        // ✅ FIX: Auto clock-out untuk hari sebelumnya
        if ($isWorking && $assumeCutoff) {
            $cutoffTime = Carbon::parse("{$records->last()->date} 23:10:00");
            if ($cutoffTime->gt($currentIn)) {
                $minutes = $currentIn->diffInMinutes($cutoffTime);
                $totalMinutes += $minutes;
                $clockOutDisplay = $cutoffTime->format('H:i');
                $isWorking = false;
            }
        }

        $worked = $totalMinutes > 0 ? $this->formatDuration($totalMinutes) : null;

        return [
            'clock_in' => $clockInDisplay,
            'clock_out' => $isWorking ? null : $clockOutDisplay,
            'worked' => $isWorking ? null : $worked,
            'is_working' => $isWorking,
        ];
    }

    public function getWeeklyAttendance()
    {
        $user = Auth::user();
        $monday = Carbon::now()->startOfWeek(Carbon::MONDAY);
        $sunday = $monday->copy()->endOfWeek(Carbon::SUNDAY);
        $today = now()->toDateString();

        $records = Attendance::where('email', $user->email)
            ->whereBetween('date', [$monday->toDateString(), $sunday->toDateString()])
            ->orderBy('date')
            ->orderBy('time')
            ->get();

        $weeklyData = [];

        for ($i = 0; $i < 7; $i++) {
            $date = $monday->copy()->addDays($i)->toDateString();
            $dayName = $monday->copy()->addDays($i)->format('l, M j');

            // ✅ FIX: Filter records untuk hari ini
            $recordsForDay = $records->filter(fn($r) => $r->date === $date)->values();
            
            // ✅ FIX: assumeCutoff hanya untuk hari sebelum hari ini
            $assumeCutoff = ($date < $today);

            $result = $this->calculateWorkDuration($recordsForDay, $assumeCutoff);

            $weeklyData[] = [
                'date_raw'  => $date,
                'date'      => $dayName,
                'clock_in'  => $result['clock_in'],
                'clock_out' => $result['clock_out'],
                'worked'    => $result['worked'],
            ];
        }

        return response()->json([
            'message' => 'Success',
            'data' => $weeklyData,
        ]);
    }
}