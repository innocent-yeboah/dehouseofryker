/**
 * Temporary storefront limit. The owner asked to bring every page down except
 * home, fragrance, and the house info pages — for now.
 *
 * Flip `STOREFRONT_LIMITED_TO_FRAGRANCE` to false to put the full shop back.
 * Pages, products, and orders stay in the repo either way.
 */
export const STOREFRONT_LIMITED_TO_FRAGRANCE = true;

export type SearchInput =
  | URLSearchParams
  | Record<string, string | string[] | undefined>
  | undefined;

const PUBLIC_EXACT = new Set([
  "/",
  "/shop/fragrance",
  "/shop/fragrance/perfumes",
  "/shop/fragrance/perfume-oils",
  "/cart",
  "/checkout",
  "/about",
  "/contact",
  "/policies",
  "/order/find",
]);

const HIDDEN_EXACT = new Set([
  "/customize",
  "/wholesale",
  "/branding",
  "/shop/new-arrivals",
  "/shop/best-sellers",
  "/shop/brands",
  "/shop/fragrance/gift-sets",
  "/shop/formats",
  "/shop/cosmetics",
  "/shop/bottles",
  "/shop/packaging",
]);

const HIDDEN_CRUMB_HREFS = new Set([
  "/shop",
  "/shop/brands",
  "/shop/new-arrivals",
  "/shop/best-sellers",
  "/customize",
  "/wholesale",
  "/branding",
]);

function normalizePath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

function isURLSearchParams(search: SearchInput): search is URLSearchParams {
  return !!search && typeof (search as URLSearchParams).get === "function";
}

function firstParam(search: SearchInput, key: string): string {
  if (!search) {
    return "";
  }
  if (isURLSearchParams(search)) {
    return search.get(key)?.trim() ?? "";
  }
  const value = search[key];
  const raw = Array.isArray(value) ? value[0] : value;
  return raw?.trim() ?? "";
}

/**
 * Fragrance on the public shelf is the perfume and perfume-oil sections only.
 * Skincare, wellness, gift sets, and reseller stock stay in the catalog but
 * are not public while the limit is on.
 */
export function isPublicCatalogProduct(product: { department: string; section: string }): boolean {
  if (!STOREFRONT_LIMITED_TO_FRAGRANCE) {
    return true;
  }
  return (
    product.department === "fragrance" &&
    (product.section === "perfumes" || product.section === "perfume_oils")
  );
}

export function publicShelfProducts<T extends { department: string; section: string }>(products: T[]): T[] {
  if (!STOREFRONT_LIMITED_TO_FRAGRANCE) {
    return products;
  }
  return products.filter((product) => isPublicCatalogProduct(product));
}

/** Header search. Empty text opens the fragrance shelf; a query searches that shelf only. */
export function searchResultsPath(rawQuery: string): string {
  const query = rawQuery.trim();
  if (!STOREFRONT_LIMITED_TO_FRAGRANCE) {
    return query ? `/shop?q=${encodeURIComponent(query)}` : "/shop";
  }
  return query ? `/shop/fragrance?q=${encodeURIComponent(query)}` : "/shop/fragrance";
}

/**
 * Where a direct visit should go while the limit is on.
 * `null` means the route stays (including unknown URLs, which 404).
 * `/shop?q=` is forwarded to fragrance search so the old search URL cannot list hidden stock.
 */
export function publicRedirectTarget(pathname: string, search?: SearchInput): string | null {
  if (!STOREFRONT_LIMITED_TO_FRAGRANCE) {
    return null;
  }
  const path = normalizePath(pathname);
  if (PUBLIC_EXACT.has(path)) {
    return null;
  }
  if (path === "/admin" || path.startsWith("/admin/")) {
    return null;
  }
  if (path === "/api" || path.startsWith("/api/")) {
    return null;
  }
  if (path.startsWith("/order/")) {
    return null;
  }
  if (path === "/shop") {
    const query = firstParam(search, "q");
    if (query) {
      return `/shop/fragrance?q=${encodeURIComponent(query)}`;
    }
    return "/";
  }
  if (HIDDEN_EXACT.has(path) || path.startsWith("/shop/brands/")) {
    return "/";
  }
  if (
    path.startsWith("/shop/skincare") ||
    path.startsWith("/shop/wellness") ||
    path.startsWith("/shop/for-resellers")
  ) {
    return "/";
  }
  return null;
}

export function visibleCrumbs<T extends { href?: string }>(crumbs: T[]): T[] {
  if (!STOREFRONT_LIMITED_TO_FRAGRANCE) {
    return crumbs;
  }
  return crumbs.filter((crumb) => !crumb.href || !HIDDEN_CRUMB_HREFS.has(crumb.href));
}
