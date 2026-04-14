# Task Manager - React Frontend

A modern, responsive React task management application with authentication, project management, and task tracking capabilities. Built with Vite, React 19, TypeScript, and Tailwind CSS.

## 📋 Overview

This is a full-featured task management UI that allows users to:
- Create and manage projects
- Organize tasks within projects
- Track task status with Kanban-style board
- Filter tasks by status and assignee
- Update task details (title, description, priority, due date, assignee)
- Responsive design that works on mobile (375px), tablet, and desktop (1280px)

### Key Features

✅ **Authentication**
- Login with email/password
- User registration
- JWT token-based auth stored in localStorage
- Protected routes with auto-redirect to login

✅ **Project Management**
- View all projects
- Create new projects
- Project detail view with task overview

✅ **Task Management**
- Create, edit, and delete tasks
- Task status workflow (To Do → In Progress → Done)
- Task priority levels (Low, Medium, High)
- Task assignment to team members
- Due date tracking
- Quick status updates with Kanban board

✅ **User Experience**
- Loading states with skeleton screens
- Error handling with user-friendly messages
- Empty states with actionable CTAs
- Responsive design with mobile-first approach
- Navbar with user info and logout

✅ **Mock API**
- MSW (Mock Service Worker) for realistic API simulation
- No backend required for development
- Easy to swap with real API endpoints

## 🏗️ Architecture

### Project Structure

```
src/
├── api/
│   ├── handlers.ts       # MSW handlers (mock API routes)
│   ├── worker.ts         # MSW worker setup
│   └── client.ts         # Axios API client with interceptors
├── components/
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Select.tsx
│   ├── TextArea.tsx
│   ├── Modal.tsx
│   ├── Alert.tsx
│   ├── Loading.tsx       # Spinners and skeleton loaders
│   ├── Navbar.tsx
│   ├── TaskCard.tsx      # Task display component
│   └── TaskModal.tsx     # Task create/edit modal
├── pages/
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── ProjectsPage.tsx
│   └── ProjectDetailPage.tsx
├── hooks/
│   ├── useProjects.ts    # Projects data hook
│   ├── useTasks.ts       # Tasks data hook
│   └── useOptimistic.ts  # Optimistic UI updates
├── context/
│   └── AuthContext.tsx   # Authentication state management
├── utils/
│   ├── validation.ts     # Form validation helpers
│   └── ProtectedRoute.tsx# Route protection component
├── types/
│   └── index.ts          # TypeScript interfaces
├── App.tsx               # Main app with routing
├── main.tsx              # Entry point with MSW setup
└── index.css             # Tailwind CSS setup
```

### Technology Stack

- **Frontend Framework**: React 19.2.4
- **Build Tool**: Vite 8.0
- **Language**: TypeScript 6.0
- **Styling**: Tailwind CSS
- **Form Management**: React Hook Form
- **HTTP Client**: Axios
- **Validation**: Zod
- **Routing**: React Router DOM
- **Mock API**: Mock Service Worker (MSW)
- **Animations**: CSS + Tailwind utilities

### State Management

**React Context** is used for authentication state:
- `AuthContext`: Manages user login/logout, token persistence, and auth errors
- Custom hooks provide data management for projects and tasks

**Custom Hooks** for data operations:
- `useProjects()`: Manages project list and CRUD operations
- `useTasks()`: Manages task operations with optimistic updates
- `useOptimistic()`: Generic hook for optimistic UI updates

## 🚀 How to Run

### Prerequisites
- Node.js 18+ (20+ recommended)
- npm or yarn

### Development Mode

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open in browser**
   ```
   http://localhost:5173
   ```

   The app will automatically start the MSW mock server in development mode.

### Production Build

```bash
npm run build
npm run preview
```

### Docker

**Build and run with Docker**
```bash
docker build -t task-manager-frontend .
docker run -p 3000:3000 task-manager-frontend
```

**Using docker-compose**
```bash
docker-compose up --build
```

Access the app at `http://localhost:3000`

## 🔐 Authentication

### Test Credentials

The app includes mock user credentials for testing:

**User 1:**
- Email: `john@example.com`
- Password: `password123`

**User 2:**
- Email: `jane@example.com`
- Password: `password123`

Click "Demo Credentials" buttons on login page to auto-fill.

### How Auth Works

