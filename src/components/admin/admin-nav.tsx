'use client';

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter } from "next/navigation";

export function AdminNav() {
  const router = useRouter();

  const handleLogout = () => {
    sessionStorage.removeItem('isAdminLoggedIn');
    router.push('/admin/login');
  }

  return (
    <Button onClick={handleLogout} variant="outline">
        Log out
    </Button>
  )
}
