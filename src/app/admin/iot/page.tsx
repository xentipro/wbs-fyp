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
import { iotReadings, users } from '@/lib/data';
import { format } from 'date-fns';

export default function AdminIotReadingsPage() {
  const sortedReadings = [...iotReadings].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const readingsWithUser = sortedReadings.map((reading) => {
    // In a real app, deviceId might be linked to a user.
    // Here we'll just mock it by assigning it to the first user for display.
    const user = users.find(u => reading.userId === u.id);
    return { ...reading, userName: user?.name ?? 'N/A' };
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>All IoT Meter Readings</CardTitle>
        <CardDescription>
          Real-time water consumption data from all customer IoT devices.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Timestamp</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Device ID</TableHead>
              <TableHead className="text-right">Reading (m³)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {readingsWithUser.map((reading) => (
              <TableRow key={reading.id}>
                <TableCell>
                  {format(new Date(reading.timestamp), "yyyy-MM-dd HH:mm:ss")}
                </TableCell>
                <TableCell>{reading.userName}</TableCell>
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
