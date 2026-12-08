import { CatalogShelf } from "@/components/shop/CatalogShelf";
import { getProducts } from "@/lib/catalog";
import { gatePublicPath } from "@/lib/gate-public-path";
import { departmentFromSlug, departmentPath, sectionFromSlug, sectionLinks } from "@/lib/ia";
import { publicRedirectTarget, publicShelfProducts, visibleCrumbs } from "@/lib/public-shelf";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ category: string; section: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category, section: sectionSlug } = await params;
  if (publicRedirectTarget(`/shop/${category}/${sectionSlug}`)) {
    return { title: "De House of Ryker" };
  }
  const department = departmentFromSlug(category);
  const section = department ? sectionFromSlug(department.id, sectionSlug) : null;
  if (!section) {
    return {};
  }
  return { title: section.label };
}

export default async function SectionPage({ params, searchParams }: PageProps) {
  const { category, section: sectionSlug } = await params;
  const search = await searchParams;
  gatePublicPath(`/shop/${category}/${sectionSlug}`, search);
  const department = departmentFromSlug(category);
  if (!department) {
    notFound();
  }
  const section = sectionFromSlug(department.id, sectionSlug);
  if (!section) {
    notFound();
  }

  const products = await getProducts();
  const scoped = publicShelfProducts(products.filter((item) => item.section === section.id));

  return (
    <CatalogShelf
      title={section.label}
      intro={section.intro}
      crumbs={visibleCrumbs([
        { label: "Home", href: "/" },
        { label: "Shop", href: "/shop" },
        { label: department.label, href: departmentPath(department.id) },
        { label: section.label },
      ])}
      products={scoped}
      sectionLinks={sectionLinks(products, {
        department: department.id,
        current: section.id,
        allHref: departmentPath(department.id),
      })}
      searchParams={search}
    />
  );
}
