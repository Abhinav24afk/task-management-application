import { useState, useCallback } from 'react';
import api from '../api/client';
import type { Project, CreateProjectRequest } from '../types';

interface UseProjectsReturn {
    projects: Project[];
    loading: boolean;
    error: string | null;
    fetchProjects: () => Promise<void>;
    createProject: (data: CreateProjectRequest) => Promise<Project>;
    getProject: (projectId: string) => Promise<Project>;
    clearError: () => void;
}

export function useProjects(): UseProjectsReturn {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchProjects = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await api.get<Project[]>('/projects');
            setProjects(response.data);
        } catch (err: any) {
            const errorMessage = err.response?.data?.message || 'Failed to fetch projects';
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    }, []);

    const createProject = useCallback(
        async (data: CreateProjectRequest): Promise<Project> => {
            try {
                setError(null);
                const response = await api.post<Project>('/projects', data);
                setProjects((prev) => [...prev, response.data]);
                return response.data;
            } catch (err: any) {
                const errorMessage = err.response?.data?.message || 'Failed to create project';
                setError(errorMessage);
                throw err;
            }
        },
        []
    );

    const getProject = useCallback(
        async (projectId: string): Promise<Project> => {
            try {
                setError(null);
                const response = await api.get<Project>(`/projects/${projectId}`);
                return response.data;
            } catch (err: any) {
                const errorMessage = err.response?.data?.message || 'Failed to fetch project';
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
        projects,
        loading,
        error,
        fetchProjects,
        createProject,
        getProject,
        clearError,
    };
}
