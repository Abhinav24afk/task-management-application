import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks';
import { useProjects } from '../hooks/useProjects';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Alert } from '../components/Alert';
import { TaskCard } from '../components/TaskCard';
import { TaskModal } from '../components/TaskModal';
import { Loading, TaskSkeleton } from '../components/Loading';
import { Navbar } from '../components/Navbar';
import type { Task, TaskStatus, CreateTaskRequest, TaskPriority } from '../types';
import api from '../api/client';

export function ProjectDetailPage() {
    const { projectId } = useParams<{ projectId: string }>();
    const navigate = useNavigate();
    const { getProject, clearError: clearProjectError } = useProjects();
    const { tasks, loading, error, fetchTasks, createTask, updateTask, deleteTask, clearError } = useTasks();

    const [project, setProject] = useState<any>(null);
    const [projectLoading, setProjectLoading] = useState(true);
    const [projectError, setProjectError] = useState<string | null>(null);
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);
    const [statusFilter, setStatusFilter] = useState<TaskStatus | 'all'>('all');
    const [assigneeFilter, setAssigneeFilter] = useState('all');
    const [assignees, setAssignees] = useState<Array<{ id: string; name: string; email: string }>>([]);

    useEffect(() => {
        const loadData = async () => {
            if (!projectId) return;

            try {
                setProjectLoading(true);
                const projectData = await getProject(projectId);
                setProject(projectData);

                await fetchTasks(projectId);


                const response = await api.get<Array<{ id: string; name: string; email: string }>>('/users');
                setAssignees(response.data);
            } catch (err: any) {
                setProjectError(err.response?.data?.message || 'Failed to load project');
            } finally {
                setProjectLoading(false);
            }
        };

        loadData();
    }, [projectId]);

    const handleTaskSubmit = async (data: CreateTaskRequest) => {
        if (!projectId) return;

        try {
            if (selectedTask) {
                await updateTask(projectId, selectedTask.id, data);
            } else {
                await createTask(projectId, data);
            }
            setSelectedTask(null);
        } catch (error) {
            console.error('Failed to save task:', error);
        }
    };

    const handleStatusChange = async (taskId: string, newStatus: TaskStatus) => {
        if (!projectId) return;

        const taskToUpdate = tasks.find((t) => t.id === taskId);
        if (!taskToUpdate) return;

        try {

            const previousTasks = tasks;
            const updatedTasks = tasks.map((t) =>
                t.id === taskId ? { ...t, status: newStatus } : t
            );


            await updateTask(projectId, taskId, { status: newStatus });
        } catch (error) {
            console.error('Failed to update task status:', error);
        }
    };

    const handleDeleteTask = async (taskId: string) => {
        if (!projectId) return;

        if (!window.confirm('Are you sure you want to delete this task?')) {
            return;
        }

        try {
            await deleteTask(projectId, taskId);
        } catch (error) {
            console.error('Failed to delete task:', error);
        }
    };

    const filteredTasks = tasks.filter((task) => {
        if (statusFilter !== 'all' && task.status !== statusFilter) {
            return false;
        }
        if (assigneeFilter !== 'all' && task.assignee !== assigneeFilter) {
            return false;
        }
        return true;
    });

    const tasksByStatus = {
        todo: filteredTasks.filter((t) => t.status === 'todo'),
        in_progress: filteredTasks.filter((t) => t.status === 'in_progress'),
        done: filteredTasks.filter((t) => t.status === 'done'),
    };

    if (projectLoading) return <Loading />;

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {projectError && (
                    <Alert type="error" message={projectError} />
                )}

                {project && (
                    <>
                        <div className="mb-8 flex items-center gap-4">
                            <Button
                                variant="ghost"
                                onClick={() => navigate('/projects')}
                            >
                                ← Back
                            </Button>
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">{project.name}</h1>
                                <p className="text-gray-600 mt-2">{project.description}</p>
                            </div>
                        </div>

                        {error && (
                            <Alert type="error" message={error} onClose={clearError} />
                        )}

                        {/* Filters and Create Button */}
                        <div className="bg-white rounded-lg shadow p-6 mb-6">
                            <div className="flex flex-col md:flex-row gap-4 items-start md:items-end">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Filter by Status
                                    </label>
                                    <select
                                        value={statusFilter}
                                        onChange={(e) => setStatusFilter(e.target.value as TaskStatus | 'all')}
                                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="all">All Statuses</option>
                                        <option value="todo">To Do</option>
                                        <option value="in_progress">In Progress</option>
                                        <option value="done">Done</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Filter by Assignee
                                    </label>
                                    <select
                                        value={assigneeFilter}
                                        onChange={(e) => setAssigneeFilter(e.target.value)}
                                        className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    >
                                        <option value="all">All Assignees</option>
                                        {assignees.map((user) => (
                                            <option key={user.id} value={user.id}>
                                                {user.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <Button
                                    variant="primary"
                                    onClick={() => {
                                        setSelectedTask(null);
                                        setIsTaskModalOpen(true);
                                    }}
                                >
                                    + Create Task
                                </Button>
                            </div>

                            <div className="mt-4 text-sm text-gray-600">
                                Total: {filteredTasks.length} tasks
                                {statusFilter !== 'all' && ` (filtered)`}
                            </div>
                        </div>


                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                            <div className="bg-white rounded-lg p-6">
                                <div className="flex items-center justify-between mb-4 pb-4 border-b">
                                    <h2 className="text-lg font-bold text-gray-900">To Do</h2>
                                    <span className="bg-gray-200 text-gray-800 text-xs font-semibold px-3 py-1 rounded-full">
                                        {tasksByStatus.todo.length}
                                    </span>
                                </div>
                                {loading ? (
                                    <div className="space-y-3">
                                        <TaskSkeleton />
                                        <TaskSkeleton />
                                    </div>
                                ) : tasksByStatus.todo.length === 0 ? (
                                    <p className="text-gray-500 text-center py-8">No tasks</p>
                                ) : (
                                    <div className="space-y-3">
                                        {tasksByStatus.todo.map((task) => (
                                            <TaskCard
                                                key={task.id}
                                                task={task}
                                                onEdit={(t) => {
                                                    setSelectedTask(t);
                                                    setIsTaskModalOpen(true);
                                                }}
                                                onStatusChange={handleStatusChange}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>


                            <div className="bg-white rounded-lg p-6">
                                <div className="flex items-center justify-between mb-4 pb-4 border-b">
                                    <h2 className="text-lg font-bold text-gray-900">In Progress</h2>
                                    <span className="bg-blue-200 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                                        {tasksByStatus.in_progress.length}
                                    </span>
                                </div>
                                {loading ? (
                                    <div className="space-y-3">
                                        <TaskSkeleton />
                                        <TaskSkeleton />
                                    </div>
                                ) : tasksByStatus.in_progress.length === 0 ? (
                                    <p className="text-gray-500 text-center py-8">No tasks</p>
                                ) : (
                                    <div className="space-y-3">
                                        {tasksByStatus.in_progress.map((task) => (
                                            <TaskCard
                                                key={task.id}
                                                task={task}
                                                onEdit={(t) => {
                                                    setSelectedTask(t);
                                                    setIsTaskModalOpen(true);
                                                }}
                                                onStatusChange={handleStatusChange}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>


                            <div className="bg-white rounded-lg p-6">
                                <div className="flex items-center justify-between mb-4 pb-4 border-b">
                                    <h2 className="text-lg font-bold text-gray-900">Done</h2>
                                    <span className="bg-green-200 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
                                        {tasksByStatus.done.length}
                                    </span>
                                </div>
                                {loading ? (
                                    <div className="space-y-3">
                                        <TaskSkeleton />
                                        <TaskSkeleton />
                                    </div>
                                ) : tasksByStatus.done.length === 0 ? (
                                    <p className="text-gray-500 text-center py-8">No tasks</p>
                                ) : (
                                    <div className="space-y-3">
                                        {tasksByStatus.done.map((task) => (
                                            <TaskCard
                                                key={task.id}
                                                task={task}
                                                onEdit={(t) => {
                                                    setSelectedTask(t);
                                                    setIsTaskModalOpen(true);
                                                }}
                                                onStatusChange={handleStatusChange}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                )}
            </div>

            <TaskModal
                isOpen={isTaskModalOpen}
                onClose={() => {
                    setIsTaskModalOpen(false);
                    setSelectedTask(null);
                }}
                task={selectedTask}
                onSubmit={handleTaskSubmit}
                assignees={assignees}
            />
        </div>
    );
}
