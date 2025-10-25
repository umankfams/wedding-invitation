
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { DollarSign, Users, FileText, CheckSquare } from "lucide-react";

const StatCard = ({ title, value, icon, description }: { title: string, value: string, icon: React.ReactNode, description: string }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            {icon}
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">{description}</p>
        </CardContent>
    </Card>
);

export default function AdminDashboardPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
            title="Total Revenue"
            value="Rp 15.750.000"
            icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
            description="+20.1% from last month"
        />
        <StatCard 
            title="Active Users"
            value="+2,350"
            icon={<Users className="h-4 w-4 text-muted-foreground" />}
            description="+180.1% from last month"
        />
        <StatCard 
            title="Templates Sold"
            value="+12,234"
            icon={<FileText className="h-4 w-4 text-muted-foreground" />}
            description="+19% from last month"
        />
        <StatCard 
            title="Pending Approvals"
            value="5"
            icon={<CheckSquare className="h-4 w-4 text-muted-foreground" />}
            description="Payments needing review"
        />
      </div>
      <Card>
        <CardHeader>
            <CardTitle>Welcome, Admin!</CardTitle>
            <CardDescription>From here you can manage users, templates, and payments.</CardDescription>
        </CardHeader>
        <CardContent>
            <p>Use the navigation on the left to get started.</p>
        </CardContent>
      </Card>
    </div>
  );
}
