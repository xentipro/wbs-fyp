import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { currentBillingRates } from "@/lib/data";

export default function AdminBillingPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Billing Settings</CardTitle>
                <CardDescription>Manage billing rates and other system-wide settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="rate">Rate per Cubic Meter ($)</Label>
                    <Input id="rate" type="number" defaultValue={currentBillingRates.ratePerCubicMeter} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="service-charge">Service Charge ($)</Label>
                    <Input id="service-charge" type="number" defaultValue={currentBillingRates.serviceCharge} />
                </div>
            </CardContent>
            <CardFooter>
                <Button>Save Settings</Button>
            </CardFooter>
        </Card>
    )
}
