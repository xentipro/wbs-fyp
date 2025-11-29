import { Button } from "@/components/ui/button"
import Link from "next/link"

export function UserNav() {
  return (
    <Button asChild variant="outline">
      <Link href="/">Log out</Link>
    </Button>
  )
}
