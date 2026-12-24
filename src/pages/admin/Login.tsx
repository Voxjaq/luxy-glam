import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormError } from '@/components/admin/fields';
import { Button } from '@/components/shared/Button';
import { Input } from '@/components/shared/Input';
import { ROUTES } from '@/constants/routes';
import { usePageTitle } from '@/hooks/usePageTitle';
import { isAdmin, supabase } from '@/lib/supabase';

export default function AdminLogin() {
  usePageTitle('Admin login');
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const signIn = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!supabase) return;
    const form = new FormData(e.currentTarget);
    setBusy(true);
    setError(null);
    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: String(form.get('email')).trim(),
        password: String(form.get('password')),
      });
      if (authError) {
        setError(
          authError.code === 'invalid_credentials'
            ? 'That email or password is not right.'
            : 'We couldn’t sign you in. Please try again in a moment.'
        );
      } else if (await isAdmin(data.user.id)) {
        navigate(ROUTES.ADMIN.DASHBOARD, { replace: true });
      } else {
        await supabase.auth.signOut({ scope: 'local' });
        setError('This account does not have admin access.');
      }
    } catch {
      setError('We couldn’t sign you in. Please check your connection.');
    }
    setBusy(false);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory text-espresso">
      <div className="w-full max-w-md px-4">
        <h1 className="font-heading text-h2">Admin login</h1>
        {supabase ? (
          <form onSubmit={signIn} className="mt-8 space-y-5">
            <Input id="email" name="email" label="Email" type="email" autoComplete="username" required />
            <Input id="password" name="password" label="Password" type="password" autoComplete="current-password" required />
            <FormError message={error} />
            <Button type="submit" disabled={busy} className="w-full">
              {busy ? 'Signing in…' : 'Sign in'}
            </Button>
          </form>
        ) : (
          <p className="mt-4 text-body text-espresso/75">
            Supabase is not connected yet. Follow the setup steps in the README.
          </p>
        )}
      </div>
    </main>
  );
}
