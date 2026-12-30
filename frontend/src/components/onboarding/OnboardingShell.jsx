import StepProgress from './StepProgress.jsx';
import { onboardingSteps } from '../../constants/onboardingSteps.js';

export default function OnboardingShell({ current, eyebrow, title, description, children, footer = null, footerClassName = 'border-t border-border pt-5' }) {
  return (
    <div className="mx-auto min-w-0 w-full max-w-6xl space-y-6 pb-6 sm:space-y-8">
      <StepProgress steps={onboardingSteps} current={current} />

      <header className="min-w-0 max-w-3xl">
        <h1 className="text-xl font-medium leading-7 tracking-tight text-foreground">{title}</h1>
      </header>

      <section className="min-w-0 space-y-6 sm:space-y-8" aria-label="Onboarding step">
        {children}
      </section>

      {footer ? (
        <footer className={footerClassName}>
          {footer}
        </footer>
      ) : null}
    </div>
  );
}
