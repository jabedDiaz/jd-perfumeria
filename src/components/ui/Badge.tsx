type BadgeVariant = "muted" | "destructive";

const variantClasses: Record<BadgeVariant, string> = {
  muted: "bg-muted/20 text-secondary",
  destructive: "bg-destructive/20 text-destructive",
};

export function Badge({
  children,
  variant = "muted",
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
}) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
}
