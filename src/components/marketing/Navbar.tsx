import { Suspense } from "react";
import Link from "next/link";
import {
  AnimatedNav,
  MobileNavMenu,
  type NavLinkItem,
} from "@/components/animated-nav";
import { BrandLogo } from "@/components/brand-logo";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { UserMenu } from "@/components/workspace/user-menu";
import { getProfileForUser } from "@/lib/profile";
import { getOptionalUser } from "@/lib/supabase/server";

const MARKETING_NAV_LINKS: readonly NavLinkItem[] = [
  { href: "/kits", label: "Public Kits" },
  { href: "/pricing", label: "Pricing" },
];

const MOBILE_GUEST_LINKS: readonly NavLinkItem[] = [
  ...MARKETING_NAV_LINKS,
  { href: "/login", label: "Sign In" },
];

const MOBILE_AUTH_LINKS: readonly NavLinkItem[] = [
  { href: "/dashboard", label: "Dashboard" },
  ...MARKETING_NAV_LINKS,
];

async function NavbarAuthControls() {
  const user = await getOptionalUser();

  if (!user) {
    return (
      <div className="flex items-center gap-3">
        <Link
          href="/login"
          className="hidden whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground sm:inline-block"
        >
          Sign In
        </Link>
        <Button
          size="sm"
          className="whitespace-nowrap"
          render={<Link href="/login?next=/dashboard" />}
          nativeButton={false}
        >
          Start Free
        </Button>
        <MobileNavMenu links={MOBILE_GUEST_LINKS} />
      </div>
    );
  }

  const profile = await getProfileForUser(user.id);
  const plan = profile?.plan ?? "FREE";

  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <Link
        href="/dashboard"
        className="hidden whitespace-nowrap text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground sm:inline-block"
      >
        Dashboard
      </Link>
      <UserMenu email={user.email ?? null} plan={plan} />
      <MobileNavMenu links={MOBILE_AUTH_LINKS} />
    </div>
  );
}

export function Navbar() {
  return (
    <SiteHeader layout="centered">
      <div className="justify-self-start">
        <BrandLogo href="/" />
      </div>

      <div className="hidden justify-self-center sm:block">
        <AnimatedNav links={MARKETING_NAV_LINKS} ariaLabel="Primary" />
      </div>

      <div className="justify-self-end">
        <Suspense fallback={<Skeleton className="h-8 w-36 rounded-lg" />}>
          <NavbarAuthControls />
        </Suspense>
      </div>
    </SiteHeader>
  );
}
