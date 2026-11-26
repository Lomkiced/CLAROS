import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import {
  AnimatedNav,
  MobileNavMenu,
  type NavLinkItem,
} from "@/components/animated-nav";
import { BrandLogo } from "@/components/brand-logo";
import { SiteHeader } from "@/components/site-header";
import { Skeleton } from "@/components/ui/skeleton";
import { UserMenu } from "@/components/workspace/user-menu";
import { getProfileForUser } from "@/lib/profile";
import { getOptionalUser } from "@/lib/supabase/server";

const DASHBOARD_NAV_LINKS: readonly NavLinkItem[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/kits", label: "Public Kits" },
  { href: "/pricing", label: "Pricing" },
];

async function DashboardUserNav() {
  const user = await getOptionalUser();
  if (!user) {
    return (
      <Link
        href="/login?next=/dashboard"
        className="whitespace-nowrap text-sm font-medium text-foreground underline underline-offset-4"
      >
        Sign In
      </Link>
    );
  }

  const profile = await getProfileForUser(user.id);
  const plan = profile?.plan ?? "FREE";

  return <UserMenu email={user.email ?? null} plan={plan} />;
}

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader layout="centered">
        <div className="justify-self-start">
          <BrandLogo href="/" />
        </div>

        <div className="hidden justify-self-center sm:block">
          <AnimatedNav
            links={DASHBOARD_NAV_LINKS}
            ariaLabel="Workspace navigation"
          />
        </div>

        <div className="flex items-center gap-2.5 justify-self-end">
          <Suspense fallback={<Skeleton className="h-8 w-36 rounded-lg" />}>
            <DashboardUserNav />
          </Suspense>
          <MobileNavMenu links={DASHBOARD_NAV_LINKS} />
        </div>
      </SiteHeader>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>
    </div>
  );
}
