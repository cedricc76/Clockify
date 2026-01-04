import React, { useEffect, useState } from 'react';
import axios from 'axios';
import dayjs from 'dayjs';

interface WeeklyRecord {
  date: string;        // display (e.g. "Thursday, Oct 23")
  date_raw?: string;   // YYYY-MM-DD for matching
  clock_in: string | null;
  clock_out: string | null;
  worked: string | null;
}

export default function WeeklyAttendance({ refreshKey }: { refreshKey: number }) {
  const [weekly, setWeekly] = useState<WeeklyRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios.get('/attendance/weekly')
      .then((res) => {
        console.log('✅ Weekly attendance data:', res.data?.data);
        setWeekly(res.data?.data ?? []);
      })
      .catch((err) => console.error('❌ Error fetching weekly attendance:', err))
      .finally(() => setLoading(false));
  }, [refreshKey]);

  const todayRaw = dayjs().format('YYYY-MM-DD');

  return (
    <div className="rounded-xl border p-4 bg-white dark:bg-neutral-900">
      {loading ? (
        <p className="text-sm text-gray-500">Loading weekly attendance...</p>
      ) : (
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b text-gray-600 dark:text-gray-400">
              <th className="py-2 text-left">Date</th>
              <th className="py-2 text-center">In</th>
              <th className="py-2 text-center">Out</th>
              <th className="py-2 text-center">Worked</th>
            </tr>
          </thead>
          <tbody>
            {weekly.map((day, idx) => {
              const isToday = day.date_raw === todayRaw;
              const hasClockIn = !!day.clock_in;
              const hasClockOut = !!day.clock_out;

              return (
                <tr
                  key={idx}
                  className={isToday
                    ? 'bg-indigo-50 font-semibold dark:bg-indigo-900/30'
                    : idx % 2 === 0
                    ? 'bg-gray-50 dark:bg-neutral-800/50'
                    : 'bg-transparent'}
                >
                  <td className="py-2 px-2">{day.date}</td>
                  <td className="py-2 text-center">{day.clock_in ?? '-'}</td>
                  <td className="py-2 text-center">{day.clock_out ?? '-'}</td>
                  <td className="py-2 text-center text-indigo-600">
                    {day.worked
                      ?? (isToday && hasClockIn && !hasClockOut
                        ? 'In progress…'
                        : '-')}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
