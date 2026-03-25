import Link from "next/link";

type EmptyStateProps = {
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

export function EmptyState({
  title,
  description,
  ctaLabel,
  ctaHref,
}: EmptyStateProps) {
  return (
    <div className="rounded-3xl border border-dashed border-neutral-300 bg-white/60 px-8 py-14 text-center">
      <h3 className="font-serif text-3xl text-neutral-900">{title}</h3>
      <p className="mx-auto mt-3 max-w-md text-sm text-neutral-600">
        {description}
      </p>
      <Link
        href={ctaHref}
        className="mt-6 inline-flex h-10 items-center justify-center rounded-lg bg-neutral-900 px-4 text-sm font-medium text-white transition hover:bg-neutral-700"
      >
        {ctaLabel}
      </Link>
    </div>
  );
}
