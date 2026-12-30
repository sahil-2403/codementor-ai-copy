import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { BarChart3, Code2, GraduationCap, LogIn, Sparkles } from 'lucide-react';
import Button from '../../components/common/Button.jsx';
import Input from '../../components/common/Input.jsx';
import AuthFeedback from '../../components/auth/AuthFeedback.jsx';
import GoogleAuthButton from '../../components/auth/GoogleAuthButton.jsx';
import PasswordInput from '../../components/form/PasswordInput.jsx';
import { onboardingApi } from '../../api/onboardingApi.js';
import { useAuth } from '../../hooks/useAuth.js';
import { loginFormSchema } from '../../validations/auth.schema.js';

const highlights = [
  { icon: GraduationCap, label: 'Pick up where you left off' },
  { icon: BarChart3, label: 'Keep track of your progress' },
  { icon: Sparkles, label: 'Get guidance from your AI mentor' },
];

export default function LoginPage() {
  const { login, googleLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const verified = params.get('verified') === 'true';
  const reset = params.get('reset') === 'true';
  const logoutMessage = location.state?.message || '';
  const [googleLoading, setGoogleLoading] = useState(false);
  const {
    register,
    handleSubmit,
    clearErrors,
    formState: { errors, isSubmitting },
    setError,
  } = useForm({
    resolver: zodResolver(loginFormSchema),
    defaultValues: { email: '', password: '' },
  });

  const continueAfterLogin = async (user) => {
    if (user.role === 'admin') return navigate('/');
    const status = await onboardingApi.status();
    navigate(
      status?.nextPath ||
        (status?.hasActiveCourse ? '/dashboard' : '/onboarding/catalog'),
    );
  };

  const submit = async (values) => {
    clearErrors('root');
    try {
      const user = await login(values);
      await continueAfterLogin(user);
    } catch (err) {
      setError('root', { message: err.message });
    }
  };

  const handleGoogleCredential = async (credential) => {
    try {
      setGoogleLoading(true);
      clearErrors('root');
      const user = await googleLogin(credential);
      await continueAfterLogin(user);
    } catch (err) {
      setError('root', {
        message: err.message || 'Could not sign in with Google.',
      });
    } finally {
      setGoogleLoading(false);
    }
  };

  const feedbackMessage =
    errors.root?.message ||
    logoutMessage ||
    (verified
      ? 'Email verified. You can now log in.'
      : reset
        ? 'Password reset successfully. Log in with your new password.'
        : '');

  return (
    <main className="register-page login-page">
      <div className="register-layout login-layout mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border border-border bg-surface shadow-panel lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="register-promo login-promo-panel relative flex flex-col overflow-hidden px-7 py-8 text-white sm:px-10 sm:py-10">
          <div className="register-orb register-orb-one" aria-hidden="true" />
          <div className="register-orb register-orb-two" aria-hidden="true" />

          <Link to="/" className="relative z-10 inline-flex w-fit items-center gap-3 text-lg font-semibold text-white no-underline">
            <Code2 size={34} strokeWidth={2.5} className="text-sky-300" aria-hidden="true" />
            <span>CodeMentor <span className="text-sky-300">AI</span></span>
          </Link>

          <div className="relative z-10 mt-10 max-w-lg sm:mt-14">
            <h1 className="mt-4 !text-3xl !font-semibold !leading-tight !tracking-tight text-white sm:!text-4xl">
              Welcome back.
              <br />
              Keep learning.
              <br />
              <span className="text-sky-300">Keep growing.</span>
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-6 text-blue-100 sm:text-base">
              Your AI-powered coding mentor is ready when you are.
            </p>
          </div>

          <ul className="relative z-10 mt-15 space-y-4 sm:mt-15">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm font-medium text-blue-50">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-white/10 text-sky-300 ring-1 ring-white/10">
                  <Icon size={19} aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>

          <div className="opacity-50 register-illustration relative z-10 mt-auto hidden min-h-48 items-end justify-center pt-12 sm:flex" aria-hidden="true">
            <div className="register-laptop">
              <div className="register-laptop-screen">
                <Code2 size={76} strokeWidth={1.6} />
              </div>
              <div className="register-laptop-base" />
            </div>
          </div>
        </aside>

        <section className="flex items-center justify-center px-5 py-2 sm:px-8 sm:py-2 lg:px-10">
          <div className="register-form-content login-form-content w-full max-w-md">
            <header className="mb-4 flex items-center gap-3">
              <div className="grid h-10 w-10 flex-none place-items-center rounded-full bg-primary-soft text-primary-strong">
                <LogIn size={18} aria-hidden="true" />
              </div>
              <h2 className="!text-lg !font-semibold !leading-tight text-foreground">Welcome back</h2>
            </header>

            <div className="mb-3 min-h-5" aria-live="polite">
              <AuthFeedback
                message={feedbackMessage}
                tone={errors.root?.message ? 'error' : 'success'}
              />
            </div>

            <form onSubmit={handleSubmit(submit)} className="register-form my-2 w-full" autoComplete="off">
              <div className="register-fields-grid">
                <Input
                  label="Email address"
                  type="email"
                  autoComplete="off"
                  {...register('email')}
                  error={errors.email?.message}
                  placeholder="Enter your email address"
                />
                <PasswordInput
                  compact
                  label="Password"
                  registration={register('password')}
                  error={errors.password?.message}
                  placeholder="Enter your password"
                  autoComplete="new-password"
                />
              </div>

              <div className="flex justify-end text-xs">
                <Link className="auth-link" to="/forgot-password">Forgot password?</Link>
              </div>

              <Button
                type="submit"
                className="w-full !py-3"
                isLoading={isSubmitting}
                loadingLabel="Logging in..."
                disabled={googleLoading}
              >
                Log in
              </Button>
            </form>

            <div className="!my-5 flex items-center gap-3" aria-hidden="true">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs font-medium text-muted-foreground">or log in with</span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <GoogleAuthButton
              text="signin_with"
              onCredential={handleGoogleCredential}
              disabled={isSubmitting || googleLoading}
            />
            {googleLoading && (
              <p className="mt-2 text-center text-xs font-medium text-muted-foreground">
                Signing in with Google...
              </p>
            )}

            <p className="!mt-7 text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{' '}
              <Link className="auth-link" to="/register">Create one</Link>
            </p>
            <p className="mt-2 text-center text-xs text-muted-foreground">
              Need to verify your email?{' '}
              <Link className="auth-link" to="/verify-email">Resend verification</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
