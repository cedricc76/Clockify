import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface AttendanceData {
  date: string;
  date_formatted?: string;
  clock_in: string | null;
  clock_out: string | null;
  worked: string | null;
  is_working: boolean;
}

export default function RecentAttendance({ refreshKey }: { refreshKey: number }) {
  const [attendance, setAttendance] = useState<AttendanceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [liveWorked, setLiveWorked] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    axios.get('/attendance/recent')
      .then((res) => setAttendance(res.data.data ?? null))
      .catch(() => setAttendance(null))
      .finally(() => setLoading(false));
  }, [refreshKey]);

  // ✅ Hitung durasi real-time jika sedang clocked in
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (attendance?.is_working && attendance.clock_in) {
      const startTime = new Date(`${attendance.date}T${attendance.clock_in}:00`);
      const update = () => {
        const now = new Date();
        const diffMs = now.getTime() - startTime.getTime();
        const mins = Math.floor(diffMs / 60000);
        const hrs = Math.floor(mins / 60);
        const rem = mins % 60;
        setLiveWorked(`${hrs}h ${String(rem).padStart(2, '0')}m`);
      };
      update();
      interval = setInterval(update, 60000);
    } else {
      setLiveWorked(null);
    }
    return () => interval && clearInterval(interval);
  }, [attendance]);

  return (
    <div className="flex flex-col justify-between rounded-xl border p-4 h-40 bg-white dark:bg-neutral-900">
      <h3 className="text-base font-semibold text-black dark:text-white">Recent Session</h3>
      <div className="flex flex-col justify-center flex-1">
        {loading ? (
          <p className="text-sm text-gray-500">Loading attendance...</p>
        ) : !attendance ? (
          <p className="text-sm text-gray-500">No attendance history found.</p>
        ) : (
          <>
            {attendance.clock_in && (
              <p className="text-green-600 text-sm font-medium pt-2">
                You clocked in at {attendance.clock_in}
              </p>
            )}

            {attendance.is_working && (
              <p className="text-purple-700 text-sm font-medium pt-2">
                Working for {liveWorked ?? '0h 00m'}
              </p>
            )}

            {!attendance.is_working && attendance.clock_out && (
              <>
                <p className="text-red-600 text-sm font-medium pt-2">
                  You clocked out at {attendance.clock_out}
                </p>
                {attendance.worked && (
                  <p className="text-purple-700 text-sm font-medium pt-1">
                    Duration: {attendance.worked}
                  </p>
                )}
              </>
            )}
          </>
        )}
      </div>
      {attendance && (
        <div className="mt-auto text-right">
          <p className="text-xs text-gray-500">{attendance.date_formatted ?? attendance.date}</p>
        </div>
      )}
    </div>
  );
}
