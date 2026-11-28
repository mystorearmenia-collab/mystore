"use client";

import { availabilityColor, availabilityLabel } from "@/lib/availability";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import ProductVisual from "./ProductVisual";
import { HeartIcon } from "./icons";
import Prices from "./Prices";
import { useProductModal } from "./ProductModal";
import { pick } from "@/lib/format";
import { store } from "@/lib/catalog";
import type { Product } from "@/lib/catalog";
import type { Locale } from "@/i18n/routing";



export default function ProductCard({ product }: { product: Product }) {
  const [wishlisted, setWishlisted] = useState(false);
  const locale = useLocale() as Locale;
  const t = useTranslations("product");
  const { open } = useProductModal();
  const config = pick(product.config, locale);

  return (
    <article
      onClick={() => open(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && open(product)}
      className="group card card-lift flex h-full cursor-pointer flex-col overflow-hidden"
    >
      <div className={`stage ${product.image ? "stage-light" : ""} aspect-square`}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setWishlisted((v) => !v);
          }}
          aria-label={wishlisted ? t("removeFavorite") : t("addFavorite")}
          aria-pressed={wishlisted}
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full text-muted transition-colors duration-300 hover:bg-white/5 hover:text-ink"
          style={wishlisted ? { color: "var(--orange)" } : undefined}
        >
          <HeartIcon
            className="h-[18px] w-[18px]"
            fill={wishlisted ? "currentColor" : "none"}
          />
        </button>

        <ProductVisual
          art={product.art}
          image={product.image}
          alt={`${product.brand} ${product.name}`}
          className={product.image ? "stage-media absolute inset-[13%] h-[74%] w-[74%]" : "stage-media h-[74%] w-auto"}
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="text-[0.7rem] uppercase tracking-[0.16em] text-muted">
            {product.brand}
          </p>
          <h3 className="mt-2 text-[1.0625rem] font-medium tracking-[-0.025em]">
            {product.name}
          </h3>
          {config && <p className="mt-1 text-[0.825rem] text-muted">{config}</p>}
        </div>

        <div className="mt-auto">
          <Prices price={product.price} credit={product.creditPrice} onRequest={product.priceOnRequest} />

          {product.availability === "check-availability" && (
            <a href={`tel:${store.phone.replace(/\s/g, "")}`} onClick={(event) => event.stopPropagation()} onKeyDown={(event) => event.stopPropagation()} className="mt-3 inline-block text-sm text-orange hover:underline">
              {t("callAvailability")}
            </a>
          )}

          <div className="mt-3 flex items-center justify-between gap-2">
            <p className="flex items-center gap-2 text-[0.775rem] text-muted">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ background: availabilityColor[product.availability] }}
              />
              {t(availabilityLabel[product.availability])}
            </p>
            <span className="text-[0.775rem] font-medium text-muted transition-colors duration-300 group-hover:text-orange">
              {t("specs")} →
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
