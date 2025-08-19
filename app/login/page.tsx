// File: app/login/page.tsx
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { loginSchema } from '../../lib/validators';

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        // TODO: Integrate with backend API for login
        console.log('Login data:', data);
        // Example: await fetch('/api/login', { method: 'POST', body: JSON.stringify(data) });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
                <h1 className="text-2xl font-bold mb-6 text-center">Login to Quick Cash</h1>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" {...register('email')} />
                        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
                    </div>
                    <div>
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" {...register('password')} />
                        {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
                    </div>
                    <Button type="submit" disabled={isSubmitting} className="w-full">
                        {isSubmitting ? 'Logging in...' : 'Login'}
                    </Button>
                </form>
                <p className="mt-4 text-center text-sm">
                    Don&apos;t have an account? <Link href="/signup" className="text-blue-600 hover:underline">Sign up</Link>
                </p>
                <p className="mt-2 text-center text-sm">
                    <Link href="/forgot-password" className="text-blue-600 hover:underline">Forgot password?</Link>
                </p>
            </div>
        </div>
    );
}