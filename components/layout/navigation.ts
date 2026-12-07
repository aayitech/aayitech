export const primaryNavigation = [
  { label: "Services", href: "/services" },
  { label: "Technologies", href: "/technologies" },
  { label: "Projects", href: "/projects" },
  { label: "Approach", href: "/approach" },
  { label: "About", href: "/about" },
] as const;

export function isActiveNavigationPath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
