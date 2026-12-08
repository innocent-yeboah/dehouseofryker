import { seedProducts } from "@/data/seed-catalog";
import { isPublicCatalogProduct, publicRedirectTarget, STOREFRONT_LIMITED_TO_FRAGRANCE } from "@/lib/public-shelf";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  if (!STOREFRONT_LIMITED_TO_FRAGRANCE) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;
  const productMatch = pathname.match(/^\/product\/([^/]+)\/?$/);
  if (productMatch) {
    const slug = decodeURIComponent(productMatch[1] ?? "");
    const product = seedProducts.find((item) => item.slug === slug);
    if (product?.active && !isPublicCatalogProduct(product)) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  const target = publicRedirectTarget(pathname, request.nextUrl.searchParams);
  if (!target) {
    return NextResponse.next();
  }
  return NextResponse.redirect(new URL(target, request.url));
}

export const config = {
  matcher: ["/((?!api/|_next/static|_next/image|.*\\..*).*)"],
};
