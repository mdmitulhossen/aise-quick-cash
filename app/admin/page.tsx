// File: app/admin/page.tsx
'use client';

import { useState } from 'react';
import { Card } from '../../components/ui/Card';
import { Table } from '../../components/ui/Table';

// Mock data for dashboards
const mockData = {
    executive: { kpis: { tat: '2h', approvalRate: '60%' } },
    // Similarly for others
};

export default function AdminDashboard() {
    const [tab, setTab] = useState('executive');

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
            <nav className="space-x-4 mb-6">
                <button onClick={() => setTab('executive')}>Executive</button>
                <button onClick={() => setTab('risk')}>Risk</button>
                <button onClick={() => setTab('ops')}>Ops</button>
                <button onClick={() => setTab('collections')}>Collections</button>
                <button onClick={() => setTab('finance')}>Finance</button>
            </nav>
            {tab === 'executive' && (
                <Card title="Executive KPI">
                    <p>TAT: {mockData.executive.kpis.tat}</p>
                    <p>Approval Rate: {mockData.executive.kpis.approvalRate}</p>
                </Card>
            )}
            {/* Add similar for other tabs, e.g., tables for ops queues */}
            {tab === 'ops' && (
                <Card title="Operations Queue">
                    <Table columns={['ID', 'Status']} data={[['1', 'In Review']]} />
                </Card>
            )}
            {/* Extend for others */}
        </div>
    );
}