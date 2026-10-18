import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Register } from '@/components/auth/Register';
import { FieldSelection } from '@/components/auth/FieldSelection';
import { ProfileSetup } from '@/components/auth/ProfileSetup';
import FloatingThemeToggle from '@/components/FloatingThemeToggle';
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router';
import { v4 as uuidv4 } from "uuid"

// 1. Define the initial state shape
const INITIAL_DATA = {
    email: '',
    password: '',
    selectedFields: [] as string[],
    avatar: null as string | null,
    fullName: '',
    username: '',
    bio: '',
    expertiseTags: [] as string[],
};
export type IRegisterFormData = typeof INITIAL_DATA;
export default function RegisterPage() {
    const [step, setStep] = useState(1);
    const { login } = useAuth()
    const navigate = useNavigate()
    // 2. Centralized State
    const [formData, setFormData] = useState(INITIAL_DATA);

    // 3. Helper to update state from children
    const updateFormData = (fields: Partial<IRegisterFormData>) => {
        setFormData(prev => ({ ...prev, ...fields }));
    };

    const handleComplete = () => {
        const user = {
            id: uuidv4(), // temporary, backend will replace
            name: formData.fullName,
            email: formData.email,
            avatar: formData.avatar ?? undefined,
            bio: formData.bio,
            fields: formData.selectedFields,
            rank: 1200,
            badges: ["newcomer"],
            debatesWon: 0,
            reputation: 0,
        }

        console.log("Final User:", user)

        // here call the api to create the user and maintain the user auth
        login(user)
        // navigate to dashboard when the api response succeded 
        navigate('/dashboard')
    }


    return (
        <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-teal-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
            {/* Theme Toggle */}
            <FloatingThemeToggle />

            <div className="container mx-auto px-4 py-12 max-w-4xl">
                {/* Logo & Progress */}
                <div className="text-center mb-12">
                    <h1 className="text-slate-900 dark:text-white mb-2">
                        <span className="text-blue-600 dark:text-blue-400">Argue</span>Point
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400">AI-Powered Debate Platform</p>

                    {/* Progress Indicator */}
                    <div className="flex justify-center items-center gap-2 mt-8">
                        {[1, 2, 3].map((s) => (
                            <div key={s} className="flex items-center">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${step >= s
                                    ? 'bg-blue-600 dark:bg-blue-500 text-white'
                                    : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                                    }`}>
                                    {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
                                </div>
                                {s < 3 && (
                                    <div className={`w-16 h-1 ${step > s ? 'bg-blue-600 dark:bg-blue-500' : 'bg-slate-200 dark:bg-slate-800'
                                        }`} />
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Step 1: Registration */}
                {step === 1 && (
                    <Register
                        onNext={() => setStep(2)}
                        data={formData}
                        updateData={updateFormData}
                    />
                )}

                {/* Step 2: Field Selection */}
                {step === 2 && (
                    <FieldSelection
                        data={formData}
                        updateData={updateFormData}
                        onNext={() => setStep(3)}
                        onBack={() => setStep(1)}
                    />
                )}

                {/* Step 3: Profile Setup */}
                {step === 3 && (
                    <ProfileSetup
                        data={formData}
                        updateData={updateFormData}
                        onComplete={handleComplete}
                        onBack={() => setStep(2)}
                    />
                )}
            </div>
        </div>
    );
}
