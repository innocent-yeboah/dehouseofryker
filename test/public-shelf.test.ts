import assert from "node:assert/strict";
import test from "node:test";
import { seedProducts } from "../src/data/seed-catalog";
import {
  isPublicCatalogProduct,
  publicRedirectTarget,
  searchResultsPath,
} from "../src/lib/public-shelf";

test("public catalog is perfumes and perfume oils only", () => {
  const open = seedProducts.filter((product) => isPublicCatalogProduct(product));
  const closed = seedProducts.filter((product) => !isPublicCatalogProduct(product));
  assert.ok(open.length > 0);
  assert.ok(open.every((product) => product.department === "fragrance"));
  assert.ok(open.every((product) => product.section === "perfumes" || product.section === "perfume_oils"));
  assert.ok(closed.some((product) => product.department === "skincare"));
  assert.ok(closed.some((product) => product.department === "wellness"));
  assert.ok(closed.every((product) => product.department !== "fragrance" || product.section === "gift_sets"));
});

test("house info, fragrance, cart, checkout, and order pages stay", () => {
  for (const path of [
    "/",
    "/shop/fragrance",
    "/shop/fragrance/perfumes",
    "/shop/fragrance/perfume-oils",
    "/about",
    "/contact",
    "/policies",
    "/order/find",
    "/order/DH-TESTCODE",
    "/cart",
    "/checkout",
    "/admin",
    "/admin/products",
    "/api/checkout",
  ]) {
    assert.equal(publicRedirectTarget(path), null, path);
  }
});

test("hidden shop and trade pages go home", () => {
  for (const path of [
    "/shop",
    "/shop/new-arrivals",
    "/shop/best-sellers",
    "/shop/brands",
    "/shop/brands/kormesic",
    "/shop/skincare",
    "/shop/skincare/face",
    "/shop/skincare/lips-eyes",
    "/shop/skincare/body",
    "/shop/wellness",
    "/shop/wellness/supplements",
    "/shop/for-resellers",
    "/shop/for-resellers/empty-bottles",
    "/shop/for-resellers/packaging",
    "/shop/fragrance/gift-sets",
    "/customize",
    "/wholesale",
    "/branding",
    "/shop/formats",
    "/shop/cosmetics",
    "/shop/bottles",
    "/shop/packaging",
  ]) {
    assert.equal(publicRedirectTarget(path), "/", path);
  }
});

test("shop search moves onto the fragrance shelf and drops other filters", () => {
  assert.equal(publicRedirectTarget("/shop", { q: "oud" }), "/shop/fragrance?q=oud");
  assert.equal(
    publicRedirectTarget("/shop", { q: "mask", section: "face" }),
    "/shop/fragrance?q=mask",
  );
  assert.equal(searchResultsPath("  bushra "), "/shop/fragrance?q=bushra");
  assert.equal(searchResultsPath("   "), "/shop/fragrance");
});

test("unknown paths are left to 404", () => {
  assert.equal(publicRedirectTarget("/missing"), null);
  assert.equal(publicRedirectTarget("/shop/fragrance/not-a-section"), null);
});
