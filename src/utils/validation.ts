export function validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

export function validatePassword(password: string): string | null {
    if (password.length < 6) {
        return 'Password must be at least 6 characters';
    }
    return null;
}

export function validateName(name: string): string | null {
    if (name.trim().length < 2) {
        return 'Name must be at least 2 characters';
    }
    return null;
}

export function validateTitle(title: string): string | null {
    if (title.trim().length === 0) {
        return 'Title is required';
    }
    if (title.length > 100) {
        return 'Title must be less than 100 characters';
    }
    return null;
}

export function formatDate(dateString: string | null): string {
    if (!dateString) return 'No date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
}

export function formatDateTime(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
}

export function getPriorityColor(priority: string): string {
    switch (priority) {
        case 'high':
            return 'text-red-600 bg-red-100';
        case 'medium':
            return 'text-yellow-600 bg-yellow-100';
        case 'low':
            return 'text-green-600 bg-green-100';
        default:
            return 'text-gray-600 bg-gray-100';
    }
}

export function getStatusColor(status: string): string {
    switch (status) {
        case 'done':
            return 'text-green-600 bg-green-100';
        case 'in_progress':
            return 'text-blue-600 bg-blue-100';
        case 'todo':
            return 'text-gray-600 bg-gray-100';
        default:
            return 'text-gray-600 bg-gray-100';
    }
}

export function getStatusLabel(status: string): string {
    switch (status) {
        case 'in_progress':
            return 'In Progress';
        default:
            return status.charAt(0).toUpperCase() + status.slice(1);
    }
}
