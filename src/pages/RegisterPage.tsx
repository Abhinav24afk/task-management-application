import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Alert } from '../components/Alert';
import { validateEmail, validatePassword, validateName } from '../utils/validation';

export function RegisterPage() {
    const navigate = useNavigate();
    const { register: registerUser, error, clearError } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [formErrors, setFormErrors] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setFormErrors((prev) => ({ ...prev, [name]: '' }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        clearError();


        let hasErrors = false;
        const errors = { name: '', email: '', password: '', confirmPassword: '' };

        const nameError = validateName(formData.name);
        if (nameError) {
            errors.name = nameError;
            hasErrors = true;
        }

        if (!validateEmail(formData.email)) {
            errors.email = 'Please enter a valid email';
            hasErrors = true;
        }

        const passwordError = validatePassword(formData.password);
        if (passwordError) {
            errors.password = passwordError;
            hasErrors = true;
        }

        if (formData.password !== formData.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
            hasErrors = true;
        }

        if (hasErrors) {
            setFormErrors(errors);
            return;
        }

        try {
            setIsSubmitting(true);
            await registerUser({
                name: formData.name,
                email: formData.email,
                password: formData.password,
            });
            navigate('/projects');
        } catch (error) {

        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
                <div className="mb-8 text-center">
                    <div className="text-4xl font-bold text-blue-600 mb-2">✓</div>
                    <h1 className="text-3xl font-bold text-gray-900">Task Manager</h1>
                    <p className="text-gray-600 mt-2">Create your account</p>
                </div>

                {error && (
                    <Alert type="error" message={error} onClose={clearError} />
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Full Name"
                        type="text"
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        error={formErrors.name}
                        autoFocus
                    />

                    <Input
                        label="Email"
                        type="email"
                        name="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        error={formErrors.email}
                    />

                    <Input
                        label="Password"
                        type="password"
                        name="password"
                        placeholder="At least 6 characters"
                        value={formData.password}
                        onChange={handleChange}
                        error={formErrors.password}
                    />

                    <Input
                        label="Confirm Password"
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        error={formErrors.confirmPassword}
                    />

                    <Button
                        type="submit"
                        variant="primary"
                        isLoading={isSubmitting}
                        className="w-full"
                    >
                        Create Account
                    </Button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-gray-600">
                        Already have an account?{' '}
                        <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
