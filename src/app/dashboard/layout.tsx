import Link from "next/link";
import {
  History,
  User,
  LayoutDashboard
} from "lucide-react";

import { Logo } from "@/components/common/logo";
import { UserNav } from "@/components/common/user-nav";
import { NavMenu } from "@/components/common/nav-menu";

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
     {
      href: "/admin",
      label: "Admin",
    },
  ];

  return (
    <div className="flex min-h-screen w-full flex-col">
       <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-50">
        <NavMenu menuItems={menuItems} />
        <div className="flex w-full items-center justify-between">
            <Link
                href="/dashboard"
                className="flex items-center gap-2 text-lg font-semibold md:text-base text-foreground"
            >
                <Logo iconClassName="text-chart-1" />
                <span className="sr-only">Water Billing System</span>
            </Link>
            <UserNav />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        {children}
      </main>
    </div>
  );
}
