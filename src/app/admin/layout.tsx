import Link from "next/link";
import {
  Users,
  LayoutDashboard,
  FileText
} from "lucide-react";
import { Logo } from "@/components/common/logo";
import { UserNav } from "@/components/common/user-nav";
import { NavMenu } from "@/components/common/nav-menu";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {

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
      href: "/dashboard",
      label: "User Dashboard",
    },
  ];

  return (
     <div className="flex min-h-screen w-full flex-col">
       <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-50">
        <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
          <Link
            href="/admin"
            className="flex items-center gap-2 text-lg font-semibold md:text-base text-foreground"
          >
            <Logo iconClassName="text-chart-1" />
            <span className="font-headline text-lg">Admin</span>
          </Link>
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
        </nav>
        <NavMenu menuItems={menuItems} />
        <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
            <div className="ml-auto flex-1 sm:flex-initial">
                 {/* Can add a search bar here if needed */}
            </div>
            <UserNav />
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8 bg-background">
          {children}
        </main>
    </div>
  );
}
