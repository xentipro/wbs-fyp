import { Button } from "@/components/ui/button"
import Link from "next/link"

export function AdminNav() {
  return (
    <Button asChild variant="outline">
        <Link href="/admin/login">Log out</Link>
    </Button>
  )
}
