// File: components/ui/Table.tsx

export function Table({ columns, data }: { columns: string[]; data: (string | number)[][] }) {
    return (
        <table className="w-full border-collapse">
            <thead>
                <tr>{columns.map((col) => <th key={col} className="border p-2">{col}</th>)}</tr>
            </thead>
            <tbody>
                {data.map((row, i) => (
                    <tr key={i}>{row.map((cell, j) => <td key={j} className="border p-2">{cell}</td>)}</tr>
                ))}
            </tbody>
        </table>
    );
}