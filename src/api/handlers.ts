import { http, HttpResponse } from 'msw';
import type { AuthResponse, User, Project, Task } from '../types';


const mockUsers: Record<string, { email: string; password: string; name: string; id: string }> = {
    'user1': {
        id: 'user-1',
        email: 'john@example.com',
        password: 'password123',
        name: 'John Doe',
    },
    'user2': {
        id: 'user-2',
        email: 'jane@example.com',
        password: 'password123',
        name: 'Jane Smith',
    },
};


const mockProjects: Record<string, Project> = {
    'proj-1': {
        id: 'proj-1',
        name: 'Website Redesign',
        description: 'Complete redesign of company website',
        createdBy: 'user-1',
        createdAt: '2024-01-15T10:00:00Z',
        updatedAt: '2024-01-15T10:00:00Z',
    },
    'proj-2': {
        id: 'proj-2',
        name: 'Mobile App MVP',
        description: 'Build MVP for mobile application',
        createdBy: 'user-1',
        createdAt: '2024-02-01T14:30:00Z',
        updatedAt: '2024-02-01T14:30:00Z',
    },
    'proj-3': {
        id: 'proj-3',
        name: 'API Integration',
        description: 'Integrate third-party APIs',
        createdBy: 'user-2',
        createdAt: '2024-02-10T09:15:00Z',
        updatedAt: '2024-02-10T09:15:00Z',
    },
};


const mockTasks: Record<string, Task> = {
    'task-1': {
        id: 'task-1',
        projectId: 'proj-1',
        title: 'Design homepage mockups',
        description: 'Create high-fidelity mockups for homepage',
        status: 'in_progress',
        priority: 'high',
        assignee: 'user-1',
        dueDate: '2024-03-15',
        createdAt: '2024-01-20T10:00:00Z',
        updatedAt: '2024-01-20T10:00:00Z',
    },
    'task-2': {
        id: 'task-2',
        projectId: 'proj-1',
        title: 'Setup development environment',
        description: 'Configure webpack and dev tools',
        status: 'done',
        priority: 'medium',
        assignee: 'user-2',
        dueDate: '2024-02-01',
        createdAt: '2024-01-20T10:00:00Z',
        updatedAt: '2024-01-20T10:00:00Z',
    },
    'task-3': {
        id: 'task-3',
        projectId: 'proj-1',
        title: 'Implement responsive design',
        description: 'Make website mobile-friendly',
        status: 'todo',
        priority: 'high',
        assignee: 'user-1',
        dueDate: '2024-03-20',
        createdAt: '2024-01-20T10:00:00Z',
        updatedAt: '2024-01-20T10:00:00Z',
    },
    'task-4': {
        id: 'task-4',
        projectId: 'proj-2',
        title: 'Create user authentication flow',
        description: 'Implement login/register functionality',
        status: 'in_progress',
        priority: 'high',
        assignee: 'user-2',
        dueDate: '2024-03-10',
        createdAt: '2024-02-05T10:00:00Z',
        updatedAt: '2024-02-05T10:00:00Z',
    },
    'task-5': {
        id: 'task-5',
        projectId: 'proj-2',
        title: 'Setup database schema',
        description: 'Design and create database tables',
        status: 'todo',
        priority: 'high',
        assignee: 'user-1',
        dueDate: '2024-03-05',
        createdAt: '2024-02-05T10:00:00Z',
        updatedAt: '2024-02-05T10:00:00Z',
    },
    'task-6': {
        id: 'task-6',
        projectId: 'proj-3',
        title: 'Documentation review',
        description: 'Review and update API documentation',
        status: 'done',
        priority: 'low',
        assignee: 'user-2',
        dueDate: '2024-02-15',
        createdAt: '2024-02-12T10:00:00Z',
        updatedAt: '2024-02-12T10:00:00Z',
    },
};


function getUserFromToken(token: string): User | null {

    if (token === 'mock-token-user-1') {
        return {
            id: 'user-1',
            name: 'John Doe',
            email: 'john@example.com',
            createdAt: '2024-01-01T00:00:00Z',
        };
    }
    if (token === 'mock-token-user-2') {
        return {
            id: 'user-2',
            name: 'Jane Smith',
            email: 'jane@example.com',
            createdAt: '2024-01-01T00:00:00Z',
        };
    }
    return null;
}

