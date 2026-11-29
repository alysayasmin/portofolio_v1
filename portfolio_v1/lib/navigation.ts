export const navigationItems = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contacts" },
] as const;

export function isNavigationItemActive(pathname: string, href: string) {
  if (href === "/about") return pathname === "/" || pathname === "/about";
  if (href === "/projects") return pathname === "/projects" || pathname.startsWith("/projects/");
  return pathname === href;
}
