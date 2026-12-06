import { lazy } from 'react'
import { Route, Routes } from 'react-router'
import { SiteLayout } from './layouts/SiteLayout'
import { HomePage } from './pages/HomePage'

// Home is eager (it's the landing page); everything else is code-split.
const ChangelogPage = lazy(() => import('./pages/ChangelogPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="changelog" element={<ChangelogPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