export const handlers = [

    http.post('/api/auth/login', async ({ request }) => {
        const body = await request.json() as any;
        const { email, password } = body;

        const user = Object.values(mockUsers).find(
            (u) => u.email === email && u.password === password
        );

        if (!user) {
            return HttpResponse.json(
                { message: 'Invalid email or password' },
                { status: 401 }
            );
        }

        const token = user.id === 'user-1' ? 'mock-token-user-1' : 'mock-token-user-2';
        const response: AuthResponse = {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                createdAt: '2024-01-01T00:00:00Z',
            },
        };

        return HttpResponse.json(response);
    }),

    http.post('/api/auth/register', async ({ request }) => {
        const body = await request.json() as any;
        const { name, email, password } = body;


        if (Object.values(mockUsers).some((u) => u.email === email)) {
            return HttpResponse.json(
                { message: 'Email already registered' },
                { status: 400 }
            );
        }

        const newUserId = `user-${Object.keys(mockUsers).length + 1}`;
        mockUsers[newUserId] = {
            id: newUserId,
            email,
            password,
            name,
        };

        const token = newUserId === 'user-1' ? 'mock-token-user-1' : 'mock-token-user-2';
        const response: AuthResponse = {
            token,
            user: {
                id: newUserId,
                name,
                email,
                createdAt: new Date().toISOString(),
            },
        };

        return HttpResponse.json(response);
    }),


    http.get('/api/auth/me', ({ request }) => {
        const token = request.headers.get('authorization')?.replace('Bearer ', '');
        const user = token ? getUserFromToken(token) : null;

        if (!user) {
            return HttpResponse.json(
                { message: 'Unauthorized' },
                { status: 401 }
            );
        }

        return HttpResponse.json(user);
    }),


    http.get('/api/projects', ({ request }) => {
        const token = request.headers.get('authorization')?.replace('Bearer ', '');
        const user = token ? getUserFromToken(token) : null;

        if (!user) {
            return HttpResponse.json(
                { message: 'Unauthorized' },
                { status: 401 }
            );
        }

        const projects = Object.values(mockProjects);
        return HttpResponse.json(projects);
    }),

    http.post('/api/projects', async ({ request }) => {
        const token = request.headers.get('authorization')?.replace('Bearer ', '');
        const user = token ? getUserFromToken(token) : null;

        if (!user) {
            return HttpResponse.json(
                { message: 'Unauthorized' },
                { status: 401 }
            );
        }

        const body = await request.json() as any;
        const newProject: Project = {
            id: `proj-${Object.keys(mockProjects).length + 1}`,
            name: body.name,
            description: body.description,
            createdBy: user.id,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        mockProjects[newProject.id] = newProject;
        return HttpResponse.json(newProject, { status: 201 });
    }),

    http.get('/api/projects/:projectId', ({ params }) => {
        const project = mockProjects[params.projectId as string];
        if (!project) {
            return HttpResponse.json(
                { message: 'Project not found' },
                { status: 404 }
            );
        }
        return HttpResponse.json(project);
    }),


    http.get('/api/projects/:projectId/tasks', ({ params }) => {
        const tasks = Object.values(mockTasks).filter(
            (t) => t.projectId === params.projectId
        );
        return HttpResponse.json(tasks);
    }),

    http.post('/api/projects/:projectId/tasks', async ({ request, params }) => {
        const body = await request.json() as any;
        const newTask: Task = {
            id: `task-${Object.keys(mockTasks).length + 1}`,
            projectId: params.projectId as string,
            title: body.title,
            description: body.description,
            status: body.status,
            priority: body.priority,
            assignee: body.assignee,
            dueDate: body.dueDate,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        mockTasks[newTask.id] = newTask;
        return HttpResponse.json(newTask, { status: 201 });
    }),

    http.patch('/api/projects/:projectId/tasks/:taskId', async ({ request, params }) => {
        const task = mockTasks[params.taskId as string];
        if (!task) {
            return HttpResponse.json(
                { message: 'Task not found' },
                { status: 404 }
            );
        }

        const body = await request.json() as any;
        const updatedTask = {
            ...task,
            ...body,
            updatedAt: new Date().toISOString(),
        };

        mockTasks[task.id] = updatedTask;
        return HttpResponse.json(updatedTask);
    }),

    http.delete('/api/projects/:projectId/tasks/:taskId', ({ params }) => {
        const taskId = params.taskId as string;
        if (!mockTasks[taskId]) {
            return HttpResponse.json(
                { message: 'Task not found' },
                { status: 404 }
            );
        }

        delete mockTasks[taskId];
        return HttpResponse.json({ success: true });
    }),


    http.get('/api/users', () => {
        const users = Object.values(mockUsers).map((u) => ({
            id: u.id,
            name: u.name,
            email: u.email,
        }));
        return HttpResponse.json(users);
    }),
];
