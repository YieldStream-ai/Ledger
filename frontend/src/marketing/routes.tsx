import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { SiteLayout } from './layouts/SiteLayout'
import { HomePage } from './pages/HomePage'

// Home is eager (it's the landing page); everything else is code-split.
const ChangelogPage = lazy(() => import('./pages/ChangelogPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const DocsLayout = lazy(() => import('./docs/DocsLayout'))
const DocPage = lazy(() => import('./docs/DocPage'))
const ApiReferencePage = lazy(() => import('./docs/ApiReferencePage'))

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="changelog" element={<ChangelogPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="docs" element={<DocsLayout />}>
          <Route index element={<Navigate to="/docs/introduction" replace />} />
          <Route path="api" element={<Navigate to="/docs/api/parse" replace />} />
          <Route path="api/:tag" element={<ApiReferencePage />} />
          <Route path=":slug" element={<DocPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
