'use client';

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  History,
  User,
  LayoutDashboard,
  Gauge
} from "lucide-react";

import { Logo } from "@/components/common/logo";
import { NavMenu } from "@/components/common/nav-menu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useEffect } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const loggedInUserId = sessionStorage.getItem('loggedInUserId');
    if (!loggedInUserId) {
      router.replace('/login');
    }
  }, [router]);
  
  const menuItems = [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: "/dashboard/iot",
      label: "IoT Readings",
      icon: Gauge,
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

  const handleLogout = () => {
    sessionStorage.removeItem('loggedInUserId');
    router.push('/');
  }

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
                <span className="font-headline text-lg">Customer Dashboard</span>
            </Link>
             <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6 flex-1 justify-center">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "transition-colors hover:text-foreground",
                    pathname === item.href
                      ? "text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="ml-auto">
              <Button onClick={handleLogout} variant="outline">
                Log out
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
