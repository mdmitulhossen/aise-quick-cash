// File: app/calculator/page.tsx
'use client';

import { useState } from 'react';
import { Slider } from '../../components/ui/Slider';

export default function CalculatorPage() {
    const [amount, setAmount] = useState(100);
    const [months, setMonths] = useState(1);

    const interest = amount * 0.1 * months;
    const total = amount + interest;
    const monthly = total / months;

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Loan Calculator</h1>
            <div className="space-y-4 max-w-md">
                <div>
                    <label>Loan Amount (BSD $100-$1500)</label>
                    <Slider min={100} max={1500} step={50} value={[amount]} onValueChange={(v) => setAmount(v[0])} />
                    <p>${amount}</p>
                </div>
                <div>
                    <label>Term (1-3 months)</label>
                    <Slider min={1} max={3} step={1} value={[months]} onValueChange={(v) => setMonths(v[0])} />
                    <p>{months} months</p>
                </div>
                <div>
                    <p>Total Interest: ${interest.toFixed(2)}</p>
                    <p>Total to Repay: ${total.toFixed(2)}</p>
                    <p>Monthly Due: ${monthly.toFixed(2)}</p>
                </div>
                <p className="text-sm text-gray-500">This is an estimate. Final offer after verification.</p>
            </div>
        </div>
    );
}