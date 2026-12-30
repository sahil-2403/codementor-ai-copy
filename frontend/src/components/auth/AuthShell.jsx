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
        <div className="flex items-center gap-3">
          <div className="auth-icon shrink-0" aria-hidden="true">
            {Icon && <Icon size={19} />}
          </div>
          <p className="ui-eyebrow">{eyebrow}</p>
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
