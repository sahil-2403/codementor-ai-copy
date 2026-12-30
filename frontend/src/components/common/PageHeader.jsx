import { cn } from '../../utils/cn.js';

export default function PageHeader({
  eyebrow,
  eyebrowIcon: EyebrowIcon = null,
  title,
  description,
  actions = null,
  variant = 'default',
  className = '',
  ...props
}) {
  const compact = variant === 'compact';

  return (
    <header
      className={cn(
        compact
          ? 'flex flex-col gap-3 border-b border-border/70 pb-4 sm:flex-row sm:items-end sm:justify-between'
          : 'ui-page-header',
        className,
      )}
      {...props}
    >
      <div className="min-w-0">
        <h1
          className={cn(
            'text-xl font-medium leading-7 tracking-tight text-foreground',
          )}
        >
          {title}
        </h1>
          >
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-3">{actions}</div>}
    </header>
  );
}
