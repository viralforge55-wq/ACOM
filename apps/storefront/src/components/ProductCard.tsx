import Link from "next/link";
import { formatMoney } from "@/lib/format";
import type { CatalogProductCard } from "@/types/catalog";

type ProductCardProps = {
  item: CatalogProductCard;
};

export function ProductCard({ item }: ProductCardProps) {
  const isAffiliate = item.sales_type === "AFFILIATE";

  return (
    <article
      data-sales-type={item.sales_type}
      className="group flex flex-col justify-between rounded-2xl bg-surface p-3 transition-shadow duration-300 hover:shadow-md"
    >
      <div>
        <div className="relative overflow-hidden rounded-2xl bg-pedestal p-4">
          <div className="mb-2 flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-wider text-muted">
            <Link href={`/categories/${item.category.slug}`} className="hover:text-ink">
              {item.category.name}
            </Link>
            <span className="rounded-full bg-surface/90 px-2.5 py-0.5 text-ink">
              {item.marketplace}
            </span>
          </div>

          {item.image_url ? (
            <Link href={`/products/${item.slug}`} className="block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image_url}
                alt={item.title}
                className="aspect-[4/3] w-full rounded-xl object-contain p-2 mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
          ) : (
            <Link
              href={`/products/${item.slug}`}
              aria-label={item.title}
              className="flex aspect-[4/3] items-center justify-center rounded-xl border border-dashed border-line bg-paper text-xs tracking-wide text-muted"
            >
              {item.marketplace} Listing
            </Link>
          )}
        </div>

        <h2 className="mt-4 px-1 font-serif text-lg font-medium leading-snug text-ink">
          <Link href={`/products/${item.slug}`} className="hover:text-accent">
            {item.title}
          </Link>
        </h2>
      </div>

      <div className="mt-5 flex items-end justify-between px-1 pb-1 pt-3">
        <div>
          {item.display_price ? (
            <>
              <p className="text-lg font-semibold tabular-nums text-ink">
                {formatMoney(item.display_price)}
              </p>
              <p className="text-[11px] text-muted">Amazon price</p>
            </>
          ) : (
            <p className="text-xs text-muted">Check merchant for price</p>
          )}
        </div>

        <Link
          href={`/products/${item.slug}`}
          className={
            isAffiliate
              ? "rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
              : "rounded-full border border-line bg-paper px-4 py-2 text-xs font-medium text-muted"
          }
        >
          {item.cta_label}
        </Link>
      </div>
    </article>
  );
}
