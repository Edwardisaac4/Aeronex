import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

/** Breadcrumbs on dedicated pages read `SERVICES / [SERVICE NAME]`. Fills the Header's slot. */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-2">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {index > 0 ? (
              <span aria-hidden="true" className="text-accent">
                /
              </span>
            ) : null}
            {item.href ? (
              <Link
                href={item.href}
                className="font-display text-label-caps uppercase text-on-primary underline-offset-4 hover:underline"
              >
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className="font-display text-label-caps uppercase text-accent"
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
