import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from '@/layouts/MainLayout'
import HomePage from '@/pages/Home'
import AboutPage from '@/pages/About'
import ProjectsPage from '@/pages/Projects'
import ContactPage from '@/pages/Contact'
import { ROUTES } from '@/constants/routes'

const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: ROUTES.ABOUT, element: <AboutPage /> },
      { path: ROUTES.PROJECTS, element: <ProjectsPage /> },
      { path: ROUTES.CONTACT, element: <ContactPage /> },
    ],
  },
])

export default function AppRouter() {
  return <RouterProvider router={router} />
}