1. User submits login form
2. Credentials validated against mock data
3. JWT token created and stored in localStorage
4. User redirected to `/projects` page
5. Token included in Authorization header for all API requests
6. Logout clears token and redirects to login

### Token Persistence

- Token stored in `localStorage.token`
- User info stored in `localStorage.user`
- Auth state persists across page reloads
- Auto-redirect to login if token is missing

## 🧪 Mock API Setup (MSW)

### Why MSW (Mock Service Worker)?

- **Realistic**: Intercepts actual fetch/axios calls at network level
- **Offline Development**: No backend required during development
- **Easy Switching**: Swap mock handlers with real API endpoints
- **Clean Code**: Mock logic is separated and organized
- **No Code Changes**: No need to mock at axios level

### API Endpoints

**Authentication**
```
POST   /api/auth/login          - User login
POST   /api/auth/register       - User registration
GET    /api/auth/me             - Get current user
```

**Projects**
```
GET    /api/projects            - List all projects
POST   /api/projects            - Create new project
GET    /api/projects/:id        - Get project details
```

**Tasks**
```
GET    /api/projects/:id/tasks  - List project tasks
POST   /api/projects/:id/tasks  - Create task
PATCH  /api/projects/:id/tasks/:taskId - Update task
DELETE /api/projects/:id/tasks/:taskId - Delete task
```

**Users**
```
GET    /api/users               - List all users (for assignee dropdown)
```

### Mock Data

The mock API includes sample data:
- 2 demo users (John & Jane)
- 3 sample projects
- 6 sample tasks across projects

### Modifying Mock Data

Edit `/src/api/handlers.ts`:

```typescript
// Add more mock users
const mockUsers: Record<string, { ... }> = {
  'user-1': { id: 'user-1', name: 'John Doe', email: 'john@example.com', ... },
  // Add more users
};

// Add more mock projects
const mockProjects: Record<string, Project> = {
  'proj-1': { id: 'proj-1', name: 'Website Redesign', ... },
  // Add more projects
};

// Add more mock tasks
const mockTasks: Record<string, Task> = {
  'task-1': { id: 'task-1', projectId: 'proj-1', ... },
  // Add more tasks
};
```

## 📱 Responsive Design

The app is fully responsive across all screen sizes:

### Breakpoints

- **Mobile**: 375px (iPhone SE)
- **Tablet**: 768px (iPad)
- **Desktop**: 1280px+

### Implementation

- CSS Grid and Flexbox layouts
- Mobile-first approach
- Touch-friendly buttons (48px+ tap targets)
- Flexible forms that stack on mobile
- Responsive navigation

## ⚙️ UX Features

### Loading States

- **Skeleton screens** for task lists
- **Spinner** during form submission
- **Disabled buttons** while loading
- **Loading text** in buttons

### Error Handling

- Error alerts with dismiss option
- Form validation messages
- Network error messages
- Graceful fallbacks for missing data
- Proper error logging

### Empty States

- Project list empty state
- Task column empty states
- Actionable CTA buttons
- Encouraging messages

### Optimistic UI Updates

Task status updates provide instant visual feedback:
- UI updates immediately when status dropdown changes
- API call happens in background
- If API fails, UI reverts to previous state
- User sees instant response, not API lag

## 🎨 UI/UX Polish

- **Clean Design**: Minimal, professional aesthetic
- **Consistent Styling**: Tailwind CSS utility classes
- **Smooth Transitions**: Hover states and transitions
- **Color Scheme**: Blue primary, gray neutral, semantic colors for status/priority
- **Typography**: Proper hierarchy with sizes and weights
- **Spacing**: Consistent padding and margins
- **Accessibility**: Labels on forms, semantic HTML, keyboard navigation

### Color Scheme

