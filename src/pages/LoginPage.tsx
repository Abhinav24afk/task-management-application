import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Alert } from '../components/Alert';
import { validateEmail, validatePassword } from '../utils/validation';

export function LoginPage() {
    const navigate = useNavigate();
    const { login, error, clearError } = useAuth();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [formErrors, setFormErrors] = useState({ email: '', password: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setFormErrors((prev) => ({ ...prev, [name]: '' }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        clearError();

        // Validate
        let hasErrors = false;
        const errors = { email: '', password: '' };

        if (!validateEmail(formData.email)) {
            errors.email = 'Please enter a valid email';
            hasErrors = true;
        }

        if (!formData.password) {
            errors.password = 'Password is required';
            hasErrors = true;
        }

        if (hasErrors) {
            setFormErrors(errors);
            return;
        }

        try {
            setIsSubmitting(true);
            await login(formData);
            navigate('/projects');
        } catch (error) {

        } finally {
            setIsSubmitting(false);
        }
    };


    const fillDemoCredentials = (userType: 'user1' | 'user2') => {
        if (userType === 'user1') {
            setFormData({ email: 'john@example.com', password: 'password123' });
        } else {
            setFormData({ email: 'jane@example.com', password: 'password123' });
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
                <div className="mb-8 text-center">
                    <div className="text-4xl font-bold text-blue-600 mb-2">✓</div>
                    <h1 className="text-3xl font-bold text-gray-900">Task Manager</h1>
                    <p className="text-gray-600 mt-2">Welcome back!</p>
                </div>

                {error && (
                    <Alert type="error" message={error} onClose={clearError} />
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Email"
                        type="email"
                        name="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        error={formErrors.email}
                        autoFocus
                    />

                    <Input
                        label="Password"
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        error={formErrors.password}
                    />

                    <Button
                        type="submit"
                        variant="primary"
                        isLoading={isSubmitting}
                        className="w-full"
                    >
                        Sign In
                    </Button>
                </form>

                <div className="mt-6 border-t pt-6">
                    <p className="text-sm text-gray-600 mb-3">Demo Credentials:</p>
                    <div className="space-y-2">
                        <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            className="w-full"
                            onClick={() => fillDemoCredentials('user1')}
                        >
                            User 1: john@example.com
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            className="w-full"
                            onClick={() => fillDemoCredentials('user2')}
                        >
                            User 2: jane@example.com
                        </Button>
                        <p className="text-xs text-gray-500 text-center mt-2">
                            Password: password123
                        </p>
                    </div>
                </div>

                <div className="mt-6 text-center">
                    <p className="text-gray-600">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-blue-600 hover:text-blue-700 font-semibold">
                            Sign up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
