/* global console, process */
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const outDir = join(process.cwd(), "out");
const indexFile = join(outDir, "index.html");

if (!existsSync(indexFile)) {
  throw new Error("Expected out/index.html to exist before creating SPA route files.");
}

const routes = [
  "/screenings",
  "/about",
  "/about/team",
  "/contact",
  "/projects",
  "/projects/aan-productions",
  "/projects/aan-educ8",
  "/projects/talent-africa",
  "/projects/adinkra-experience",
  "/projects/sankofa-episode",
  "/projects/aecinemax",
  "/projects/aad-fund",
  "/join",
  "/join/partners",
  "/join/volunteers",
  "/join/members",
  "/donate",
  "/events",
  "/events/upcoming",
  "/events/past",
  "/login",
  "/for-exhibitors",
  "/for-organizers",
  "/exhibitor/signup",
  "/organizer/signup",
  "/exhibitor/status",
  "/organizer/status",
  "/tickets",
  "/admin",
  "/admin/login",
  "/admin/screenings",
  "/admin/events",
  "/admin/event-approvals",
  "/admin/orders",
  "/admin/scanner",
  "/admin/users",
  "/admin/catalog",
  "/admin/site-content",
  "/admin/team",
  "/admin/exhibitor-applications",
  "/admin/organizer-applications",
];

for (const route of routes) {
  const routeIndex = join(outDir, route.replace(/^\/+/, ""), "index.html");
  mkdirSync(dirname(routeIndex), { recursive: true });
  copyFileSync(indexFile, routeIndex);
}

copyFileSync(indexFile, join(outDir, "404.html"));

console.log(`Created SPA entry files for ${routes.length} routes and 404.html.`);
