'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/common/logo';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PublicHeader } from '@/components/common/public-header';
import { PublicFooter } from '@/components/common/public-footer';

export default function WelcomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PublicHeader />
      <main className="flex-grow flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md">
            <CardHeader className="text-center">
                <Logo className="justify-center mb-4" />
                <CardTitle className="text-3xl font-bold font-headline">Welcome to Water Billing</CardTitle>
                <CardDescription>Please select your login type.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
                <Button asChild size="lg">
                    <Link href="/login">Customer Login</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                    <Link href="/admin/login">Admin Login</Link>
                </Button>
            </CardContent>
        </Card>
      </main>
      <PublicFooter />
    </div>
  );
}
