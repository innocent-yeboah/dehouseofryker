import { redirect } from "next/navigation";
import { publicRedirectTarget, type SearchInput } from "@/lib/public-shelf";

/** Backup for the middleware gate. No-op when the full storefront is restored. */
export function gatePublicPath(pathname: string, search?: SearchInput): void {
  const target = publicRedirectTarget(pathname, search);
  if (target) {
    redirect(target);
  }
}
