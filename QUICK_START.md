# Quick Start Guide

## Getting Started (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Server will be available at: `http://localhost:5173`

### 3. Login with Demo Account
- Email: `john@example.com`
- Password: `password123`

Or use the "Demo Credentials" buttons on the login page.

## Project Features Overview

### Pages
- **Login/Register** - User authentication
- **Projects List** - View and create projects
- **Project Detail** - Kanban board with tasks
- **Task Modal** - Create and edit tasks

### Core Features
✅ JWT Authentication with localStorage
✅ Protected Routes
✅ Kanban Task Board (To Do → In Progress → Done)
✅ Task Filtering (status, assignee)
✅ Responsive Design (Mobile, Tablet, Desktop)
✅ Loading States & Skeleton Screens
✅ Error Handling
✅ Optimistic UI Updates
✅ MSW Mock API (no backend needed)

## Architecture

### State Management
- **Auth**: React Context (`AuthContext.tsx`)
- **Data**: Custom Hooks (`useProjects`, `useTasks`)
- **UI**: Component state with hooks

### API Layer
- Mock Service Worker (MSW) handles all API calls
- Axios client with interceptors
- Token auto-included in headers

### Styling
- Tailwind CSS for utilities
- Custom components for consistency
- Responsive grid/flex layouts

## File Structure

```
src/
├── api/          # API client and mock handlers
├── components/   # Reusable UI components
├── pages/        # Page components (routes)
├── hooks/        # Custom data hooks
├── context/      # React Context
├── utils/        # Helpers and utilities
└── types/        # TypeScript interfaces
```

## Development Workflow

### Creating a New Component
1. Create in `/components`
2. Use TypeScript for props
3. Use custom hooks for data
4. Style with Tailwind classes

### Adding a New API Endpoint
1. Add to `api/handlers.ts` (MSW handler)
2. Create/update hook for data fetching
3. Use in component with hook

### Adding a New Page
1. Create in `/pages`
2. Add route in `App.tsx`
3. Protect if needed with `<ProtectedRoute>`
4. Use components from `/components`

## Useful Commands

```bash
npm run dev        # Start dev server with hot reload
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
npm run lint -- --fix  # Fix linting issues

# Docker
docker build -t task-manager .
docker run -p 3000:3000 task-manager

docker-compose up --build  # With docker-compose
```

## Testing Checklist

- [ ] Login with test credentials
- [ ] Create a new project
- [ ] Create tasks in project
- [ ] Change task status
- [ ] Filter tasks by status
- [ ] Filter tasks by assignee
- [ ] Edit task details
- [ ] Delete task
- [ ] Logout and login again
- [ ] Test on mobile (use DevTools)
- [ ] Check for console errors

## Common Tasks

### Modify Mock Data
Edit `src/api/handlers.ts`:
- `mockUsers` - Add/edit users
- `mockProjects` - Add/edit projects
- `mockTasks` - Add/edit tasks

### Add New Form Field
1. Add to type definition in `types/index.ts`
2. Add form input in component
3. Update API handler in `handlers.ts`
4. Update hook if needed

### Style Changes
- Use Tailwind classes in component JSX
- Update component color/size props
- Edit `tailwind.config.js` for custom theme

## Debugging Tips

### Check Mock API is Running
- Open DevTools (F12)
- Go to Network tab
- Make a request (e.g., login)
- Should see request/response without hitting real API

### Clear Authentication
- localStorage.removeItem('token')
- localStorage.removeItem('user')
- Refresh page

### Check Form Validation
- Look for error messages below inputs
- Check browser console for validation logs
- Verify regex patterns in `utils/validation.ts`

### Responsive Design Testing
- F12 → Toggle Device Toolbar
- Cmd/Ctrl + Shift + M
- Test: iPhone SE (375px), iPad (768px), Desktop (1280px)

## Production Deployment

### Build for Production
```bash
npm run build
# Creates optimized dist/ folder
```

### Deploy Options

**Docker:**
```bash
docker build -t task-manager .
docker run -p 3000:3000 task-manager
```

**Vercel:**
1. Connect GitHub repo
2. Auto-deploys on push
3. Set env vars in dashboard

**Static Hosting:**
1. Deploy `dist/` folder
2. Configure SPA routing
3. Set API endpoint in `.env`

## Important Notes

⚠️ **MSW Only in Dev**: Mock API only works in development mode. For production, connect to real backend.

⚠️ **No Data Persistence**: Mock data resets on refresh. For production, need database.

⚠️ **Token Storage**: localStorage tokens vulnerable to XSS. Use HttpOnly cookies in production.

## Support & Troubleshooting

See `README.md` for comprehensive documentation including:
- Full API documentation
- Architecture overview
- Security considerations
- Future enhancements
- Common issues

---

**Happy coding!** 🚀
