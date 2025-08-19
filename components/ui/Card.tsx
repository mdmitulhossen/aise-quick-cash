// File: components/ui/Card.tsx
import { ReactNode } from 'react';

export function Card({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div className="bg-white p-4 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">{title}</h2>
            {children}
        </div>
    );
}