import type { Task, TaskStatus } from '../types';
import { formatDate, getStatusColor, getPriorityColor, getStatusLabel } from '../utils/validation';
import { Button } from './Button';

interface TaskCardProps {
    task: Task;
    onEdit: (task: Task) => void;
    onStatusChange: (taskId: string, newStatus: TaskStatus) => Promise<void>;
}

export function TaskCard({ task, onEdit, onStatusChange }: TaskCardProps) {
    const handleStatusChange = async (newStatus: TaskStatus) => {
        try {
            await onStatusChange(task.id, newStatus);
        } catch (error) {
            console.error('Failed to update task status:', error);
        }
    };

    return (
        <div className="border rounded-lg p-4 bg-white hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                </div>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEdit(task)}
                >
                    Edit
                </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                        {getStatusLabel(task.status)}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                        {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                    </span>
                </div>

                <div className="flex gap-2 text-sm">
                    <span className="text-gray-600">
                        Due: <span className="font-medium">{formatDate(task.dueDate)}</span>
                    </span>
                </div>
            </div>

            {task.status !== 'done' && (
                <div className="mt-3 pt-3 border-t">
                    <select
                        value={task.status}
                        onChange={(e) => handleStatusChange(e.target.value as TaskStatus)}
                        className="text-sm px-2 py-1 border border-gray-300 rounded hover:bg-gray-50"
                    >
                        <option value="todo">To Do</option>
                        <option value="in_progress">In Progress</option>
                        <option value="done">Done</option>
                    </select>
                </div>
            )}
        </div>
    );
}
