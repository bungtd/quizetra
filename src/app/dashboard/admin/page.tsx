'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, CreditCard, DollarSign, Users } from 'lucide-react';
import Link from 'next/link';

const features = [
    {
        name: 'Manage Questions',
        description: 'Add, edit, and delete quiz questions.',
        href: '/dashboard/admin/questions',
        icon: Activity
    },
    {
        name: 'Manage Tournaments',
        description: 'Create and manage ongoing tournaments.',
        href: '#',
        icon: Users
    },
    {
        name: 'Manage Users',
        description: 'View user details and manage roles.',
        href: '#',
        icon: CreditCard
    },
    {
        name: 'System Settings',
        description: 'Configure game parameters and economy.',
        href: '#',
        icon: DollarSign
    }
]

export default function AdminDashboardPage() {

  return (
    <div className="space-y-6">
        <div>
            <h2 className="text-2xl font-bold tracking-tight">Admin Dashboard</h2>
            <p className="text-muted-foreground">
                Here's a quick overview of your game's current state.
            </p>
        </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Revenue
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$0.00</div>
            <p className="text-xs text-muted-foreground">
              Based on tournament fees and purchases
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Active Players
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground">
              Players active in the last hour
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Questions</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground">
              In the question bank
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Ongoing Tournaments
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground">
              Currently live or upcoming
            </p>
          </CardContent>
        </Card>
      </div>

       <div>
            <h3 className="text-xl font-bold tracking-tight">Admin Tools</h3>
            <p className="text-muted-foreground mb-4">
                Manage all aspects of your Quizetra platform.
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {features.map((feature) => (
                    <Link href={feature.href} key={feature.name}>
                        <Card className="h-full hover:bg-muted/50 transition-colors">
                            <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                                <div className="p-3 rounded-full bg-primary/10 text-primary">
                                    <feature.icon className="size-6" />
                                </div>
                                <div>
                                    <CardTitle>{feature.name}</CardTitle>
                                    <CardDescription>{feature.description}</CardDescription>
                                </div>
                            </CardHeader>
                        </Card>
                    </Link>
                ))}
            </div>
       </div>
    </div>
  );
}
