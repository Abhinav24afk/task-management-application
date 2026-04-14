import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProjects } from '../hooks/useProjects';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { TextArea } from '../components/TextArea';
import { Modal } from '../components/Modal';
import { Alert } from '../components/Alert';
import { Loading, TaskSkeleton } from '../components/Loading';
import { Navbar } from '../components/Navbar';
import type { CreateProjectRequest } from '../types';

export function ProjectsPage() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { projects, loading, error, fetchProjects, createProject, clearError } = useProjects();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ name: '', description: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formErrors, setFormErrors] = useState({ name: '', description: '' });

    useEffect(() => {
        fetchProjects();
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setFormErrors((prev) => ({ ...prev, [name]: '' }));
    };

    const handleCreateProject = async (e: React.FormEvent) => {
        e.preventDefault();

        let hasErrors = false;
        const errors = { name: '', description: '' };

        if (!formData.name.trim()) {
            errors.name = 'Project name is required';
            hasErrors = true;
        }

        if (!formData.description.trim()) {
            errors.description = 'Description is required';
            hasErrors = true;
        }

        if (hasErrors) {
            setFormErrors(errors);
            return;
        }

        try {
            setIsSubmitting(true);
            await createProject(formData as CreateProjectRequest);
            setFormData({ name: '', description: '' });
            setIsModalOpen(false);
        } catch (error) {
            console.error('Failed to create project:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading) return <Loading />;

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Projects</h1>
                    <p className="text-gray-600">Manage your projects and tasks</p>
                </div>

                {error && (
                    <Alert type="error" message={error} onClose={clearError} />
                )}

                <Button
                    variant="primary"
                    onClick={() => setIsModalOpen(true)}
                    className="mb-6"
                >
                    + Create Project
                </Button>

                {projects.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
                        <p className="text-gray-600 text-lg mb-4">No projects yet</p>
                        <p className="text-gray-500 mb-6">Create your first project to get started</p>
                        <Button
                            variant="primary"
                            onClick={() => setIsModalOpen(true)}
                        >
                            Create First Project
                        </Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project) => (
                            <div
                                key={project.id}
                                onClick={() => navigate(`/projects/${project.id}`)}
                                className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer h-full"
                            >
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    {project.name}
                                </h3>
                                <p className="text-gray-600 mb-4 line-clamp-2">
                                    {project.description}
                                </p>
                                <div className="text-xs text-gray-500">
                                    Created by: {project.createdBy === user?.id ? 'You' : project.createdBy}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setFormData({ name: '', description: '' });
                    setFormErrors({ name: '', description: '' });
                }}
                title="Create New Project"
            >
                <form onSubmit={handleCreateProject} className="space-y-4">
                    <Input
                        label="Project Name"
                        name="name"
                        placeholder="e.g., Website Redesign"
                        value={formData.name}
                        onChange={handleInputChange}
                        error={formErrors.name}
                        autoFocus
                    />

                    <TextArea
                        label="Description"
                        name="description"
                        placeholder="Describe your project..."
                        rows={4}
                        value={formData.description}
                        onChange={handleInputChange}
                        error={formErrors.description}
                    />

                    <div className="flex gap-2 justify-end pt-4">
                        <Button
                            variant="secondary"
                            onClick={() => {
                                setIsModalOpen(false);
                                setFormData({ name: '', description: '' });
                            }}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            type="submit"
                            isLoading={isSubmitting}
                        >
                            Create Project
                        </Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
