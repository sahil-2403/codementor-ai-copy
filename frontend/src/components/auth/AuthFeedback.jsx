export default function AuthFeedback({ message, tone = 'info' }) {
  if (!message) return null;

  const colorClass = {
    success: 'text-success',
    error: 'text-error',
    warning: 'text-warning',
    info: 'text-primary-strong'
  }[tone] || 'text-primary-strong';

  return (
    <div
      className={`my-3 text-sm font-medium leading-6 ${colorClass}`}
      role={tone === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      {message}
    </div>
  );
}
