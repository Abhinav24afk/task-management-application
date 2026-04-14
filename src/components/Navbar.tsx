import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Button } from './Button';

export function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav className="bg-white border-b shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/projects" className="flex items-center gap-2">
                        <div className="text-2xl font-bold text-blue-600">✓</div>
                        <span className="text-xl font-bold text-gray-900">Task Manager</span>
                    </Link>

                    <div className="flex items-center gap-4">
                        {user && (
                            <>
                                <div className="text-sm">
                                    <p className="font-semibold text-gray-900">{user.name}</p>
                                    <p className="text-gray-500">{user.email}</p>
                                </div>
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    onClick={logout}
                                >
                                    Logout
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
