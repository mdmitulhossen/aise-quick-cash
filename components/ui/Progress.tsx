// File: components/ui/Progress.tsx
export function Progress({ value }: { value: number }) {
    return (
        <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${value}%` }}></div>
        </div>
    );
}