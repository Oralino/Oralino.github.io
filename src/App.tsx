import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import RootLayout from './components/layout/RootLayout.tsx'
import MapPage from './pages/MapPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import ProjectPage from './pages/ProjectPage.tsx'
import ProjectsPage from './pages/ProjectsPage.tsx'

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <MapPage /> },
      { path: '/projects', element: <ProjectsPage /> },
      { path: '/projects/:slug', element: <ProjectPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
