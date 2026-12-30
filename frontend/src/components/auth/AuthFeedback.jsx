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
      className={`my-2 flex items-center text-xs font-medium leading-5 ${colorClass}`}
      role={tone === 'error' ? 'alert' : 'status'}
      aria-live="polite"
    >
      {message}
    </div>
  );
}
