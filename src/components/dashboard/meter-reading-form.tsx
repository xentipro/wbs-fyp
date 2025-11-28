"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { AlertTriangle, Loader2 } from 'lucide-react'

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { detectAnomalousWaterUsage } from "@/ai/flows/detect-anomalous-water-usage"
import { useState } from "react"
import { usageData } from "@/lib/data"
import { Alert, AlertDescription, AlertTitle } from "../ui/alert"

const formSchema = z.object({
  reading: z.coerce.number().positive("Reading must be a positive number."),
})

type AnomalyState = {
    isAnomalous: boolean;
    explanation: string;
} | null

export function MeterReadingForm() {
  const [anomalyResult, setAnomalyResult] = useState<AnomalyState>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      reading: 0,
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnomalyResult(null);

    const historicalReadings = usageData.map(d => d.usage);
    
    try {
        const result = await detectAnomalousWaterUsage({
            userId: "user-123", // mock user id
            currentReading: values.reading,
            historicalReadings: historicalReadings
        });
        setAnomalyResult(result);
    } catch (error) {
        console.error("Error detecting anomaly:", error);
        setAnomalyResult({isAnomalous: true, explanation: "Could not analyze usage due to an error."})
    }
    
    setIsLoading(false);
  }

  return (
    <div>
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
            control={form.control}
            name="reading"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Meter Reading (m³)</FormLabel>
                <FormControl>
                    <Input type="number" placeholder="e.g. 12345" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Submit Reading
            </Button>
        </form>
        </Form>
        {anomalyResult && anomalyResult.isAnomalous && (
            <Alert variant="destructive" className="mt-4">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Anomalous Usage Detected!</AlertTitle>
                <AlertDescription>
                    {anomalyResult.explanation}
                </AlertDescription>
            </Alert>
        )}
        {anomalyResult && !anomalyResult.isAnomalous && (
             <Alert variant="default" className="mt-4">
                <AlertTitle>Usage Looks Normal</AlertTitle>
                <AlertDescription>
                    {anomalyResult.explanation}
                </AlertDescription>
            </Alert>
        )}
    </div>
  )
}
