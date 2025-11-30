'use client';

import Link from "next/link";
import {
  History,
  User,
  LayoutDashboard
} from "lucide-react";

import { Logo } from "@/components/common/logo";
import { NavMenu } from "@/components/common/nav-menu";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const menuItems = [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: "/dashboard/billing",
      label: "Billing History",
      icon: History,
    },
    {
      href: "/dashboard/profile",
      label: "Profile",
      icon: User,
    },
  ];

  return (
    <div className="flex min-h-screen w-full flex-col">
       <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-50">
        <NavMenu menuItems={menuItems} />
        <div className="flex w-full items-center gap-4">
            <Link
                href="/dashboard"
                className="flex items-center gap-2 text-lg font-semibold md:text-base text-foreground"
            >
                <Logo iconClassName="text-chart-1" />
                <span className="font-headline text-lg">Dashboard</span>
            </Link>
             <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6 flex-1 justify-center">
              <Link
                href="/dashboard"
                className="text-foreground transition-colors hover:text-foreground"
              >
                Dashboard
              </Link>
              <Link
                href="/dashboard/billing"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Billing
              </Link>
              <Link
                href="/dashboard/profile"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                Profile
              </Link>
            </nav>
            <div className="ml-auto">
              <Button asChild variant="outline">
                <Link href="/">Log out</Link>
              </Button>
            </div>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        {children}
      </main>
    </div>
  );
}
