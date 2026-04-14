import { useState, useCallback } from 'react';
import api from '../api/client';
import type { Task, CreateTaskRequest, UpdateTaskRequest } from '../types';

interface UseTasksReturn {
    tasks: Task[];
    loading: boolean;
    error: string | null;
    fetchTasks: (projectId: string) => Promise<void>;
    createTask: (projectId: string, data: CreateTaskRequest) => Promise<Task>;
    updateTask: (projectId: string, taskId: string, data: UpdateTaskRequest) => Promise<Task>;
    deleteTask: (projectId: string, taskId: string) => Promise<void>;
    clearError: () => void;
}

export function useTasks(): UseTasksReturn {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchTasks = useCallback(async (projectId: string) => {
        try {
            setLoading(true);
            setError(null);
            const response = await api.get<Task[]>(`/projects/${projectId}/tasks`);
            setTasks(response.data);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || 'Failed to fetch tasks';
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    }, []);

    const createTask = useCallback(
        async (projectId: string, data: CreateTaskRequest): Promise<Task> => {
            try {
                setError(null);
                const response = await api.post<Task>(
                    `/projects/${projectId}/tasks`,
                    data
                );
                setTasks((prev) => [...prev, response.data]);
                return response.data;
            } catch (err: any) {
                const errorMessage = err.response?.data?.message || 'Failed to create task';
                setError(errorMessage);
                throw err;
            }
        },
        []
    );

    const updateTask = useCallback(
        async (projectId: string, taskId: string, data: UpdateTaskRequest): Promise<Task> => {
            try {
                setError(null);
                const response = await api.patch<Task>(
                    `/projects/${projectId}/tasks/${taskId}`,
                    data
                );
                setTasks((prev) =>
                    prev.map((t) => (t.id === taskId ? response.data : t))
                );
                return response.data;
            } catch (err: any) {
                const errorMessage = err.response?.data?.message || 'Failed to update task';
                setError(errorMessage);
                throw err;
            }
        },
        []
    );

    const deleteTask = useCallback(
        async (projectId: string, taskId: string) => {
            try {
                setError(null);
                await api.delete(`/projects/${projectId}/tasks/${taskId}`);
                setTasks((prev) => prev.filter((t) => t.id !== taskId));
            } catch (err: any) {
                const errorMessage = err.response?.data?.message || 'Failed to delete task';
                setError(errorMessage);
                throw err;
            }
        },
        []
    );

    const clearError = useCallback(() => {
        setError(null);
    }, []);

    return {
        tasks,
        loading,
        error,
        fetchTasks,
        createTask,
        updateTask,
        deleteTask,
        clearError,
    };
}
