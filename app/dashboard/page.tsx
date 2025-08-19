// File: app/dashboard/page.tsx
'use client';

import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';

// Mock data
const mockLoan = {
    status: 'Month 1 of 2',
    nextPayment: { date: '2024-09-15', amount: 300 },
    schedule: [
        { date: '2024-08-15', amount: 300, paid: true },
        { date: '2024-09-15', amount: 300, paid: false },
    ],
    limit: 1500,
    history: 'Repay on time to increase by 25-50%.',
};

export default function DashboardPage() {
    const [profileEdit, setProfileEdit] = useState(false);

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Welcome back, User</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card title="Active Loan Status">
                    <p>{mockLoan.status}</p>
                    <p>Next payment: {mockLoan.nextPayment.date} - ${mockLoan.nextPayment.amount}</p>
                    <Button>Pay Now</Button>
                </Card>
                <Card title="Payment Schedule">
                    <ul>
                        {mockLoan.schedule.map((item, i) => (
                            <li key={i}>{item.date} - ${item.amount} {item.paid ? '(Paid)' : ''}</li>
                        ))}
                    </ul>
                </Card>
                <Card title="Credit Limit Progress">
                    <p>Current limit: ${mockLoan.limit}</p>
                    <p>{mockLoan.history}</p>
                </Card>
                <Card title="Statements & History">
                    <Button>Download PDF</Button>
                </Card>
                <Card title="Documents">
                    <Button>Re-upload</Button>
                </Card>
                <Card title="Support">
                    <Button>Chat</Button> <Button>Email</Button> <Button>Phone</Button>
                </Card>
                <Card title="Profile & Bank Accounts">
                    {profileEdit ? (
                        <form>{/* Edit form fields */}</form>
                    ) : (
                        <Button onClick={() => setProfileEdit(true)}>Update Details</Button>
                    )}
                </Card>
                <Card title="Notifications">
                    <p>No new notifications</p>
                </Card>
            </div>
        </div>
    );
}