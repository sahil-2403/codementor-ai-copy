import Card from "../common/Card.jsx";

export default function AuthShell({
  icon: Icon,
  eyebrow = "Secure account",
  title,
  description,
  children,
  footer = null,
}) {
  return (
    <section className="auth-shell" aria-labelledby="auth-title">
      <Card className="auth-card">
        <div className="flex min-h-10 items-center gap-3">
          {Icon && (
            <div className="auth-icon flex-none" aria-hidden="true">
              <Icon size={19} />
            </div>
          )}
          <p className="m-0 text-sm font-semibold leading-5 text-primary">
            {eyebrow}
          </p>
        </div>
        <h1
          id="auth-title"
          className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
        >
          {title}
        </h1>
        {description && (
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {description}
          </p>
        )}
        <div className="mt-4 flex flex-col">{children}</div>
        {footer && (
          <div className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">
            {footer}
          </div>
        )}
      </Card>
    </section>
  );
}
