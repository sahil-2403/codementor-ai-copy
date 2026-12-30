import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  BookOpen,
  BarChart3,
  Code2,
  GraduationCap,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import Button from '../../components/common/Button.jsx';
import Input from '../../components/common/Input.jsx';
import AuthFeedback from '../../components/auth/AuthFeedback.jsx';
import GoogleAuthButton from '../../components/auth/GoogleAuthButton.jsx';
import PasswordInput from '../../components/form/PasswordInput.jsx';
import PasswordStrengthMeter from '../../components/form/PasswordStrengthMeter.jsx';
import { useAuth } from '../../hooks/useAuth.js';
import { registerFormSchema } from '../../validations/auth.schema.js';

const highlights = [
  { icon: GraduationCap, label: 'Personalized learning paths' },
  { icon: BarChart3, label: 'Track your progress' },
  { icon: Sparkles, label: 'AI-powered guidance' },
];

export default function RegisterPage() {
  const { register: createAccount, googleRegister } = useAuth();
  const navigate = useNavigate();
  const [googleLoading, setGoogleLoading] = useState(false);
  const { register, handleSubmit, watch, clearErrors, formState: { errors, isSubmitting }, setError } = useForm({
    resolver: zodResolver(registerFormSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' }
  });
  const password = watch('password') || '';

  const submit = async (values) => {
    clearErrors('root');
    try {
      const result = await createAccount(values);
      navigate('/verify-email', {
        state: {
          registration: {
            email: values.email,
            emailSent: Boolean(result?.emailSent),
            deliveryMode: result?.deliveryMode || 'unknown'
          }
        }
      });
    } catch (err) {
      setError('root', { message: err.message });
    }
  };

  const handleGoogleCredential = async (credential) => {
    try {
      setGoogleLoading(true);
      clearErrors('root');
      await googleRegister(credential);
      navigate('/onboarding/catalog', { replace: true });
    } catch (err) {
      setError('root', { message: err.message || 'Could not create your account with Google.' });
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <main className="register-page min-h-screen px-4 py-5 sm:px-6 sm:py-8">
      <div className="register-layout mx-auto grid w-full max-w-6xl overflow-hidden rounded-2xl border border-border bg-surface shadow-panel lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="register-promo relative flex flex-col overflow-hidden px-7 py-8 text-white sm:px-10 sm:py-10">
          <div className="register-orb register-orb-one" aria-hidden="true" />
          <div className="register-orb register-orb-two" aria-hidden="true" />

          <Link to="/" className="relative z-10 inline-flex w-fit items-center gap-3 text-lg font-semibold text-white no-underline">
            <Code2 size={34} strokeWidth={2.5} className="text-sky-300" aria-hidden="true" />
            <span>CodeMentor <span className="text-sky-300">AI</span></span>
          </Link>

          <div className="relative z-10 mt-10 max-w-lg sm:mt-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-300">Your developer journey starts here</p>
            <h1 className="mt-4 !text-3xl !font-semibold !leading-tight !tracking-tight text-white sm:!text-4xl">
              Build skills.
              <br />
              Track progress.
              <br />
              <span className="text-sky-300">Become job-ready.</span>
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-6 text-blue-100 sm:text-base">
              Your AI-powered coding mentor for a brighter developer career.
            </p>
          </div>

          <ul className="relative z-10 mt-9 space-y-4 sm:mt-12">
            {highlights.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm font-medium text-blue-50">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-white/10 text-sky-300 ring-1 ring-white/10">
                  <Icon size={19} aria-hidden="true" />
                </span>
                {label}
              </li>
            ))}
          </ul>

          <div className="register-illustration relative z-10 mt-auto hidden min-h-48 items-end justify-center pt-12 sm:flex" aria-hidden="true">
            <div className="register-laptop">
              <div className="register-laptop-screen">
                <Code2 size={76} strokeWidth={1.6} />
              </div>
              <div className="register-laptop-base" />
            </div>
            <div className="register-book">
              <BookOpen size={26} />
            </div>
          </div>
        </aside>

        <section className="flex items-center justify-center px-5 py-8 sm:px-10 sm:py-10 lg:px-14">
          <div className="register-form-content w-full max-w-xl">
            <header className="mb-7 flex items-center gap-4">
              <div className="grid h-14 w-14 flex-none place-items-center rounded-full bg-primary-soft text-primary-strong">
                <UserPlus size={26} aria-hidden="true" />
              </div>
              <div>
                <h2 className="!text-2xl !font-semibold !leading-tight text-foreground">Create your account</h2>
                <p className="mt-1 text-sm text-muted-foreground">Start your learning journey with CodeMentor AI.</p>
              </div>
            </header>

            <div className="mb-3 min-h-5" aria-live="polite">
              <AuthFeedback message={errors.root?.message} tone="error" />
            </div>

            <form onSubmit={handleSubmit(submit)} className="register-form space-y-3.5">
              <div className="register-fields-grid">
                <Input label="Full name" autoComplete="name" {...register('name')} error={errors.name?.message} placeholder="Enter your full name" />
                <Input label="Email address" type="email" autoComplete="email" {...register('email')} error={errors.email?.message} placeholder="Enter your email address" />
                <PasswordInput compact label="Password" registration={register('password')} error={errors.password?.message} placeholder="Create a strong password" autoComplete="new-password" />
                <PasswordInput compact label="Confirm password" registration={register('confirmPassword')} error={errors.confirmPassword?.message} placeholder="Enter your password again" autoComplete="new-password" />
              </div>
              <PasswordStrengthMeter value={password} compact />
              <Button type="submit" className="w-full !py-3" isLoading={isSubmitting} loadingLabel="Creating account..." disabled={googleLoading}>
                Create account
              </Button>
            </form>

            <div className="my-5 flex items-center gap-3" aria-hidden="true">
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs font-medium text-muted-foreground">or sign up with</span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <GoogleAuthButton
              text="signup_with"
              onCredential={handleGoogleCredential}
              disabled={isSubmitting || googleLoading}
            />
            {googleLoading && <p className="mt-2 text-center text-xs font-medium text-muted-foreground">Creating your account with Google...</p>}

            <p className="mt-7 text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link className="auth-link" to="/login">Log in</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
