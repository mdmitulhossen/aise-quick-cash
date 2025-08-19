// File: lib/validators.ts (extended)
import { z } from 'zod';

// ... previous schemas

export const applicationSchema = z.object({
    // Personal
    dob: z.date(),
    nationality: z.string(),
    address: z.string(),
    city: z.string(),
    postal: z.string(),
    idType: z.string(),
    idNumber: z.string(),
    expiry: z.date(),
    nib: z.string().optional(),
    // Employment
    employer: z.string(),
    jobTitle: z.string(),
    startDate: z.date(),
    payFrequency: z.string(),
    netMonthlyIncome: z.number(),
    secondaryIncome: z.boolean(),
    // Banking
    bankName: z.string(),
    accountType: z.string(),
    last4: z.string().length(4),
    preferredDisbursement: z.string(),
    repaymentMethod: z.enum(['debit', 'manual']),
    // Documents (files as any for simplicity)
    idUpload: z.any(),
    payslips: z.any(),
    proofOfAddress: z.any().optional(),
    // Consents
    consentCredit: z.boolean().refine((v) => v, { message: 'Required' }),
    consentData: z.boolean().refine((v) => v, { message: 'Required' }),
    confirmTerms: z.boolean().refine((v) => v, { message: 'Required' }),
});


export const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const signupSchema = z
    .object({
        firstName: z.string().min(1, 'First name is required'),
        lastName: z.string().min(1, 'Last name is required'),
        email: z.string().email('Invalid email address'),
        mobile: z.string().min(10, 'Mobile number must be at least 10 digits').regex(/^\+?[\d\s-]+$/, 'Invalid mobile number'),
        password: z.string().min(8, 'Password must be at least 8 characters'),
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match',
        path: ['confirmPassword'],
    });