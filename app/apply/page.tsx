// File: app/apply/page.tsx
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Label } from '../../components/ui/Label';
import { Progress } from '../../components/ui/Progress';
import { applicationSchema } from '../../lib/validators';

type FormData = z.infer<typeof applicationSchema>;

const steps = ['Personal', 'Employment & Income', 'Banking', 'Documents', 'Disclosures & Consent', 'Review & Submit'];

export default function ApplyPage() {
    const methods = useForm<FormData>({
        resolver: zodResolver(applicationSchema),
    });
    const [currentStep, setCurrentStep] = useState(0);

    const onSubmit = (data: FormData) => {
        console.log('Application data:', data);
        // Submit to API
    };

    const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

    const renderStep = () => {
        switch (currentStep) {
            case 0: // Personal
                return (
                    <>
                        <Label htmlFor="dob">DOB</Label>
                        <Input id="dob" type="date" {...methods.register('dob')} />
                        {/* Other fields: nationality, address, city, postal, idType, idNumber, expiry, nib */}
                    </>
                );
            case 1: // Employment & Income
                return (
                    <>
                        <Label htmlFor="employer">Employer</Label>
                        <Input id="employer" {...methods.register('employer')} />
                        {/* Job title, start date, pay frequency, net monthly income, secondaryIncome */}
                    </>
                );
            case 2: // Banking
                return (
                    <>
                        <Label htmlFor="bankName">Bank Name</Label>
                        <Input id="bankName" {...methods.register('bankName')} />
                        {/* Account type, last4, preferredDisbursement, repaymentMethod */}
                    </>
                );
            case 3: // Documents
                return (
                    <>
                        <Label htmlFor="idUpload">Government ID</Label>
                        <Input id="idUpload" type="file" {...methods.register('idUpload')} />
                        {/* Payslips, proofOfAddress */}
                    </>
                );
            case 4: // Disclosures & Consent
                return (
                    <>
                        <Label>
                            <Input type="checkbox" {...methods.register('consentCredit')} />
                            Consent to credit checks
                        </Label>
                        {/* Other consents */}
                    </>
                );
            case 5: // Review & Submit
                return (
                    <>
                        <p>Summary: Amount, Term, Estimated Cost</p>
                        <Button type="submit">Submit Application</Button>
                    </>
                );
        }
    };

    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold mb-6">Start Your Application</h1>
            <Progress value={(currentStep / (steps.length - 1)) * 100} />
            <FormProvider {...methods}>
                <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-4">
                    {renderStep()}
                    <div className="flex justify-between">
                        <Button type="button" onClick={prevStep} disabled={currentStep === 0}>Previous</Button>
                        <Button type="button" onClick={nextStep} disabled={currentStep === steps.length - 1}>Next</Button>
                    </div>
                </form>
            </FormProvider>
        </div>
    );
}