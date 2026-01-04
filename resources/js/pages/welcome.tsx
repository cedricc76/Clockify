import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';

export default function Welcome() {
  const { auth } = usePage<SharedData>().props;

  return (
    <>
      <Head title="Welcome">
        <link rel="preconnect" href="https://fonts.bunny.net" />
        {/* Montserrat biar judul tebal seperti di mockup */}
        <link href="https://fonts.bunny.net/css?family=montserrat:700,800|instrument-sans:400,500,600" rel="stylesheet" />
      </Head>

      <div className="min-h-screen w-full bg-[radial-gradient(1200px_600px_at_15%_-10%,#6d00ff26,transparent),radial-gradient(1000px_600px_at_90%_10%,#ff00ff26,transparent),linear-gradient(180deg,#20072c_0%,#0d0616_100%)] text-white">
        <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6">
          {/* Canvas / glass card */}
          <div className="relative w-full overflow-hidden rounded-2xl bg-white/5 p-8 shadow-2xl backdrop-blur-xl md:p-12">
            {/* Dekor kotak-kotak transparan */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute -left-10 top-10 h-44 w-44 rotate-12 rounded-lg bg-white/6" />
              <div className="absolute right-12 top-12 h-28 w-28 -rotate-6 rounded-lg bg-white/6" />
              <div className="absolute bottom-12 left-24 h-32 w-32 rotate-6 rounded-lg bg-white/6" />
            </div>

            <div className="relative grid items-center gap-12 md:grid-cols-2">
              {/* Kolom kiri: logo + teks + dua tombol tipis */}
              <div className="space-y-7">
                <img src="/Winnicode-Logo.png" alt="Winnicode" className="h-12 w-auto select-none" draggable={false} />
                <h1
                  className="text-5xl font-extrabold tracking-tight"
                  style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
                >
                  Welcome!
                </h1>
                <div className="h-[3px] w-16 rounded bg-white/80" />
                <p className="max-w-sm text-[11px] leading-5 text-white/70">
                  Welcome to PT. Winnicode Garuda Teknologi, where dreams become reality.
                  Join us as we make a positive impact on the world.
                </p>

                <div className="mt-4 flex w-72 flex-col gap-3">
                  {auth.user ? (
                    <Link
                      href="/dashboard"
                      className="inline-flex h-8 items-center justify-center rounded-md bg-gradient-to-r from-fuchsia-500 to-indigo-500 text-[12px] font-semibold text-white shadow-lg transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                    >
                      Dashboard
                    </Link>
                  ) : (
                    <>
                      <Link
                        href="/register"
                        className="inline-flex h-8 items-center justify-center rounded-md bg-gradient-to-r from-fuchsia-500 to-indigo-500 text-[12px] font-semibold text-white shadow-lg transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                      >
                        Register
                      </Link>
                      <Link
                        href="/login"
                        className="inline-flex h-8 items-center justify-center rounded-md bg-white/10 text-[12px] font-semibold text-white shadow-lg ring-1 ring-white/15 transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                      >
                        Login
                      </Link>
                    </>
                  )}
                </div>
              </div>

              {/* Kolom kanan: ruang visual (sesuai komposisi mockup) */}
              <div className="pointer-events-none hidden md:block">
                <div className="mx-auto h-64 w-72 rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-indigo-500/20 blur-2xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
