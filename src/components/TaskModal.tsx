import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Modal } from './Modal';
import { Button } from './Button';
import { Input } from './Input';
import { TextArea } from './TextArea';
import { Select } from './Select';
import type { Task, CreateTaskRequest, TaskStatus, TaskPriority } from '../types';
import { validateTitle } from '../utils/validation';

interface TaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    task?: Task | null;
    onSubmit: (data: CreateTaskRequest) => Promise<void>;
    assignees: Array<{ id: string; name: string; email: string }>;
}

export function TaskModal({ isOpen, onClose, task, onSubmit, assignees }: TaskModalProps) {
    const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm<CreateTaskRequest>({
        defaultValues: {
            title: '',
            description: '',
            status: 'todo',
            priority: 'medium',
            assignee: '',
            dueDate: null,
        },
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (task) {
            reset({
                title: task.title,
                description: task.description,
                status: task.status,
                priority: task.priority,
                assignee: task.assignee,
                dueDate: task.dueDate,
            });
        } else {
            reset({
                title: '',
                description: '',
                status: 'todo',
                priority: 'medium',
                assignee: '',
                dueDate: null,
            });
        }
    }, [task, reset]);

    const onSubmitHandler = async (data: CreateTaskRequest) => {
        const error = validateTitle(data.title);
        if (error) {
            alert(error);
            return;
        }

        try {
            setIsSubmitting(true);
            await onSubmit(data);
            onClose();
            reset();
        } catch (error) {
            console.error('Failed to save task:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={task ? 'Edit Task' : 'Create New Task'}
            size="lg"
        >
            <form onSubmit={handleSubmit(onSubmitHandler)} className="space-y-4">
                <Input
                    label="Title"
                    placeholder="Task title"
                    error={errors.title?.message}
                    {...register('title', {
                        required: 'Title is required',
                        minLength: { value: 1, message: 'Title is required' },
                        maxLength: { value: 100, message: 'Title must be less than 100 characters' },
                    })}
                />

                <TextArea
                    label="Description"
                    placeholder="Task description"
                    rows={3}
                    error={errors.description?.message}
                    {...register('description')}
                />

                <Select
                    label="Status"
                    options={[
                        { value: 'todo', label: 'To Do' },
                        { value: 'in_progress', label: 'In Progress' },
                        { value: 'done', label: 'Done' },
                    ]}
                    error={errors.status?.message}
                    {...register('status')}
                />

                <Select
                    label="Priority"
                    options={[
                        { value: 'low', label: 'Low' },
                        { value: 'medium', label: 'Medium' },
                        { value: 'high', label: 'High' },
                    ]}
                    error={errors.priority?.message}
                    {...register('priority')}
                />

                <Select
                    label="Assignee"
                    options={assignees.map((user) => ({
                        value: user.id,
                        label: user.name,
                    }))}
                    error={errors.assignee?.message}
                    {...register('assignee', { required: 'Please select an assignee' })}
                />

                <Input
                    label="Due Date"
                    type="date"
                    error={errors.dueDate?.message}
                    {...register('dueDate')}
                />

                <div className="flex gap-2 justify-end pt-4">
                    <Button variant="secondary" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button variant="primary" type="submit" isLoading={isSubmitting}>
                        {task ? 'Update Task' : 'Create Task'}
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
