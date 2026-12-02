// Смуга коротких посилань-лічильників («Drafts 3»): де людина зараз, і шлях до відповідного списку.
// Два вигляди: `chips` — фільтри в рядок (на /requests; активний — заливка accent і петрольна рамка, aria-current), `cards` —
// картки-показники на головній (підпис, велике число, стрілка). Колір — лише за терміновістю (warn), решта нейтральні.
import Link from "next/link";
import { Icon, type IconName } from "./icons";

export type StatusLink = { href: string; label: string; count?: number; urgent?: boolean; active?: boolean; icon?: IconName };

export function StatusLinks({ items, label, variant = "chips" }: { items: StatusLink[]; label: string; variant?: "chips" | "cards" }) {
  if (items.length === 0) return null;
  if (variant === "cards") return <StatCards items={items} label={label} />;
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              aria-current={item.active ? "true" : undefined}
              className={`inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 text-sm transition-colors sm:min-h-9 ${
                item.active
                  ? "border-primary bg-accent font-medium text-accent-foreground"
                  : "border-border bg-card text-foreground hover:border-input hover:bg-muted"
              }`}
            >
              {item.label}
              {item.count === undefined ? null : (
                <span
                  className={`tabular-nums ${item.active ? "text-accent-foreground" : item.urgent && item.count > 0 ? "font-medium text-status-pending-foreground" : "text-muted-foreground"}`}
                >
                  {item.count}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function StatCards({ items, label }: { items: StatusLink[]; label: string }) {
  return (
    <nav aria-label={label}>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => {
          const urgent = item.urgent === true && (item.count ?? 0) > 0;
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`group relative flex h-full flex-col gap-2 overflow-hidden rounded-xl border px-4 py-3 transition-[border-color,background-color] ${
                  urgent
                    ? "border-primary/30 bg-accent text-accent-foreground hover:border-primary/60"
                    : "border-border bg-card text-foreground hover:border-input hover:bg-muted"
                }`}
              >
                {/* Великий блідий значок у кутку: «не просто біле», без нового кольору й без градієнтів. */}
                {item.icon ? (
                  <Icon name={item.icon} className="pointer-events-none absolute -bottom-2 -right-1 size-16 text-primary/10" />
                ) : null}
                <span className="relative flex items-center justify-between gap-2 text-sm">
                  <span className="flex items-center gap-2">
                    {item.icon ? <Icon name={item.icon} className="size-4 shrink-0 text-primary" /> : null}
                    <span className={urgent ? "font-medium" : "text-muted-foreground"}>{item.label}</span>
                  </span>
                  <Icon
                    name="arrow-right"
                    className="size-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </span>
                {item.count === undefined ? null : (
                  <span className="relative text-2xl font-semibold leading-none tabular-nums">{item.count}</span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
