'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    // Load user data from sessionStorage on component mount
    const storedUser = sessionStorage.getItem('userProfile');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setName(user.name);
      setEmail(user.email);
      setAddress(user.address);
    } else {
      // Fallback to default mock data if nothing is in storage
      setName('Aqua Bill User');
      setEmail('user@example.com');
      setAddress('123 Water St, Oceantown');
    }
  }, []);

  const handleSaveChanges = () => {
    const userProfile = { name, email, address };
    sessionStorage.setItem('userProfile', JSON.stringify(userProfile));
    
    toast({
      title: "Profile Updated",
      description: "Your information has been saved successfully.",
    });

    // Manually trigger a window event to notify other components like UserNav
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile</CardTitle>
        <CardDescription>Update your account information.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
         <div className="space-y-2">
          <Label htmlFor="address">Address</Label>
          <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} />
        </div>
      </CardContent>      <CardFooter>
        <Button onClick={handleSaveChanges}>Save Changes</Button>
      </CardFooter>
    </Card>
  );
}
