// File: app/header.tsx
'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Button } from '../ui/Button';

export default function Header() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        setIsLoggedIn(!!localStorage.getItem('token'));
    }, []);

    const logout = () => {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
    };

    return (
        <header className="bg-blue-600 text-white py-4 px-6 flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold">Quick Cash</Link>
            <nav className="space-x-4">
                <Link href="/calculator">Calculator</Link>
                {isLoggedIn ? (
                    <>
                        <Link href="/dashboard">Dashboard</Link>
                        <Link href="/apply">Apply</Link>
                        <Button onClick={logout} >Logout</Button>
                    </>
                ) : (
                    <>
                        <Link href="/login">Login</Link>
                        <Link href="/signup">Sign Up</Link>
                    </>
                )}
                <Link href="/admin">Admin</Link> {/* Assume separate auth for admin */}
            </nav>
        </header>
    );
}