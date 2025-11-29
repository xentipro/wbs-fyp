'use client';

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Users,
  LayoutDashboard,
  FileText,
  User
} from "lucide-react";
import { Logo } from "@/components/common/logo";
import { AdminNav } from "@/components/admin/admin-nav";
import { NavMenu } from "@/components/common/nav-menu";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // This is a simple mock check. In a real app, you'd verify a session token.
    const adminLoggedIn = sessionStorage.getItem('isAdminLoggedIn');
    if (pathname !== '/admin/login' && adminLoggedIn !== 'true') {
      router.replace('/admin/login');
    } else {
      setIsLoggedIn(true);
    }
  }, [pathname, router]);

  const menuItems = [
    {
      href: "/admin",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      href: "/admin/users",
      label: "Users",
      icon: Users,
    },
    {
      href: "/admin/billing",
      label: "Billing Rates",
      icon: FileText,
    },
    {
      href: "/admin/profile",
      label: "Profile",
      icon: User,
    },
  ];
  
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // Prevents flicker of dashboard content before redirect
  if (!isLoggedIn) {
    return null;
  }

  return (
     <div className="flex min-h-screen w-full flex-col">
       <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-50">
        <NavMenu menuItems={menuItems} />
        <div className="flex w-full items-center gap-4">
          <Link
            href="/admin"
            className="flex items-center gap-2 text-lg font-semibold md:text-base text-foreground"
          >
            <Logo iconClassName="text-chart-1" />
            <span className="font-headline text-lg">Admin</span>
          </Link>
          <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6 flex-1 justify-center">
            <Link
              href="/admin"
              className="text-foreground transition-colors hover:text-foreground"
            >
              Dashboard
            </Link>
            <Link
              href="/admin/users"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Users
            </Link>
            <Link
              href="/admin/billing"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Billing
            </Link>
            <Link
              href="/admin/profile"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Profile
            </Link>
          </nav>
          <div className="ml-auto">
            <AdminNav />
          </div>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 bg-background">
          {children}
        </main>
    </div>
  );
}
