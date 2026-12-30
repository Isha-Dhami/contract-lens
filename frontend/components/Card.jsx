import Link from "next/link";

export default function Card({ title, description, image, actionLabel, actionHref }) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
      <div>
        {image ? (
          <img
            src={image}
            alt={title}
            className="mb-4 h-36 w-full rounded-lg object-cover"
          />
        ) : (
          <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-sm font-bold text-slate-700">
            {title.slice(0, 2).toUpperCase()}
          </div>
        )}
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{description}</p>
      </div>

      {actionLabel && actionHref && (
        <div className="mt-5">
          <Link
            href={actionHref}
            className="text-sm font-semibold text-slate-900 underline-offset-4 hover:underline"
          >
            {actionLabel} &rarr;
          </Link>
        </div>
      )}
    </div>
  );
}