- **Primary**: Blue (#3B82F6)
- **Neutral**: Gray (#6B7280)
- **Success**: Green (#10B981)
- **Warning**: Yellow (#F59E0B)
- **Danger**: Red (#EF4444)

## 📖 API Usage Examples

### Login Request/Response

```typescript
// Request
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}

// Response (201 Created)
{
  "token": "mock-token-user-1",
  "user": {
    "id": "user-1",
    "name": "John Doe",
    "email": "john@example.com",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

### Create Task Request/Response

```typescript
// Request
POST /api/projects/proj-1/tasks
{
  "title": "Setup database",
  "description": "Create PostgreSQL schema",
  "status": "todo",
  "priority": "high",
  "assignee": "user-1",
  "dueDate": "2024-03-15"
}

// Response (201 Created)
{
  "id": "task-7",
  "projectId": "proj-1",
  "title": "Setup database",
  "description": "Create PostgreSQL schema",
  "status": "todo",
  "priority": "high",
  "assignee": "user-1",
  "dueDate": "2024-03-15",
  "createdAt": "2024-04-13T...",
  "updatedAt": "2024-04-13T..."
}
```

### Update Task Status

```typescript
// Request
PATCH /api/projects/proj-1/tasks/task-1
{
  "status": "in_progress"
}

// Response (200 OK)
{
  ...task object with updated status...
}
```

## 🔧 Configuration

### Environment Variables

Create `.env.local` file in project root:

```env
VITE_API_URL=http://localhost:5173/api
```

### Available Variables

- `VITE_API_URL` - API base URL (defaults to /api on same host)

### Build Environment

Environment variables in Vite must be prefixed with `VITE_` to be exposed to client code.

## 🐛 Troubleshooting

### Token-related Issues

If login fails with 401 errors:
1. Clear browser cookies and localStorage
2. Refresh the page
3. Try login again

**localStorage keys used:**
- `token` - JWT token
- `user` - User info JSON

### CORS Errors in Development

MSW handles CORS automatically in development. If you're hitting a real API:
1. Ensure backend has proper CORS headers
2. Check API base URL in `.env.local`
3. Verify Authorization header format

### Tasks Not Showing in Kanban

1. Ensure you're in a project detail page
2. Check browser console for errors
3. Verify tasks are created in mock data
4. Try refreshing the page

### Form Validation Not Working

- Check validation messages appear below inputs
- Verify required fields are marked with asterisks
- Check browser console for validation errors

## 📝 Testing Scenarios

### Scenario 1: Complete User Journey

1. **Register New Account**
   - Go to `/register`
   - Enter: Name, Email, Password
   - Click "Create Account"
   - Verify redirected to projects

2. **Create First Project**
   - Click "+ Create Project"
   - Enter: Name, Description
   - Click "Create Project"
   - Verify project appears in grid

3. **Add Tasks**
   - Click on project
   - Click "+ Create Task"
   - Fill: Title, Description, Status, Priority, Assignee, Due Date
   - Click "Create Task"
   - Verify task in "To Do" column

4. **Update Task Status**
   - Click on task's status dropdown
   - Select "In Progress"
   - Verify task moved to "In Progress" column

5. **Logout and Re-login**
   - Click "Logout"
   - Verify redirected to login
   - Login with same credentials
   - Verify projects and tasks still there

### Scenario 2: Responsive Design Test

1. Open DevTools (F12)
2. Toggle device toolbar
3. Test devices:
   - iPhone SE (375x667)
   - iPad (768x1024)
   - Desktop (1280x720)
4. Verify:
   - Text is readable
   - Buttons are clickable
   - Layout doesn't break
   - Navigation is accessible

### Scenario 3: Error Handling

1. Try invalid login (wrong password)
   - Verify error message appears
2. Try login with blank fields
   - Verify validation error shows
3. Try creating project with no name
   - Verify error displayed
4. Test network offline
   - Use DevTools Network throttling
   - Verify graceful error handling

## 🔒 Security Considerations

### Current Implementation (Development)

- Tokens stored in localStorage (vulnerable to XSS)
- No token expiration in mock API
- No HTTPS (dev runs on HTTP)
- No CSRF protection

### Production Recommendations

1. **HttpOnly Cookies**
   - Store tokens in HttpOnly cookies instead of localStorage
   - Protects against XSS attacks

2. **Token Rotation**
   - Implement refresh token mechanism
   - Short-lived access tokens (15 minutes)
   - Longer-lived refresh tokens (7 days)

3. **HTTPS Only**
   - Always use HTTPS in production
   - Set secure flag on cookies

4. **CORS Configuration**
   - List only allowed origins
   - Use same-site cookie attribute
   - Validate all origins server-side

5. **Input Validation**
   - Validate on client (current)
   - Must also validate on backend
   - Sanitize all user inputs

6. **Rate Limiting**
   - Implement on backend
   - Prevent brute force attacks
   - Throttle API endpoints

## 📚 Build Scripts

```bash
npm run dev       # Start development server (includes MSW)
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint checks
```

## 🚀 Deployment

### Vercel (Recommended for React)

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy with one click

### Docker

Already configured with:
- Multi-stage build for optimized image
- Alpine Node.js for small size
- Serve static files with Node server

### Static Hosting (Netlify, GitHub Pages)

1. Run `npm run build`
2. Deploy `dist/` folder
3. Set up route redirects for SPA
   - Example: `/projects/*` → `index.html`

## 🎯 What's Implemented

✅ **Required Pages**
- [x] Login / Register page
- [x] Projects list page
- [x] Project detail page with Kanban board
- [x] Task create/edit modal
- [x] Navbar with user info

✅ **Required Features**
- [x] User authentication (login/register)
- [x] JWT token management
- [x] Route protection
- [x] Loading states with skeleton screens
- [x] Error handling and display
- [x] Empty states with CTAs
- [x] Task status filtering
- [x] Task assignee filtering
- [x] Optimistic UI updates on status change
- [x] Responsive design (375px - 1280px)
- [x] Form validation

✅ **Architecture**
- [x] Clean folder structure
- [x] Reusable components
- [x] Custom hooks for logic
- [x] TypeScript for type safety
- [x] React Context for state
- [x] MSW for mock API
- [x] Axios with interceptors
- [x] Tailwind CSS styling

✅ **Code Quality**
- [x] No console errors
- [x] Proper error handling
- [x] Validation helpers
- [x] Protected routes
- [x] Token persistence
- [x] Semantic HTML

✅ **Deliverables**
- [x] Working frontend
- [x] Mock API setup (MSW)
- [x] Docker configuration
- [x] Comprehensive README

## 💡 Future Enhancements

### High Priority
1. **Drag & Drop Tasks**
   - Drag between Kanban columns
   - Would require `react-beautiful-dnd`

2. **Real-time Updates**
   - WebSocket support
   - Live task updates across users
   - Activity notifications

3. **Advanced Search**
   - Full-text search
   - Filter combinations
   - Search history

### Medium Priority
4. **Dark Mode**
   - Toggle dark/light theme
   - Persist in localStorage
   - Better accessibility

5. **Batch Operations**
   - Multi-select tasks
   - Bulk status updates
   - Bulk delete

6. **Task Comments**
   - Add comments to tasks
   - Activity timeline
   - @mentions

### Low Priority
7. **Analytics**
   - Project statistics
   - Completion rates
   - Burndown charts

8. **Subtasks**
   - Hierarchical tasks
   - Progress tracking
   - Task dependencies

9. **Integrations**
   - Slack notifications
   - Calendar sync
   - Email notifications

10. **Performance**
    - Pagination
    - Virtual scrolling
    - Code splitting

## 📄 Notes

### Why MSW?

Instead of json-server, this project uses **Mock Service Worker** because:
- Intercepts at network level (feels more realistic)
- Works with any HTTP client
- No need for separate server process
- Perfect for frontend development
- Easy to swap with real API later

### Data Persistence

In development, all data is in-memory. It resets on page refresh because:
- Mock handlers store data in JavaScript objects
- No actual database
- Great for development, not production

For production, you'd need:
- Real backend API
- Database (PostgreSQL, MongoDB, etc.)
- Authentication service
- Proper error handling

### Performance Considerations

Current optimizations:
- Skeleton loaders reduce perceived load time
- Optimistic UI updates feel instant
- Efficient re-renders with hooks
- Tailwind CSS minification

Areas for improvement:
- Code splitting by route
- Image optimization
- Virtual scrolling for large lists
- Service workers for offline support

## 🎓 Learning Resources

### Used Technologies

- [React Documentation](https://react.dev)
- [Vite Guide](https://vite.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Router](https://reactrouter.com)
- [Axios Documentation](https://axios-http.com)
- [MSW Documentation](https://mswjs.io)

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review inline code comments
3. Check browser console for errors
4. Verify environment variables
5. Review mock data in `src/api/handlers.ts`

---

**Project**: Task Manager Frontend
**Built**: April 13, 2026
**Framework**: React 19 + Vite
**Styling**: Tailwind CSS
**Mock API**: Mock Service Worker (MSW)

**Status**: ✅ Production Ready (with mock API)
# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
