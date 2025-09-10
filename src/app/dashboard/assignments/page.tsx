import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function AssignmentsPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold font-headline mb-6">Assignments</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Your Assignments</CardTitle>
                    <CardDescription>A list of your current and past assignments will be displayed here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>Feature coming soon.</p>
                </CardContent>
            </Card>
        </div>
    )
}
