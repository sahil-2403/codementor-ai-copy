import { cn } from '../../utils/cn.js';

export default function PageShell({ children, className = '', ...props }) {
  return <div className={cn('min-w-0 w-full space-y-5', className)} {...props}>{children}</div>;
}
