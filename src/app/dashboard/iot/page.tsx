'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { iotReadings } from '@/lib/data';
import { format } from 'date-fns';
import { useEffect, useState } from 'react';

export default function IotReadingsPage() {
  const [loggedInUserId, setLoggedInUserId] = useState<string|null>(null);

  useEffect(() => {
    setLoggedInUserId(sessionStorage.getItem('loggedInUserId'));
  }, [])

  const userReadings = iotReadings
    .filter(reading => reading.userId === loggedInUserId)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <Card>
      <CardHeader>
        <CardTitle>IoT Meter Readings</CardTitle>
        <CardDescription>
          Real-time water consumption data from your IoT device.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Timestamp</TableHead>
              <TableHead>Device ID</TableHead>
              <TableHead className="text-right">Reading (m³)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {userReadings.map((reading) => (
              <TableRow key={reading.id}>
                <TableCell>
                  {format(new Date(reading.timestamp), "yyyy-MM-dd HH:mm:ss")}
                </TableCell>
                <TableCell>{reading.deviceId}</TableCell>
                <TableCell className="text-right">
                  {reading.reading.toFixed(2)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
