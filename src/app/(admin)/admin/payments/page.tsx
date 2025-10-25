
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";

const payments = [
    { id: 'PAY-123', user: 'Rian & Siska', amount: 'Rp 125.000', package: 'Diamond', status: 'Pending', date: '2024-10-26' },
    { id: 'PAY-124', user: 'Adi & Fitri', amount: 'Rp 79.000', package: 'Silver', status: 'Approved', date: '2024-10-25' },
    { id: 'PAY-125', user: 'Budi & Sari', amount: 'Rp 125.000', package: 'Diamond', status: 'Pending', date: '2024-10-26' },
    { id: 'PAY-126', user: 'Joko & Ani', amount: 'Rp 125.000', package: 'Diamond', status: 'Approved', date: '2024-10-24' },
    { id: 'PAY-127', user: 'Eko & Wati', amount: 'Rp 79.000', package: 'Silver', status: 'Rejected', date: '2024-10-23' },
];

const statusVariant = {
    Pending: 'default',
    Approved: 'secondary',
    Rejected: 'destructive'
} as const;

export default function AdminPaymentsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
        <h1 className="text-3xl font-bold font-headline mb-6">Manage Payments</h1>
        <Card>
            <CardHeader>
                <CardTitle>Payment Approvals</CardTitle>
                <CardDescription>Review and approve or reject user payments.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Payment ID</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead>Amount</TableHead>
                            <TableHead>Package</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {payments.map(payment => (
                            <TableRow key={payment.id}>
                                <TableCell className="font-medium">{payment.id}</TableCell>
                                <TableCell>{payment.user}</TableCell>
                                <TableCell>{payment.amount}</TableCell>
                                <TableCell>{payment.package}</TableCell>
                                <TableCell>{payment.date}</TableCell>
                                <TableCell>
                                    <Badge variant={statusVariant[payment.status as keyof typeof statusVariant] || 'default'}>{payment.status}</Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    {payment.status === 'Pending' && (
                                        <div className="flex gap-2 justify-end">
                                            <Button variant="outline" size="icon" className="text-green-600 hover:text-green-700">
                                                <Check className="h-4 w-4" />
                                            </Button>
                                            <Button variant="outline" size="icon" className="text-red-600 hover:text-red-700">
                                                <X className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    </div>
  );
}
