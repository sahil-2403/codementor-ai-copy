import { cn } from '../../utils/cn.js';

export default function PageHeader({
  title,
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
        <h1 className="text-xl font-medium leading-7 tracking-tight text-foreground">
          {title}
        </h1>
      </div>
      {actions && <div className="flex min-w-0 w-full flex-wrap gap-2 sm:w-auto sm:justify-end">{actions}</div>}
    </header>
  );
}
