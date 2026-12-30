const checks = [
  ['8+ characters', '8+ chars', (value) => value.length >= 8],
  ['Uppercase', 'Upper', (value) => /[A-Z]/.test(value)],
  ['Lowercase', 'Lower', (value) => /[a-z]/.test(value)],
  ['Number', 'Number', (value) => /[0-9]/.test(value)],
  ['Special character', 'Symbol', (value) => /[^A-Za-z0-9]/.test(value)]
];

const strength = {
  weak: { label: 'Weak', barClass: 'bg-error', textClass: 'text-error' },
  medium: { label: 'Medium', barClass: 'bg-warning', textClass: 'text-warning' },
  strong: { label: 'Strong', barClass: 'bg-success', textClass: 'text-success' }
};

export default function PasswordStrengthMeter({ value = '', compact = false }) {
  const score = checks.filter(([, , test]) => test(value)).length;
  const level = score <= 2 ? 'weak' : score <= 4 ? 'medium' : 'strong';
  const current = strength[level];
  const percentage = (score / checks.length) * 100;

  return <div className={compact ? 'space-y-1.5' : 'space-y-2'} aria-live="polite">
    <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
      <span>Password strength</span>
      <span className={current.textClass}>{current.label}</span>
    </div>
    <div
      className={`${compact ? 'h-1.5' : 'h-2'} overflow-hidden rounded-full bg-surface-secondary`}
      role="progressbar"
      aria-label="Password strength"
      aria-valuemin="0"
      aria-valuemax={checks.length}
      aria-valuenow={score}
      aria-valuetext={`${current.label}: ${score} of ${checks.length} requirements met`}
    >
      <div className={`${current.barClass} h-full rounded-full transition-all`} style={{ width: `${percentage}%` }} />
    </div>
    <div className={compact ? 'flex flex-nowrap items-center gap-1' : 'flex flex-wrap gap-2'}>
      {checks.map(([label, compactLabel, test]) => {
        const passed = test(value);
        return <span key={label} className={`rounded-full text-center font-semibold ${compact ? 'min-w-0 flex-1 whitespace-nowrap px-1 py-0.5 text-[9px] leading-4 sm:px-1.5 sm:text-[10px]' : 'px-2.5 py-1 text-xs'} ${passed ? 'bg-success-soft text-success' : 'bg-surface-secondary text-muted-foreground'}`}>
          {compact ? compactLabel : label}
        </span>;
      })}
    </div>
  </div>;
}
