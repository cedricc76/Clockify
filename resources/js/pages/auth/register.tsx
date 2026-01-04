import { Head, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

type Division = { id: number; name: string };
type RegisterProps = { divisions?: Division[] };

type RegisterForm = {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  division_id: number | '';
};

export default function Register({ divisions = [] }: RegisterProps) {
  const { data, setData, post, processing, errors, reset } = useForm<RegisterForm>({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
    division_id: '',
  });

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    post('/register', { onFinish: () => reset('password', 'password_confirmation') });
  };

  return (
    <>
      <Head title="Register" />
      <div className="min-h-screen w-full bg-[radial-gradient(1200px_600px_at_20%_-10%,#6d00ff22,transparent),radial-gradient(1000px_600px_at_90%_10%,#ff00ff22,transparent),linear-gradient(180deg,#1a0922_0%,#0e0717_100%)] text-white">
        <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6">
          <div className="relative grid w/full gap-10 rounded-2xl bg-white/5 p-8 shadow-2xl backdrop-blur-xl md:grid-cols-2 md:p-12">
            {/* kiri */}
            <div className="relative space-y-6">
              <img src="/Winnicode-Logo.png" alt="Winnicode" className="h-12 w-auto select-none" draggable={false} />
              <h1 className="text-5xl font-extrabold tracking-tight">Welcome!</h1>
              <div className="h-0.5 w-16 rounded bg-white/60" />
              <p className="max-w-sm text-sm leading-relaxed text-white/70">
                Welcome to PT. Winnicode Garuda Teknologi, where dreams become reality.
                Join us as we make a positive impact on the world.
              </p>

              <div className="pointer-events-none absolute inset-0">
                <div className="absolute -left-10 top-10 h-40 w-40 rotate-12 rounded-lg bg-white/5" />
                <div className="absolute right-10 top-20 h-24 w-24 -rotate-6 rounded-lg bg-white/5" />
              </div>
            </div>

            {/* kanan: form */}
            <div className="relative">
              <div className="rounded-xl bg-white/8 p-6 shadow-lg ring-1 ring-white/10 backdrop-blur-md md:p-8">
                <h2 className="mb-6 text-xl font-semibold">Register</h2>
                <form onSubmit={submit} className="space-y-4">
                  {/* name */}
                  <div className="space-y-1">
                    <label htmlFor="name" className="text-sm text-white/80">Username</label>
                    <input
                      id="name"
                      value={data.name}
                      onChange={(e) => setData('name', e.target.value)}
                      required
                      placeholder="Your name"
                      className="block w-full rounded-md border-0 bg-white/10 px-3 py-2 text-sm text-white placeholder-white/40 outline-none ring-1 ring-white/15 focus:ring-2 focus:ring-fuchsia-400"
                    />
                    {errors.name && <p className="text-xs text-red-300">{errors.name}</p>}
                  </div>

                  {/* email */}
                  <div className="space-y-1">
                    <label htmlFor="email" className="text-sm text-white/80">Email</label>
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
                    <label htmlFor="password" className="text-sm text-white/80">Password</label>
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

                  {/* confirm */}
                  <div className="space-y-1">
                    <label htmlFor="password_confirmation" className="text-sm text-white/80">Repeat Password</label>
                    <input
                      id="password_confirmation"
                      type="password"
                      value={data.password_confirmation}
                      onChange={(e) => setData('password_confirmation', e.target.value)}
                      required
                      placeholder="••••••••"
                      className="block w-full rounded-md border-0 bg-white/10 px-3 py-2 text-sm text-white placeholder-white/40 outline-none ring-1 ring-white/15 focus:ring-2 focus:ring-fuchsia-400"
                    />
                    {errors.password_confirmation && <p className="text-xs text-red-300">{errors.password_confirmation}</p>}
                  </div>

                  {/* division */}
                  <div className="space-y-1">
                    <label htmlFor="division_id" className="text-sm text-white/80">Division</label>
                    <select
                      id="division_id"
                      value={data.division_id === '' ? '' : String(data.division_id)}
                      onChange={(e) => setData('division_id', e.target.value === '' ? '' : Number(e.target.value))}
                      required
                      className="block w-full appearance-none rounded-md border-0 bg-white/10 px-3 py-2 text-sm text-white outline-none ring-1 ring-white/15 focus:ring-2 focus:ring-fuchsia-400"
                    >
                      <option value="" className="bg-[#190a23]">Select a division</option>
                      {divisions.map((d) => (
                        <option key={d.id} value={d.id} className="bg-[#190a23]">
                          {d.name}
                        </option>
                      ))}
                    </select>
                    {errors.division_id && <p className="text-xs text-red-300">{errors.division_id as unknown as string}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={processing}
                    className="mt-2 inline-flex w-full items-center justify-center rounded-md bg-gradient-to-r from-fuchsia-500 to-indigo-500 px-5 py-2 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 disabled:opacity-60"
                  >
                    Register
                  </button>

                  <p className="text-center text-xs text-white/70">
                    Already have an account?{' '}
                    <a href="/login" className="text-fuchsia-300 underline-offset-4 hover:underline">Login</a>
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
