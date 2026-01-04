import { Head, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

type LoginForm = { email: string; password: string; remember: boolean };

export default function Login() {
  const { data, setData, post, processing, errors, reset } = useForm<LoginForm>({
    email: '',
    password: '',
    remember: false,
  });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    post('/login', { onFinish: () => reset('password') });
  };

  return (
    <>
      <Head title="Login" />
      <div className="min-h-screen w-full bg-[radial-gradient(1200px_600px_at_20%_-10%,#6d00ff22,transparent),radial-gradient(1000px_600px_at_90%_10%,#ff00ff22,transparent),linear-gradient(180deg,#1a0922_0%,#0e0717_100%)] text-white">
        <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6">
          <div className="relative grid w/full gap-10 rounded-2xl bg-white/5 p-8 shadow-2xl backdrop-blur-xl md:grid-cols-2 md:p-12">
            {/* kiri */}
            <div className="relative space-y-6">
              <img src="/Winnicode-Logo.png" alt="Winnicode" className="h-12 w-auto select-none" draggable={false} />
              <h1 className="text-5xl font-extrabold tracking-tight">Welcome!</h1>
              <div className="h-0.5 w-16 rounded bg-white/60" />
              <p className="max-w-sm text-sm leading-relaxed text-white/70">
                Welcome to PT. Winnicode Garuda Teknologi, where dreams become a reality.
              </p>
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute -left-10 top-10 h-40 w-40 rotate-12 rounded-lg bg-white/5" />
                <div className="absolute right-10 top-20 h-24 w-24 -rotate-6 rounded-lg bg-white/5" />
              </div>
            </div>

            {/* kanan: form */}
            <div className="relative">
              <div className="rounded-xl bg-white/8 p-6 shadow-lg ring-1 ring-white/10 backdrop-blur-md md:p-8">
                <h2 className="mb-6 text-xl font-semibold">Login</h2>

                <form onSubmit={submit} className="space-y-4">
                  {/* email */}
                  <div className="space-y-1">
                    <label htmlFor="email" className="text-sm text-white/80">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      value={data.email}
                      onChange={(e) => setData('email', e.target.value)}
                      required
                      placeholder="you@example.com"
                      className="block w-full rounded-md border-0 bg-white/10 px-3 py-2 text-sm text-white placeholder-white/40 outline-none ring-1 ring-white/15 focus:ring-2 focus:ring-fuchsia-400"
                    />
                    {errors.email && <p className="text-xs text-red-300">{errors.email}</p>}
                  </div>

                  {/* password */}
                  <div className="space-y-1">
                    <div className="flex items-center">
                      <label htmlFor="password" className="text-sm text-white/80">Password</label>
                      <a href="/forgot-password" className="ml-auto text-xs text-fuchsia-300 underline-offset-4 hover:underline">
                        Forgot password?
                      </a>
                    </div>
                    <input
                      id="password"
                      type="password"
                      value={data.password}
                      onChange={(e) => setData('password', e.target.value)}
                      required
                      placeholder="••••••••"
                      className="block w-full rounded-md border-0 bg-white/10 px-3 py-2 text-sm text-white placeholder-white/40 outline-none ring-1 ring-white/15 focus:ring-2 focus:ring-fuchsia-400"
                    />
                    {errors.password && <p className="text-xs text-red-300">{errors.password}</p>}
                  </div>

                  {/* remember */}
                  <label className="flex items-center gap-2 text-xs text-white/80">
                    <input
                      type="checkbox"
                      checked={data.remember}
                      onChange={(e) => setData('remember', e.target.checked)}
                      className="h-4 w-4 rounded border-none bg-white/10 text-fuchsia-500 ring-1 ring-white/20 focus:ring-fuchsia-400"
                    />
                    Remember me
                  </label>

                  <button
                    type="submit"
                    disabled={processing}
                    className="mt-2 inline-flex w-full items-center justify-center rounded-md bg-gradient-to-r from-fuchsia-500 to-indigo-500 px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 disabled:opacity-60"
                  >
                    Login
                  </button>

                  <p className="text-center text-xs text-white/70">
                    Don’t have an account?{' '}
                    <a href="/register" className="text-fuchsia-300 underline-offset-4 hover:underline">Register</a>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
