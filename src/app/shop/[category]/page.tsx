import { CatalogShelf } from "@/components/shop/CatalogShelf";
import { getProducts } from "@/lib/catalog";
import { gatePublicPath } from "@/lib/gate-public-path";
import {
  compareProducts,
  departmentCatalog,
  departmentFromSlug,
  departmentPath,
  sectionLinks,
  visibleSections,
} from "@/lib/ia";
import { publicRedirectTarget, publicShelfProducts, visibleCrumbs } from "@/lib/public-shelf";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ category: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const specials: Record<string, { title: string; intro: string; sort: "featured" | "newest" }> = {
  "new-arrivals": {
    title: "New Arrivals",
    intro: "The newest additions to the shelf.",
    sort: "newest",
  },
  "best-sellers": {
    title: "Best Sellers",
    intro: "A short list from the house. Until best sellers are chosen, this follows the newest arrivals.",
    sort: "featured",
  },
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  if (publicRedirectTarget(`/shop/${category}`)) {
    return { title: "De House of Ryker" };
  }
  const special = specials[category];
  if (special) {
    return { title: special.title };
  }
  const department = departmentFromSlug(category);
  if (!department) {
    return {};
  }
  return { title: department.label };
}

export default async function CategoryPage({ params, searchParams }: PageProps) {
  const { category } = await params;
  const search = await searchParams;
  gatePublicPath(`/shop/${category}`, search);
  const products = await getProducts();
  const special = specials[category];

  if (special) {
    const ordered = [...products].sort((a, b) => compareProducts(special.sort, a, b));
    return (
      <CatalogShelf
        title={special.title}
        intro={special.intro}
        crumbs={visibleCrumbs([
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: special.title },
        ])}
        products={ordered}
        sectionLinks={visibleSections(products).map((section) => ({
          href: `/shop/${departmentCatalog[section.department].slug}/${section.slug}`,
          label: section.label,
          current: false,
        }))}
        defaultSort={special.sort}
        searchParams={search}
      />
    );
  }

  const department = departmentFromSlug(category);
  if (!department) {
    notFound();
  }

  const scoped = publicShelfProducts(products.filter((item) => item.department === department.id));
  return (
    <CatalogShelf
      title={department.label}
      intro={department.intro}
      crumbs={visibleCrumbs([
        { label: "Home", href: "/" },
        { label: "Shop", href: "/shop" },
        { label: department.label },
      ])}
      products={scoped}
      sectionLinks={sectionLinks(products, {
        department: department.id,
        allHref: departmentPath(department.id),
      })}
      searchParams={search}
    />
  );
}
