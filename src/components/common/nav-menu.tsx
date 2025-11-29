import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Logo } from "@/components/common/logo";
import type { LucideIcon } from "lucide-react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

type MenuItem = {
    href: string;
    label: string;
    icon?: LucideIcon;
}

export function NavMenu({ menuItems }: { menuItems: MenuItem[]}) {
    return (
        <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col bg-sidebar text-sidebar-foreground">
              <SheetTitle>
                  <VisuallyHidden>Navigation Menu</VisuallyHidden>
              </SheetTitle>
              <nav className="grid gap-2 text-lg font-medium">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 text-lg font-semibold mb-4 text-sidebar-foreground"
                >
                  <Logo iconClassName="text-chart-1" />
                  <span className="sr-only">Water Billing System</span>
                </Link>
                {menuItems.map(item => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="mx-[-0.65rem] flex items-center gap-4 rounded-xl px-3 py-2 text-sidebar-foreground hover:bg-sidebar-accent"
                    >
                        {item.icon && <item.icon className="h-5 w-5" />}
                        {item.label}
                    </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
    )
}
