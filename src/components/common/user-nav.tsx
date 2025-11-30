'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import Link from "next/link"
import { useEffect, useState } from "react"
import { PlaceHolderImages } from "@/lib/placeholder-images";


export function UserNav() {
  const [user, setUser] = useState({ name: '', email: '' });
  const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');


  const updateUserFromStorage = () => {
    const storedUser = sessionStorage.getItem('userProfile');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser({ name: 'Aqua Bill User', email: 'user@example.com' });
    }
  };

  useEffect(() => {
    updateUserFromStorage();

    // Listen for custom storage event from profile page
    window.addEventListener('storage', updateUserFromStorage);

    // Cleanup listener on component unmount
    return () => {
      window.removeEventListener('storage', updateUserFromStorage);
    };
  }, []);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarImage src={userAvatar?.imageUrl} alt="@shadcn" data-ai-hint={userAvatar?.imageHint} />
            <AvatarFallback>{user.name ? user.name.charAt(0) : ''}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{user.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link href="/dashboard/profile">Profile</Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/dashboard/billing">Billing</Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
           <Link href="/">Log out</Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
