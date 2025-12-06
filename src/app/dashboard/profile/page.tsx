'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from '@/hooks/use-toast';
import { users } from '@/lib/data';

export default function ProfilePage() {
  const [loggedInUserId, setLoggedInUserId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    const userId = sessionStorage.getItem('loggedInUserId');
    setLoggedInUserId(userId);
    if (userId) {
      const currentUser = users.find(u => u.id === userId);
      if (currentUser) {
        setName(currentUser.name);
        setEmail(currentUser.email);
        setAddress(currentUser.address);
      }
    }
  }, []);

  const handleSaveChanges = () => {
    if (!loggedInUserId) {
        toast({
            variant: "destructive",
            title: "Error",
            description: "No logged in user found.",
        });
        return;
    }

    const userIndex = users.findIndex(u => u.id === loggedInUserId);
    if (userIndex !== -1) {
      users[userIndex] = {
        ...users[userIndex],
        name,
        email,
        address,
      };
      
      toast({
        title: "Profile Updated",
        description: "Your information has been saved successfully.",
      });
    } else {
        toast({
            variant: "destructive",
            title: "Error",
            description: "Could not find user to update.",
        });
    }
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
