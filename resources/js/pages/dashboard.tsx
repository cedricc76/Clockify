// resources/js/pages/dashboard.tsx
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { useState, useEffect, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { LoaderCircle } from 'lucide-react';
import { MdPeople, MdDescription } from 'react-icons/md';
import axios from 'axios';

import RecentAttendance from '@/components/RecentAttendance';
import WeeklyAttendance from '@/components/WeeklyAttendance';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Dashboard', href: '/dashboard' }];

type DashboardProps = {
  statistics: { employees: number; documents: number };
  isClockedIn: boolean;
};

export default function Dashboard({ statistics, isClockedIn }: DashboardProps) {
  const [submitting, setSubmitting] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [clockedIn, setClockedIn] = useState(isClockedIn);

  const fetchClockStatus = useCallback(async () => {
    try {
      const res = await axios.get('/attendance/is-clocked-in');
      setClockedIn(res.data.isClockedIn);
    } catch (e) {
      console.error("Failed to fetch clock-in status", e);
    }
  }, []);

  const refreshData = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
    fetchClockStatus();
  }, [fetchClockStatus]);

  const handleToggle = async () => {
    try {
      setSubmitting(true);
      const res = await axios.post('/attendance/toggle');

      // Langsung update state berdasarkan response
      if (res.data?.isClockedIn !== undefined) {
        setClockedIn(res.data.isClockedIn);
      }

      // Segarkan data attendance agar kartu RecentAttendance ikut update
      setRefreshKey(prev => prev + 1);
    } catch (err) {
      console.error("Toggle error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  // Auto refresh setelah 2 detik (pastikan data backend sudah stabil)
  // setTimeout(() => setRefreshKey(prev => prev + 1), 2000);

  useEffect(() => {
    fetchClockStatus();
    const interval = setInterval(fetchClockStatus, 60000);
    return () => clearInterval(interval);
  }, [fetchClockStatus]);

  const label = clockedIn ? 'Clock-Out' : 'Clock-In';
  const helper = clockedIn
    ? 'You are currently clocked in. Click to clock out.'
    : 'You are currently clocked out. Click to clock in.';

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Dashboard" />

      <div className="flex flex-col gap-4 p-4">
        <div className="grid auto-rows-min gap-4 md:grid-cols-3">
          <StatCard label="Employees" value={statistics.employees} icon={<MdPeople size={72} />} />
          <StatCard label="Documents" value={statistics.documents} icon={<MdDescription size={60} />} />
          <RecentAttendance key={refreshKey} refreshKey={refreshKey} />
        </div>

        <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-xl font-semibold text-primary">Attendance</h2>
            <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
              clockedIn
                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
                : 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'
            }`}>
              {clockedIn ? 'IN' : 'OUT'}
            </span>
          </div>

          <p className="mb-4 text-sm text-muted-foreground">{helper}</p>

          <Button
            onClick={handleToggle}
            disabled={submitting}
            className={clockedIn ? 'bg-red-600 hover:bg-red-700' : undefined}
          >
            {submitting && <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />}
            {label}
          </Button>
        </div>

        <div className="rounded-xl border border-sidebar-border/70 p-6 dark:border-sidebar-border">
          <h2 className="text-xl font-semibold text-primary mb-4">Weekly Attendance</h2>
          <WeeklyAttendance key={refreshKey} refreshKey={refreshKey} />
        </div>
      </div>
    </AppLayout>
  );
}

function StatCard({ label, value, icon }: { label: string; value: number; icon?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between rounded-xl border p-6 h-28 bg-white dark:bg-neutral-900">
      {icon && <div className="text-7xl" style={{ color: "#7B0084" }}>{icon}</div>}
      <div className="flex flex-col items-center">
        <div className="text-2xl font-extrabold text-indigo-800 dark:text-indigo-300">{value}</div>
        <div className="text-base font-semibold text-indigo-600 dark:text-indigo-400">{label}</div>
      </div>
    </div>
  );
}
